# **Chương 13 – Các tính năng Functional Programming**

Chương này giới thiệu cách Rust hỗ trợ phong cách lập trình Functional Programming thông qua **Closures** và **Iterators**, sau đó áp dụng chúng để cải thiện project `minigrep` ở Chương 12 và so sánh hiệu năng.

Mình sẽ tiếp tục theo cách đã thống nhất: giữ khoảng 80–90% kiến thức quan trọng, không bỏ khái niệm mới hoặc cơ chế hoạt động; lược bớt ví dụ trùng lặp và diễn giải dài dòng. Code minh họa sẽ được giữ lại kèm giải thích ngắn gọn.

## **Nội dung chương**

1. **Closures** – Hàm ẩn danh, có thể capture biến từ môi trường bên ngoài.
2. **Iterators** – Duyệt và xử lý dữ liệu theo từng phần tử.
3. **Cải thiện project I/O** – Áp dụng Closures và Iterators vào `minigrep`.
4. **Performance** – So sánh hiệu năng giữa vòng lặp và Iterator.

## **1. Closures – Hàm ẩn danh**

### **1.1. Closure là gì?**

**Closure** là một hàm không có tên (anonymous function), có thể:

- Lưu vào biến.
- Truyền làm tham số cho hàm khác.
- Gọi thực thi ở một thời điểm khác.
- Truy cập và sử dụng biến trong phạm vi nơi nó được định nghĩa (*capture environment*).

Khác với function thông thường, Closure có thể capture các biến bên ngoài phạm vi của nó.

Ví dụ:

```rust
let x = 4;

let equal_to_x = |z| z == x;

assert!(equal_to_x(4));
```

Trong ví dụ này:

- `x` được khai báo bên ngoài Closure.
- `equal_to_x` sử dụng được `x` dù không truyền `x` làm tham số.
- Closure đã capture biến `x` từ môi trường bên ngoài.

### **1.2. Cú pháp Closure**

Cú pháp cơ bản:

```rust
let closure = |parameters| {
    // xử lý
};
```

Ví dụ:

```rust
let add_one = |x: i32| -> i32 {
    x + 1
};

println!("{}", add_one(5)); // 6
```

Có thể viết ngắn gọn nếu phần thân chỉ có một biểu thức:

```rust
let add_one = |x| x + 1;
```

So sánh với function:

```rust
fn add_one(x: i32) -> i32 {
    x + 1
}

let add_one_closure = |x: i32| -> i32 {
    x + 1
};
```

| Function                                         | Closure                          |
| ------------------------------------------------ | -------------------------------- |
| Có tên                                           | Thường không có tên              |
| Dùng từ khóa `fn`                                | Dùng `\\| \\|`                   |
| Thường phải khai báo kiểu tham số và kiểu trả về | Compiler thường tự suy luận kiểu |
| Không capture biến bên ngoài                     | Có thể capture biến bên ngoài    |

### **1.3. Compiler suy luận kiểu của Closure**

Rust có thể tự suy luận kiểu tham số và kiểu trả về của Closure dựa trên cách sử dụng.

```rust
let example = |x| x;

let s = example(String::from("hello"));
```

Ở lần gọi đầu tiên, compiler xác định `x` có kiểu `String`. Kiểu này cũng được áp dụng cho những lần gọi tiếp theo.

Ví dụ sau sẽ không biên dịch:

```rust
let example = |x| x;

let s = example(String::from("hello"));
let n = example(5); // lỗi
```

Vì Closure đã được xác định kiểu tham số là `String`, không thể tiếp tục truyền `i32`.

**Lưu ý:** Function có thể được gọi với nhiều kiểu khác nhau nếu được khai báo generic. Closure thông thường không tự trở thành generic theo cách đó.

### **1.4. Capture biến từ môi trường bên ngoài**

Closure có thể sử dụng biến bên ngoài theo ba cách chính:

1. Immutable borrow – mượn bất biến.
2. Mutable borrow – mượn khả biến.
3. Take ownership – lấy quyền sở hữu.

Ví dụ:

```rust
let list = vec![1, 2, 3];

let only_borrows = || println!("{:?}", list);

only_borrows();
println!("{:?}", list);
```

Closure chỉ mượn bất biến `list`, vì vậy bên ngoài vẫn có thể sử dụng `list`.

Nếu cần thay đổi dữ liệu:

```rust
let mut list = vec![1, 2, 3];

let mut borrows_mutably = || list.push(4);

borrows_mutably();

println!("{:?}", list);
```

Closure mượn khả biến `list`, nên cần khai báo Closure bằng `mut` và không thể đồng thời sử dụng `list` theo cách xung đột với mutable borrow.

#### **Dùng&#x20;**`move`**&#x20;để chuyển quyền sở hữu**

Từ khóa `move` buộc Closure lấy ownership của các biến mà nó capture:

```rust
let list = vec![1, 2, 3];

let closure = move || println!("{:?}", list);

closure();

// Không thể sử dụng list ở đây nếu ownership đã được chuyển.
```

`move` đặc biệt hữu ích khi truyền Closure vào thread hoặc nơi Closure có thể tồn tại lâu hơn phạm vi biến ban đầu.

### **1.5. Ba trait của Closure:&#x20;**`Fn`**,&#x20;**`FnMut`**,&#x20;**`FnOnce`

Rust phân loại Closure dựa trên cách chúng sử dụng biến đã capture.

| Trait    | Cách sử dụng                               | Có thể gọi nhiều lần? |
| -------- | ------------------------------------------ | --------------------- |
| `Fn`     | Chỉ đọc dữ liệu đã capture                 | Có                    |
| `FnMut`  | Thay đổi dữ liệu đã capture                | Có                    |
| `FnOnce` | Có thể chuyển ownership dữ liệu đã capture | Không đảm bảo         |

Ví dụ:

```rust
fn call_once<F>(f: F)
where
    F: FnOnce(),
{
    f();
}
```

`FnOnce` là trait cơ bản nhất: mọi Closure đều có thể được gọi ít nhất một lần theo trait này.

Một Closure có thể implement nhiều trait:

- Nếu chỉ đọc dữ liệu: thường implement `Fn`, `FnMut`, `FnOnce`.
- Nếu thay đổi dữ liệu: implement `FnMut`, `FnOnce`.
- Nếu chuyển ownership dữ liệu ra khỏi Closure: chỉ còn `FnOnce`.

### **1.6. Ví dụ thực tế:&#x20;**`unwrap_or_else`

Ở Chương 12, chúng ta đã sử dụng:

```rust
let value = option.unwrap_or_else(|| {
    // Tạo giá trị mặc định
});
```

`unwrap_or_else()` nhận một Closure không có tham số.

- Nếu `Option` là `Some(value)`, trả về `value`.
- Nếu là `None`, thực thi Closure và lấy kết quả làm giá trị mặc định.

Ví dụ:

```rust
let user_preference = None;

let color = user_preference.unwrap_or_else(|| {
    String::from("Blue")
});
```

Điểm quan trọng: Closure chỉ được thực thi khi cần thiết. Nếu giá trị đã là `Some`, Closure không chạy.

## **2. Iterators – Xử lý một chuỗi phần tử**

### **2.1. Iterator là gì?**

**Iterator** là cơ chế cho phép xử lý lần lượt các phần tử trong một tập dữ liệu mà không cần tự quản lý index và điều kiện kết thúc vòng lặp.

Ví dụ:

```rust
let v1 = vec![1, 2, 3];

let v1_iter = v1.iter();
```

Iterator được tạo nhưng chưa thực hiện công việc nào.

Rust sử dụng cơ chế **Lazy Evaluation**: Iterator chỉ thực sự xử lý dữ liệu khi có thao tác tiêu thụ nó.

Ví dụ:

```rust
let v1 = vec![1, 2, 3];

for val in v1.iter() {
    println!("{val}");
}
```

Vòng `for` sẽ lần lượt lấy từng phần tử từ Iterator.

### **2.2. Trait&#x20;**`Iterator`**&#x20;và phương thức&#x20;**`next()`

Các Iterator trong Rust đều implement trait `Iterator`.

Cấu trúc đơn giản:

```rust
pub trait Iterator {
    type Item;

    fn next(&mut self) -> Option<Self::Item>;
}
```

Trong đó:

- `Item`: kiểu dữ liệu của phần tử Iterator trả về.
- `next()`: lấy phần tử tiếp theo.
- `Some(value)`: còn phần tử.
- `None`: đã hết phần tử.

Ví dụ:

```rust
let v1 = vec![1, 2, 3];
let mut iter = v1.iter();

assert_eq!(iter.next(), Some(&1));
assert_eq!(iter.next(), Some(&2));
assert_eq!(iter.next(), Some(&3));
assert_eq!(iter.next(), None);
```

**Tại sao cần&#x20;**`mut`**?**

Mỗi lần gọi `next()`, trạng thái bên trong Iterator thay đổi để chuyển sang phần tử tiếp theo. Vì vậy, Iterator cần được khai báo mutable khi gọi trực tiếp `next()`.

### **2.3. Phân biệt&#x20;**`iter()`**,&#x20;**`into_iter()`**,&#x20;**`iter_mut()`

Đây là ba phương thức quan trọng:

| Phương thức   | Giá trị nhận được | Ownership     |
| ------------- | ----------------- | ------------- |
| `iter()`      | `&T`              | Mượn bất biến |
| `iter_mut()`  | `&mut T`          | Mượn khả biến |
| `into_iter()` | `T`               | Lấy ownership |

Ví dụ:

```rust
let v = vec![1, 2, 3];

// Mượn bất biến
for item in v.iter() {
    println!("{item}");
}

// Mượn khả biến
let mut v = vec![1, 2, 3];

for item in v.iter_mut() {
    *item += 1;
}

// Chuyển ownership
let v = vec![1, 2, 3];

for item in v.into_iter() {
    println!("{item}");
}
```

Khi dùng `into_iter()`, quyền sở hữu các phần tử được chuyển cho Iterator. Vì vậy, không thể tiếp tục sử dụng `v` như trước.

### **2.4. Consuming adaptors – Phương thức tiêu thụ Iterator**

Một số phương thức lấy ownership của Iterator và tiêu thụ các phần tử bên trong.

Ví dụ `sum()`:

```rust
let v = vec![1, 2, 3];

let total: i32 = v.iter().sum();

assert_eq!(total, 6);
```

`sum()` gọi `next()` liên tục cho đến khi Iterator trả về `None`, sau đó trả về tổng.

Một số phương thức tiêu thụ phổ biến:

- `sum()`: tính tổng.
- `collect()`: thu thập kết quả thành collection.
- `count()`: đếm số phần tử.
- `for_each()`: thực hiện hành động với từng phần tử.
- `fold()`: tích lũy kết quả qua từng phần tử.

Ví dụ `collect()`:

```rust
let v = vec![1, 2, 3];

let result: Vec<i32> = v.iter()
    .map(|x| x * 2)
    .collect();

// [2, 4, 6]
```

### **2.5. Iterator adaptors – Phương thức tạo Iterator mới**

Khác với consuming adaptors, Iterator adaptors không tiêu thụ Iterator ngay lập tức. Chúng tạo ra một Iterator mới.

Một số phương thức thường dùng:

| Phương thức    | Chức năng                         |
| -------------- | --------------------------------- |
| `map()`        | Biến đổi từng phần tử             |
| `filter()`     | Giữ lại phần tử thỏa điều kiện    |
| `filter_map()` | Kết hợp lọc và biến đổi           |
| `enumerate()`  | Thêm index cho từng phần tử       |
| `take()`       | Lấy một số lượng phần tử đầu tiên |
| `skip()`       | Bỏ qua một số phần tử đầu tiên    |
| `zip()`        | Ghép các phần tử từ hai Iterator  |

Ví dụ `map()`:

```rust
let v = vec![1, 2, 3];

let result: Vec<i32> = v.iter()
    .map(|x| x + 1)
    .collect();

// [2, 3, 4]
```

Ví dụ `filter()`:

```rust
let v = vec![1, 2, 3, 4, 5];

let result: Vec<i32> = v.iter()
    .filter(|x| **x > 2)
    .copied()
    .collect();

// [3, 4, 5]
```

Ở đây:

- `filter()` chỉ giữ lại phần tử lớn hơn 2.
- `copied()` chuyển từ tham chiếu `&i32` thành giá trị `i32`.
- `collect()` thu thập kết quả thành `Vec<i32>`.

**Lưu ý:** Iterator adapters là lazy. Nếu chỉ gọi `map()` hoặc `filter()` mà không có thao tác tiêu thụ như `collect()` hoặc `for_each()`, chúng chưa xử lý dữ liệu.

### **2.6. Tạo Iterator riêng bằng trait&#x20;**`Iterator`

Bạn có thể tự tạo một kiểu dữ liệu hỗ trợ Iterator bằng cách implement trait `Iterator`.

Ví dụ:

```rust
struct Counter {
    count: u32,
}

impl Counter {
    fn new() -> Counter {
        Counter { count: 0 }
    }
}

impl Iterator for Counter {
    type Item = u32;

    fn next(&mut self) -> Option<Self::Item> {
        self.count += 1;

        if self.count < 6 {
            Some(self.count)
        } else {
            None
        }
    }
}
```

Sử dụng:

```rust
let mut counter = Counter::new();

while let Some(value) = counter.next() {
    println!("{value}");
}
```

Kết quả: `1, 2, 3, 4, 5`.

Khi implement Iterator, bạn chỉ cần định nghĩa `Item` và `next()`. Nhiều phương thức khác như `map()`, `filter()`, `sum()` đã được Rust cung cấp sẵn thông qua trait.

### **2.7. Closure kết hợp với&#x20;**`filter()`

Một điểm quan trọng là Iterator có thể nhận Closure để tùy chỉnh cách xử lý dữ liệu.

Ví dụ: lọc danh sách giày theo kích thước.

```rust
struct Shoe {
    size: u32,
    style: String,
}

fn shoes_in_size(shoes: Vec<Shoe>, shoe_size: u32) -> Vec<Shoe> {
    shoes
        .into_iter()
        .filter(|shoe| shoe.size == shoe_size)
        .collect()
}
```

Giải thích:

1. `into_iter()` lấy ownership của danh sách giày.
2. `filter()` nhận Closure để kiểm tra kích thước từng chiếc.
3. Nếu Closure trả về `true`, phần tử được giữ lại.
4. `collect()` thu thập kết quả thành `Vec<Shoe>`.

Ở đây Closure capture biến `shoe_size` từ môi trường bên ngoài.

### **2.8. Tổng kết về Closures**

| Nội dung        | Ý nghĩa                                    |
| --------------- | ------------------------------------------ |
| `\\|x\\| x + 1` | Cú pháp Closure                            |
| Capture         | Sử dụng biến bên ngoài                     |
| `move`          | Chuyển ownership vào Closure               |
| `FnOnce`        | Closure có thể được gọi một lần            |
| `FnMut`         | Closure có thể thay đổi dữ liệu đã capture |
| `Fn`            | Closure không thay đổi dữ liệu đã capture  |

**Điểm cần nhớ:** `move` quyết định cách Closure lấy dữ liệu từ môi trường, còn `Fn`, `FnMut`, `FnOnce` phụ thuộc vào cách Closure sử dụng dữ liệu đó.

## **3. Cải thiện project I/O bằng Closures và Iterators**

Ở Chương 12, project `minigrep` đã hoạt động. Tuy nhiên, một số đoạn code vẫn có thể được viết ngắn gọn và hiệu quả hơn.

Chương này tập trung cải thiện hai phần:

- `Config::build()`: xử lý command-line arguments.
- `search()`: tìm kiếm nội dung trong file.

### **3.1. Loại bỏ&#x20;**`clone()`**&#x20;khi xử lý arguments**

Ở Chương 12, chúng ta sử dụng:

```rust
let args: Vec<String> = env::args().collect();

let query = args[1].clone();
let file_path = args[2].clone();
```

Vấn đề:

- `args` chứa các giá trị `String`.
- `Config::build()` chỉ mượn `args`.
- Muốn `Config` sở hữu dữ liệu, chúng ta phải gọi `clone()`.
- `clone()` tạo bản sao dữ liệu và có thể phát sinh cấp phát bộ nhớ.

Giải pháp: truyền Iterator trực tiếp vào `Config::build()` để chuyển ownership các `String` cần thiết, thay vì clone.

Trong `main()`:

```rust
let config = Config::build(env::args())
    .unwrap_or_else(|err| {
        eprintln!("Problem parsing arguments: {err}");
        process::exit(1);
    });
```

Thay vì:

```rust
let args: Vec<String> = env::args().collect();
Config::build(&args);
```

### **3.2. Thay đổi tham số của&#x20;**`Config::build()`

Trước đây:

```rust
fn build(args: &[String]) -> Result<Config, &'static str>
```

Sau khi cải thiện:

```rust
fn build(
    mut args: impl Iterator<Item = String>
) -> Result<Config, &'static str>
```

Ý nghĩa:

- `impl Iterator<Item = String>`: nhận bất kỳ kiểu dữ liệu nào implement `Iterator` và trả về `String`.
- `mut args`: cho phép gọi `next()` để duyệt Iterator.
- Hàm nhận ownership của Iterator.

### **3.3. Sử dụng&#x20;**`next()`**&#x20;thay cho index**

Code hoàn chỉnh của `Config::build()`:

```rust
impl Config {
    fn build(
        mut args: impl Iterator<Item = String>
    ) -> Result<Config, &'static str> {
        // Bỏ qua tên chương trình
        args.next();

        let query = match args.next() {
            Some(arg) => arg,
            None => return Err("Didn't get a query string"),
        };

        let file_path = match args.next() {
            Some(arg) => arg,
            None => return Err("Didn't get a file path"),
        };

        let ignore_case = env::var("IGNORE_CASE").is_ok();

        Ok(Config {
            query,
            file_path,
            ignore_case,
        })
    }
}
```

Giải thích:

| Lệnh                | Chức năng               |
| ------------------- | ----------------------- |
| `args.next()` lần 1 | Bỏ qua tên chương trình |
| `args.next()` lần 2 | Lấy từ khóa tìm kiếm    |
| `args.next()` lần 3 | Lấy đường dẫn file      |
| `Some(arg)`         | Có argument             |
| `None`              | Không có argument       |

Điểm quan trọng: `next()` trả về ownership của `String`, vì vậy có thể chuyển trực tiếp vào `Config` mà không cần `clone()`.

### **3.4. Cải thiện hàm&#x20;**`search()`**&#x20;bằng Iterator**

Ở Chương 12, hàm `search()` sử dụng vòng lặp và một biến `results` có thể thay đổi:

```rust
pub fn search<'a>(
    query: &str,
    contents: &'a str
) -> Vec<&'a str> {
    let mut results = Vec::new();

    for line in contents.lines() {
        if line.contains(query) {
            results.push(line);
        }
    }

    results
}
```

Có thể viết ngắn gọn hơn bằng Iterator:

```rust
pub fn search<'a>(
    query: &str,
    contents: &'a str
) -> Vec<&'a str> {
    contents
        .lines()
        .filter(|line| line.contains(query))
        .collect()
}
```

Giải thích:

1. `lines()`: tạo Iterator từ các dòng trong nội dung.
2. `filter()`: chỉ giữ lại dòng chứa `query`.
3. `collect()`: thu thập kết quả thành `Vec`.

**Lợi ích:**

- Không cần tạo `results` mutable.
- Không cần tự viết vòng lặp và `push()`.
- Code ngắn gọn, dễ đọc.
- Giảm trạng thái mutable, giúp dễ mở rộng xử lý song song trong tương lai.

### **3.5. Trả về Iterator thay vì&#x20;**`Vec`

Có thể cải thiện thêm bằng cách để `search()` trả về Iterator trực tiếp.

Thay đổi kiểu trả về:

```rust
pub fn search<'a>(
    query: &str,
    contents: &'a str
) -> impl Iterator<Item = &'a str>
```

Implementation:

```rust
pub fn search<'a>(
    query: &str,
    contents: &'a str
) -> impl Iterator<Item = &'a str> {
    contents
        .lines()
        .filter(move |line| line.contains(query))
}
```

Ở đây:

- `impl Iterator<Item = &'a str>`: hàm trả về một kiểu Iterator, mỗi phần tử là `&str`.
- Không gọi `collect()`, nên không cần tạo `Vec` chứa toàn bộ kết quả.
- Iterator chỉ xử lý dữ liệu khi được tiêu thụ.

Trong `run()`:

```rust
for line in search(&config.query, &contents) {
    println!("{line}");
}
```

Kết quả được in ra từng dòng khi tìm thấy, thay vì phải thu thập toàn bộ kết quả trước.

Lưu ý: Khi thay đổi kiểu trả về của `search()`, cần cập nhật các test tương ứng để kiểm tra Iterator, chẳng hạn dùng `collect()` trong test.

## **4. Performance – Hiệu năng của Loop và Iterator**

Một câu hỏi thường gặp:

**Dùng Iterator có chậm hơn vòng lặp&#x20;**`for`**&#x20;không?**

Rust Book thực hiện benchmark bằng cách tìm từ `the` trong toàn bộ nội dung cuốn *The Adventures of Sherlock Holmes*.

Kết quả:

| Cách triển khai | Thời gian trung bình |
| --------------- | -------------------- |
| `for` loop      | 19,620,300 ns        |
| Iterator        | 19,234,900 ns        |

Hai cách có hiệu năng gần như tương đương.

### **4.1. Zero-cost abstractions**

Rust sử dụng khái niệm **Zero-cost abstractions**.

Có nghĩa là:

- Có thể viết code ở mức trừu tượng cao, dễ đọc và dễ bảo trì.
- Compiler tối ưu code thành dạng máy có hiệu năng tương đương với cách viết thủ công ở mức thấp.
- Không phải trả thêm chi phí runtime đáng kể chỉ vì sử dụng abstraction.

Ví dụ, Iterator có thể được compiler tối ưu thông qua:

- Loop unrolling.
- Loại bỏ kiểm tra giới hạn truy cập mảng khi có thể chứng minh an toàn.
- Các tối ưu hóa khác trong quá trình biên dịch.

Vì vậy, không nên mặc định rằng vòng `for` luôn nhanh hơn Iterator.

**Kết luận:** Hãy ưu tiên Iterator khi nó giúp code rõ ràng, dễ đọc. Chỉ tối ưu theo hướng khác khi benchmark thực tế cho thấy có vấn đề về hiệu năng.

## **5. Tổng kết Chương 13**

### **Các kiến thức cần nhớ**

| Khái niệm                | Nội dung                                            |
| ------------------------ | --------------------------------------------------- |
| Closure                  | Hàm ẩn danh, có thể capture biến bên ngoài          |
| `move`                   | Chuyển ownership biến vào Closure                   |
| `FnOnce`                 | Có thể gọi một lần                                  |
| `FnMut`                  | Có thể thay đổi dữ liệu đã capture                  |
| `Fn`                     | Không thay đổi dữ liệu đã capture                   |
| Iterator                 | Xử lý tuần tự các phần tử                           |
| `next()`                 | Lấy phần tử tiếp theo                               |
| `iter()`                 | Duyệt bằng immutable reference                      |
| `iter_mut()`             | Duyệt bằng mutable reference                        |
| `into_iter()`            | Duyệt bằng ownership                                |
| `map()`                  | Biến đổi từng phần tử                               |
| `filter()`               | Lọc phần tử                                         |
| `collect()`              | Thu thập kết quả thành collection                   |
| `Zero-cost abstractions` | Abstraction không tạo thêm runtime overhead đáng kể |

### **Những điểm quan trọng nhất**

1. **Closure** giúp truyền hành vi xử lý dưới dạng giá trị và tái sử dụng code.
2. Closure có thể capture biến bên ngoài bằng immutable borrow, mutable borrow hoặc ownership.
3. `Fn`, `FnMut`, `FnOnce` quyết định cách Closure có thể được gọi.
4. **Iterator** giúp xử lý dữ liệu tuần tự mà không cần tự quản lý index.
5. Iterator có tính lazy, cần consuming method để thực sự xử lý dữ liệu.
6. Kết hợp `map()`, `filter()`, `collect()` giúp code ngắn gọn và dễ đọc.
7. Iterator thường có hiệu năng tương đương vòng lặp thủ công nhờ Zero-cost abstractions.

### **Tài liệu gốc**

- [13.0 – Functional Language Features](https://doc.rust-lang.org/stable/book/ch13-00-functional-features.html?utm_source=chatgpt.com)
- [13.1 – Closures](https://doc.rust-lang.org/stable/book/ch13-01-closures.html?utm_source=chatgpt.com)
- [13.2 – Iterators](https://doc.rust-lang.org/stable/book/ch13-02-iterators.html?utm_source=chatgpt.com)
- [13.3 – Improving Our I/O Project](https://doc.rust-lang.org/stable/book/ch13-03-improving-our-io-project.html?utm_source=chatgpt.com)
- [13.4 – Performance](https://doc.rust-lang.org/stable/book/ch13-04-performance.html?utm_source=chatgpt.com)