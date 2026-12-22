# **Chương 10 – Generic Types, Traits và Lifetimes**

*Kiểu tổng quát, Trait và vòng đời tham chiếu*

Chương 10 giải thích 3 cơ chế quan trọng giúp Rust viết code linh hoạt, tái sử dụng và an toàn hơn.

1. **Generics:** Viết code dùng được với nhiều kiểu dữ liệu.
2. **Traits:** Định nghĩa hành vi chung mà nhiều kiểu dữ liệu có thể triển khai.
3. **Lifetimes:** Đảm bảo reference không tồn tại lâu hơn dữ liệu mà nó tham chiếu.

Đây là nền tảng quan trọng để đọc và thiết kế thư viện Rust, cũng như hiểu các kiểu dữ liệu phức tạp trong Rust.

# **10.0. Generics – Kiểu tổng quát**

## **1. Generics là gì?**

Thông thường, một hàm được viết cho một kiểu dữ liệu cụ thể.

Ví dụ:

```
fn largest_i32(list: &[i32]) -> &i32 {
    // Tìm phần tử lớn nhất
}
```

Nếu muốn xử lý `char`, chúng ta phải viết thêm một hàm tương tự:

```
fn largest_char(list: &[char]) -> &char {
    // Tìm phần tử lớn nhất
}
```

Hai hàm có logic giống nhau, chỉ khác kiểu dữ liệu.

Generics giải quyết vấn đề này bằng cách thay kiểu dữ liệu cụ thể bằng một kiểu đại diện.

Ví dụ:

```
fn largest<T>(list: &[T]) -> &T {
    // Tìm phần tử lớn nhất
}
```

Trong đó:

- `T` là kiểu dữ liệu tổng quát.
- `list: &[T]` là danh sách các phần tử kiểu `T`.
- `-> &T` trả về reference đến phần tử kiểu `T`.

Lưu ý: Code trên chưa biên dịch được vì phép so sánh `>` yêu cầu kiểu `T` có khả năng so sánh. Chúng ta sẽ giải quyết bằng Trait ở phần sau.

## **2. Tại sao cần Generics?**

Giả sử cần xử lý nhiều kiểu dữ liệu:

- `i32`
- `f64`
- `char`
- `String`

Không cần viết một hàm riêng cho mỗi kiểu. Có thể sử dụng Generics để tái sử dụng logic.

Generics cũng được sử dụng trong thư viện chuẩn Rust:

| Kiểu dữ liệu    | Ý nghĩa                                       |
| --------------- | --------------------------------------------- |
| `Option<T>`     | Có hoặc không có giá trị kiểu `T`             |
| `Vec<T>`        | Danh sách các phần tử kiểu `T`                |
| `HashMap<K, V>` | Cặp key và value với kiểu tổng quát           |
| `Result<T, E>`  | Kết quả thành công kiểu `T` hoặc lỗi kiểu `E` |

## **3. Mục đích của Generics**

- Giảm code trùng lặp.
- Tăng khả năng tái sử dụng.
- Tăng tính linh hoạt khi thiết kế hàm, struct và enum.
- Vẫn đảm bảo kiểm tra kiểu dữ liệu tại thời điểm biên dịch.

**Cần nhớ:** Generics không có nghĩa là bỏ qua kiểu dữ liệu. Compiler vẫn kiểm tra kiểu thực tế được sử dụng.

Nguồn: [Rust Book – Chapter 10.0](https://doc.rust-lang.org/stable/book/ch10-00-generics.html?utm_source=chatgpt.com).

# **10.1. Generic Data Types – Cú pháp Generics**

Phần này hướng dẫn sử dụng Generics trong:

- Function (hàm).
- Struct.
- Enum.
- Method (phương thức).

## **1. Generics trong Function**

Ví dụ có hai hàm tìm giá trị lớn nhất:

```
fn largest_i32(list: &[i32]) -> &i32 {
    // ...
}

fn largest_char(list: &[char]) -> &char {
    // ...
}
```

Hai hàm có cùng logic nhưng khác kiểu dữ liệu.

Có thể gộp thành một hàm:

```
fn largest<T: std::cmp::PartialOrd>(list: &[T]) -> &T {
    let mut largest = &list[0];

    for item in list {
        if item > largest {
            largest = item;
        }
    }

    largest
}
```

Giải thích:

- `<T>` khai báo kiểu tổng quát.
- `T` có thể là `i32`, `char` hoặc kiểu khác.
- `PartialOrd` yêu cầu kiểu `T` hỗ trợ so sánh thứ tự.
- `&T` trả về reference đến phần tử lớn nhất.

Sử dụng:

```
fn main() {
    let numbers = vec![34, 50, 25, 100, 65];
    let result = largest(&numbers);

    println!("{result}");

    let chars = vec!['y', 'm', 'a', 'q'];
    let result = largest(&chars);

    println!("{result}");
}
```

**Điểm cần nhớ:** Khai báo `T` không có nghĩa là mọi kiểu dữ liệu đều được phép sử dụng. Nếu logic bên trong cần khả năng so sánh, phải giới hạn kiểu `T` bằng Trait phù hợp.

## **2. Generics trong Struct**

Có thể sử dụng Generics để tạo Struct chứa nhiều kiểu dữ liệu khác nhau.

Ví dụ:

```
struct Point<T> {
    x: T,
    y: T,
}
```

Sử dụng:

```
fn main() {
    let integer = Point { x: 5, y: 10 };

    let float = Point {
        x: 1.0,
        y: 4.0,
    };
}
```

Ở đây, `x` và `y` phải cùng kiểu vì cả hai đều sử dụng `T`.

Đoạn code sau không hợp lệ:

```
let point = Point {
    x: 5,
    y: 4.0,
};
```

Vì `x` là `i32`, còn `y` là `f64`.

### **Struct sử dụng nhiều kiểu Generics**

Nếu muốn `x` và `y` có kiểu khác nhau, khai báo hai tham số:

```
struct Point<T, U> {
    x: T,
    y: U,
}
```

Sử dụng:

```
fn main() {
    let point = Point {
        x: 5,
        y: 4.0,
    };
}
```

Trong đó:

- `T` là kiểu của `x`.
- `U` là kiểu của `y`.

## **3. Generics trong Enum**

Chúng ta đã sử dụng Generics trong các Enum từ những chương trước.

Ví dụ `Option<T>`:

```
enum Option<T> {
    Some(T),
    None,
}
```

Ý nghĩa:

- `Some(T)`: Có giá trị kiểu `T`.
- `None`: Không có giá trị.

Ví dụ `Result<T, E>`:

```
enum Result<T, E> {
    Ok(T),
    Err(E),
}
```

Ý nghĩa:

- `T`: Kiểu dữ liệu khi thành công.
- `E`: Kiểu dữ liệu khi thất bại.

Điểm quan trọng: Generics cho phép một Enum biểu diễn nhiều kiểu dữ liệu mà không cần tạo nhiều Enum riêng biệt.

## **4. Generics trong Method**

Có thể triển khai method cho Struct sử dụng Generics.

Ví dụ:

```
struct Point<T> {
    x: T,
    y: T,
}

impl<T> Point<T> {
    fn x(&self) -> &T {
        &self.x
    }
}
```

Giải thích:

- `impl<T>` khai báo rằng phần triển khai áp dụng cho `Point<T>`.
- `fn x(&self) -> &T` trả về reference đến trường `x`.

Sử dụng:

```
fn main() {
    let point = Point { x: 5, y: 10 };

    println!("{}", point.x());
}
```

### **Method chỉ dành cho một kiểu cụ thể**

Không phải method nào cũng cần áp dụng cho tất cả kiểu dữ liệu.

Ví dụ:

```
impl Point<f32> {
    fn distance_from_origin(&self) -> f32 {
        (self.x.powi(2) + self.y.powi(2)).sqrt()
    }
}
```

Method `distance_from_origin()` chỉ tồn tại với `Point<f32>`.

Các kiểu như `Point<i32>` không sử dụng được method này.

Lý do: Phép tính `powi()` và `sqrt()` trong ví dụ được sử dụng cho kiểu số thực `f32`.

## **5. Generics riêng cho Method**

Kiểu Generics của Struct và Method có thể khác nhau.

Ví dụ:

```
struct Point<X1, Y1> {
    x: X1,
    y: Y1,
}

impl<X1, Y1> Point<X1, Y1> {
    fn mixup<X2, Y2>(
        self,
        other: Point<X2, Y2>,
    ) -> Point<X1, Y2> {
        Point {
            x: self.x,
            y: other.y,
        }
    }
}
```

Sử dụng:

```
fn main() {
    let p1 = Point { x: 5, y: 10.4 };
    let p2 = Point { x: "Hello", y: 'c' };

    let p3 = p1.mixup(p2);

    println!("x = {}, y = {}", p3.x, p3.y);
}
```

Kết quả:

```
x = 5, y = c
```

Giải thích:

- `p1.x` có kiểu `i32`.
- `p2.y` có kiểu `char`.
- `mixup()` lấy `x` từ `p1` và `y` từ `p2`.
- Kết quả là `Point<i32, char>`.

## **6. Hiệu năng của Generics**

Sử dụng Generics không làm chương trình chạy chậm hơn so với việc viết code cho từng kiểu dữ liệu cụ thể.

Rust sử dụng kỹ thuật **Monomorphization** tại thời điểm biên dịch.

Quá trình:

1. Compiler xác định các kiểu dữ liệu thực tế được sử dụng.
2. Tạo phiên bản code tương ứng với từng kiểu.
3. Biên dịch thành code cụ thể.

Ví dụ:

```
let integer = Some(5);
let float = Some(5.0);
```

Compiler có thể tạo ra hai phiên bản tương ứng:

```
enum Option_i32 {
    Some(i32),
    None,
}

enum Option_f64 {
    Some(f64),
    None,
}
```

Nhờ đó, Generics vẫn đảm bảo hiệu năng tốt khi chạy.

**Kết luận 10.1:**

- Generics dùng được trong Function, Struct, Enum và Method.
- Có thể khai báo một hoặc nhiều kiểu tổng quát.
- Có thể giới hạn method chỉ dành cho một kiểu cụ thể.
- Rust sử dụng Monomorphization để tối ưu hiệu năng khi biên dịch.

Nguồn: [Rust Book – Generic Data Types](https://doc.rust-lang.org/stable/book/ch10-01-syntax.html?utm_source=chatgpt.com).

# **10.2. Traits – Định nghĩa hành vi chung**

## **1. Trait là gì?**

Trait dùng để định nghĩa những hành vi (Behavior) mà một kiểu dữ liệu cần có.

Có thể hiểu Trait tương tự Interface trong một số ngôn ngữ như Java hoặc TypeScript.

Ví dụ:

Giả sử hệ thống có hai loại dữ liệu:

- `NewsArticle`: Bài báo.
- `SocialPost`: Bài đăng mạng xã hội.

Cả hai đều cần có khả năng tạo nội dung tóm tắt.

Thay vì định nghĩa hai cách sử dụng khác nhau, chúng ta tạo một Trait chung tên `Summary`.

## **2. Định nghĩa Trait**

```
pub trait Summary {
    fn summarize(&self) -> String;
}
```

Giải thích:

- `trait`: Từ khóa khai báo Trait.
- `Summary`: Tên Trait.
- `summarize()`: Hành vi mà kiểu dữ liệu triển khai Trait phải cung cấp.
- `&self`: Nhận reference đến đối tượng hiện tại.

Ở đây, Trait chỉ định nghĩa chữ ký của method, chưa có phần xử lý cụ thể.

## **3. Implement Trait cho Struct**

Ví dụ:

```
pub struct NewsArticle {
    pub headline: String,
    pub location: String,
    pub author: String,
    pub content: String,
}

pub struct SocialPost {
    pub username: String,
    pub content: String,
}
```

Triển khai Trait:

```
impl Summary for NewsArticle {
    fn summarize(&self) -> String {
        format!(
            "{}, by {} ({})",
            self.headline,
            self.author,
            self.location
        )
    }
}

impl Summary for SocialPost {
    fn summarize(&self) -> String {
        format!("{}: {}", self.username, self.content)
    }
}
```

Ý nghĩa:

- Cả `NewsArticle` và `SocialPost` đều triển khai `Summary`.
- Cùng có method `summarize()`.
- Nhưng mỗi Struct có cách xử lý riêng.

**Minh họa quan hệ Trait**

**Trait: Summary**

Yêu cầu có method summarize()

**NewsArticle**

Tóm tắt bài báo

**SocialPost**

Tóm tắt bài đăng

Sử dụng:

```
let post = SocialPost {
    username: String::from("dat"),
    content: String::from("Learning Rust"),
};

println!("{}", post.summarize());
```

Trait giúp chúng ta sử dụng các kiểu dữ liệu khác nhau thông qua cùng một hành vi.

## **4. Orphan Rule – Quy tắc triển khai Trait**

Rust có một quy tắc quan trọng:

Chỉ được triển khai Trait cho một kiểu dữ liệu khi ít nhất một trong hai thuộc về crate hiện tại:

- Trait được định nghĩa trong crate hiện tại.
- Kiểu dữ liệu được định nghĩa trong crate hiện tại.

Ví dụ hợp lệ:

```
impl Summary for NewsArticle {
    // ...
}
```

Vì `Summary` và `NewsArticle` do chúng ta định nghĩa.

Ví dụ không hợp lệ:

```
impl Display for Vec<T> {
    // ...
}
```

Vì cả `Display` và `Vec` đều thuộc thư viện chuẩn Rust.

Quy tắc này gọi là **Orphan Rule**, giúp tránh xung đột khi nhiều crate cùng triển khai một Trait cho cùng một kiểu dữ liệu.

## **5. Default Implementation – Triển khai mặc định**

Trait có thể cung cấp sẵn phần xử lý mặc định cho method.

Ví dụ:

```
pub trait Summary {
    fn summarize(&self) -> String {
        String::from("(Read more...)")
    }
}
```

Khi triển khai:

```
impl Summary for NewsArticle {}
```

`NewsArticle` tự động sử dụng method `summarize()` mặc định.

Nếu muốn thay đổi hành vi, có thể ghi đè (Override):

```
impl Summary for SocialPost {
    fn summarize(&self) -> String {
        format!("{}: {}", self.username, self.content)
    }
}
```

Một method mặc định cũng có thể gọi method khác được khai báo trong Trait.

Ví dụ:

```
pub trait Summary {
    fn summarize_author(&self) -> String;

    fn summarize(&self) -> String {
        format!(
            "(Read more from {}...)",
            self.summarize_author()
        )
    }
}
```

Khi triển khai:

```
impl Summary for SocialPost {
    fn summarize_author(&self) -> String {
        format!("@{}", self.username)
    }
}
```

`SocialPost` chỉ cần triển khai `summarize_author()`, còn `summarize()` sử dụng phần xử lý mặc định.

Lưu ý: Không thể gọi trực tiếp phần triển khai mặc định của chính method đang bị Override từ bên trong method Override đó.

## **6. Trait làm tham số cho Function**

Một Function có thể nhận bất kỳ kiểu dữ liệu nào triển khai một Trait.

Ví dụ:

```
pub fn notify(item: &impl Summary) {
    println!("Breaking news! {}", item.summarize());
}
```

Giải thích:

- `&impl Summary`: Nhận reference đến một đối tượng triển khai Trait `Summary`.
- Có thể truyền `NewsArticle` hoặc `SocialPost`.
- Không thể truyền `String` nếu `String` chưa triển khai `Summary`.

Đây là cách viết ngắn gọn.

### **Trait Bound**

Có thể viết tương đương bằng cú pháp Generic:

```
pub fn notify<T: Summary>(item: &T) {
    println!("Breaking news! {}", item.summarize());
}
```

Hai cách trên tương đương khi chỉ có một tham số.

### **Khi có hai tham số**

Điểm khác biệt quan trọng:

```
pub fn notify(
    item1: &impl Summary,
    item2: &impl Summary,
) {
}
```

Hai tham số có thể là hai kiểu khác nhau, miễn là cả hai triển khai `Summary`.

Trong khi đó:

```
pub fn notify<T: Summary>(
    item1: &T,
    item2: &T,
) {
}
```

Cả hai tham số bắt buộc phải có cùng kiểu dữ liệu.

## **7. Multiple Trait Bounds**

Một kiểu dữ liệu có thể phải triển khai nhiều Trait cùng lúc.

Ví dụ:

```
use std::fmt::Display;

fn notify(item: &(impl Summary + Display)) {
    println!("{}", item.summarize());
    println!("{}", item);
}
```

Ở đây, kiểu dữ liệu phải triển khai cả:

- `Summary`: Có method `summarize()`.
- `Display`: Có khả năng định dạng để hiển thị bằng `{}`.

Có thể viết bằng Generic:

```
fn notify<T: Summary + Display>(item: &T) {
    println!("{}", item.summarize());
}
```

## **8. Where Clause**

Khi có nhiều Generic và nhiều Trait Bound, khai báo có thể trở nên khó đọc.

Ví dụ:

```
fn some_function<T: Display + Clone, U: Clone + Debug>(
    t: &T,
    u: &U,
) {
}
```

Có thể viết bằng `where`:

```
fn some_function<T, U>(
    t: &T,
    u: &U,
)
where
    T: Display + Clone,
    U: Clone + Debug,
{
}
```

Hai cách có ý nghĩa tương đương.

`where` giúp tách điều kiện của Generic khỏi phần khai báo tham số, khiến code dễ đọc hơn.

## **9. Trả về kiểu dữ liệu triển khai Trait**

Có thể sử dụng `impl Trait` cho kiểu trả về của Function.

Ví dụ:

```
fn returns_summarizable() -> impl Summary {
    SocialPost {
        username: String::from("dat"),
        content: String::from("Learning Rust"),
    }
}
```

Ý nghĩa:

- Hàm trả về một kiểu dữ liệu triển khai `Summary`.
- Người gọi không cần biết kiểu dữ liệu cụ thể.
- Trong ví dụ này, kiểu trả về thực tế là `SocialPost`.

**Lưu ý:** `impl Trait` ở vị trí trả về yêu cầu một kiểu cụ thể duy nhất. Không thể lúc trả về `NewsArticle`, lúc trả về `SocialPost` chỉ bằng cách khai báo `-> impl Summary`.

## **10. Conditional Implementation – Triển khai có điều kiện**

Có thể chỉ cung cấp một số method khi kiểu dữ liệu đáp ứng các Trait Bound nhất định.

Ví dụ:

```
use std::fmt::Display;

struct Pair<T> {
    x: T,
    y: T,
}

impl<T> Pair<T> {
    fn new(x: T, y: T) -> Self {
        Self { x, y }
    }
}

impl<T: Display + PartialOrd> Pair<T> {
    fn cmp_display(&self) {
        if self.x >= self.y {
            println!("Largest: {}", self.x);
        } else {
            println!("Largest: {}", self.y);
        }
    }
}
```

Giải thích:

- `new()` sử dụng được với mọi kiểu `T`.
- `cmp_display()` chỉ sử dụng khi `T` triển khai cả `Display` và `PartialOrd`.

Ngoài ra, Rust còn có thể tự động triển khai một số Trait phổ biến bằng `derive`, ví dụ:

```
#[derive(Debug, Clone, PartialEq)]
struct User {
    id: u32,
    name: String,
}
```

**Kết luận 10.2:**

- Trait định nghĩa hành vi chung.
- `impl Trait for Type` triển khai hành vi cho một kiểu.
- Default Implementation cung cấp hành vi mặc định.
- Trait Bound giới hạn kiểu dữ liệu Generic.
- `impl Trait` giúp viết tham số và kiểu trả về linh hoạt.
- `where` giúp khai báo điều kiện Generic dễ đọc hơn.
- Orphan Rule ngăn xung đột khi triển khai Trait.

Nguồn: [Rust Book – Traits](https://doc.rust-lang.org/stable/book/ch10-02-traits.html?utm_source=chatgpt.com).

# **10.3. Lifetimes – Vòng đời của Reference**

Đây là phần quan trọng nhất và cũng dễ gây nhầm lẫn trong chương 10.

## **1. Lifetime là gì?**

Trong Rust, mỗi Reference đều có một Lifetime (vòng đời).

Lifetime xác định khoảng thời gian mà một Reference còn hợp lệ để sử dụng.

Ví dụ:

```
fn main() {
    let x = 5;
    let r = &x;

    println!("{r}");
}
```

Ở đây:

- `x` là dữ liệu gốc.
- `r` là Reference đến `x`.
- `r` chỉ được sử dụng khi `x` còn tồn tại.

Rust sử dụng Borrow Checker để kiểm tra điều này.

**Mục đích chính của Lifetime:** Ngăn chặn Dangling Reference (Reference trỏ đến dữ liệu đã bị giải phóng).

## **2. Dangling Reference – Reference không hợp lệ**

Ví dụ:

```
fn main() {
    let r;

    {
        let x = 5;
        r = &x;
    }

    println!("{r}");
}
```

Code này không biên dịch được.

Tại sao?

1. `x` được tạo bên trong scope.
2. `r` giữ Reference đến `x`.
3. Scope kết thúc, `x` bị hủy.
4. Chương trình vẫn cố sử dụng `r`.

Lúc này `r` sẽ tham chiếu đến dữ liệu không còn tồn tại.

Rust ngăn chặn lỗi này ngay khi biên dịch.

### **Cách hiểu bằng sơ đồ**

**Trường hợp không hợp lệ**

**Scope bên ngoài**

Lifetime dài

`r`

**Scope bên trong**

Lifetime ngắn

`x = 5`

x bị hủy khi scope kết thúc

r vẫn tồn tại nhưng x đã bị hủy → Không hợp lệ

**Trường hợp hợp lệ**

**Scope bên ngoài**\
`x = 5`\
`r = &x`

x tồn tại lâu hơn r → Hợp lệ

## **3. Borrow Checker kiểm tra Lifetime**

Borrow Checker so sánh vòng đời của Reference và dữ liệu mà nó tham chiếu.

Ví dụ:

```
fn main() {
    let x = 5;
    let r = &x;

    println!("{r}");
}
```

Có thể hình dung:

- `'a`: Lifetime của `r`.
- `'b`: Lifetime của `x`.

Điều kiện cần đảm bảo:

```
'a ⊆ 'b
```

Nghĩa là Reference `r` chỉ được sử dụng trong khoảng thời gian mà `x` còn hợp lệ.

Không được để Reference tồn tại lâu hơn dữ liệu gốc mà nó tham chiếu.

## **4. Lifetime trong Function**

Giả sử muốn viết hàm trả về chuỗi dài hơn trong hai chuỗi:

```
fn longest(x: &str, y: &str) -> &str {
    if x.len() > y.len() {
        x
    } else {
        y
    }
}
```

Code này không biên dịch được.

Tại sao?

Hàm có thể trả về:

- Reference đến `x`.
- Hoặc Reference đến `y`.

Compiler không biết Reference trả về phụ thuộc vào vòng đời của tham số nào.

Vì vậy, chúng ta cần khai báo Lifetime.

## **5. Lifetime Annotation – Khai báo Lifetime**

Rust sử dụng cú pháp dấu nháy đơn `'` để khai báo Lifetime.

Ví dụ:

```
'a
'b
'c
```

Sửa hàm `longest()`:

```
fn longest<'a>(
    x: &'a str,
    y: &'a str,
) -> &'a str {
    if x.len() > y.len() {
        x
    } else {
        y
    }
}
```

Giải thích:

| Cú pháp      | Ý nghĩa                           |
| ------------ | --------------------------------- |
| `<'a>`       | Khai báo Lifetime tổng quát `'a`  |
| `x: &'a str` | Reference `x` có Lifetime `'a`    |
| `y: &'a str` | Reference `y` có Lifetime `'a`    |
| `-> &'a str` | Reference trả về có Lifetime `'a` |

Điều này cho compiler biết:

> Reference trả về phải hợp lệ trong khoảng thời gian mà cả hai Reference đầu vào đều hợp lệ.

Lưu ý: `'a` không làm cho dữ liệu sống lâu hơn. Nó chỉ mô tả mối quan hệ giữa các Lifetime.

## **6. Ví dụ thực tế về Lifetime**

```
fn main() {
    let string1 = String::from("long string");

    {
        let string2 = String::from("xyz");

        let result = longest(
            string1.as_str(),
            string2.as_str(),
        );

        println!("{result}");
    }
}
```

Code hợp lệ vì `result` chỉ được sử dụng bên trong scope mà `string2` còn tồn tại.

Nhưng nếu viết:

```
fn main() {
    let string1 = String::from("long string");
    let result;

    {
        let string2 = String::from("xyz");

        result = longest(
            string1.as_str(),
            string2.as_str(),
        );
    }

    println!("{result}");
}
```

Code không hợp lệ.

Lý do:

- `string2` bị hủy khi scope kết thúc.
- `result` có thể đang tham chiếu đến `string2`.
- Sử dụng `result` bên ngoài scope có nguy cơ tạo Dangling Reference.

**Điểm quan trọng:** Lifetime `'a` của hàm `longest()` được xác định theo khoảng thời gian giao nhau của hai Reference đầu vào, không phải kéo dài cả hai Reference.

## **7. Lifetime không thể giải quyết mọi vấn đề**

Lifetime chỉ mô tả mối quan hệ giữa các Reference.

Nó không thể làm cho dữ liệu đã bị hủy tiếp tục tồn tại.

Ví dụ:

```
fn longest<'a>(
    x: &'a str,
    y: &'a str,
) -> &'a str {
    let result = String::from("Hello");

    result.as_str()
}
```

Code không hợp lệ vì:

- `result` được tạo bên trong hàm.
- Khi hàm kết thúc, `result` bị hủy.
- Không thể trả về Reference đến dữ liệu đã bị hủy.

Cách giải quyết phù hợp là trả về dữ liệu sở hữu (Owned Data) thay vì Reference.

Ví dụ:

```
fn longest(
    x: &str,
    y: &str,
) -> String {
    if x.len() > y.len() {
        x.to_string()
    } else {
        y.to_string()
    }
}
```

Hàm trả về `String`, nên dữ liệu được sở hữu độc lập với hai Reference đầu vào.

## **8. Lifetime trong Struct**

Struct có thể lưu Reference thay vì sở hữu dữ liệu.

Khi đó, cần khai báo Lifetime cho Reference.

Ví dụ:

```
struct ImportantExcerpt<'a> {
    part: &'a str,
}
```

Giải thích:

- `<'a>` khai báo Lifetime cho Struct.
- `part: &'a str` lưu Reference có Lifetime `'a`.

Ví dụ sử dụng:

```
fn main() {
    let novel = String::from(
        "Call me Ishmael. Some years ago..."
    );

    let first_sentence = novel
        .split('.')
        .next()
        .unwrap();

    let excerpt = ImportantExcerpt {
        part: first_sentence,
    };
}
```

Struct `ImportantExcerpt` không thể tồn tại lâu hơn dữ liệu mà `part` tham chiếu.

Đây là cách Rust đảm bảo Struct không chứa Reference không hợp lệ.

## **9. Lifetime Elision – Tự động suy luận Lifetime**

Thông thường, Rust có thể tự suy luận Lifetime mà không cần khai báo tường minh.

Ví dụ:

```
fn first_word(s: &str) -> &str {
    // ...
}
```

Thực chất, compiler có thể hiểu tương đương:

```
fn first_word<'a>(s: &'a str) -> &'a str {
    // ...
}
```

Rust áp dụng 3 quy tắc Lifetime Elision:

**Quy tắc 1: Mỗi tham số Reference có Lifetime riêng.**

Ví dụ:

```
fn example(x: &str, y: &str)
```

Tương đương:

```
fn example<'a, 'b>(
    x: &'a str,
    y: &'b str,
)
```

**Quy tắc 2: Nếu chỉ có một Lifetime đầu vào, Lifetime đó được áp dụng cho Reference đầu ra.**

Ví dụ:

```
fn first_word(s: &str) -> &str
```

Tương đương:

```
fn first_word<'a>(s: &'a str) -> &'a str
```

**Quy tắc 3: Với method có&#x20;**`&self`**&#x20;hoặc&#x20;**`&mut self`**, Lifetime của Reference đầu ra được gán theo Lifetime của&#x20;**`self`**&#x20;nếu chưa xác định được bằng các quy tắc trước.**

Ví dụ:

```
struct ImportantExcerpt<'a> {
    part: &'a str,
}

impl<'a> ImportantExcerpt<'a> {
    fn get_part(&self) -> &str {
        self.part
    }
}
```

Compiler tự suy luận Lifetime cho giá trị trả về.

**Lưu ý:** Nếu áp dụng cả 3 quy tắc mà compiler vẫn không xác định được mối quan hệ Lifetime, bạn phải khai báo tường minh.

Đó là lý do hàm `longest(x: &str, y: &str) -> &str` cần khai báo Lifetime.

## **10. Lifetime trong Method**

Khi triển khai method cho Struct có Lifetime:

```
struct ImportantExcerpt<'a> {
    part: &'a str,
}

impl<'a> ImportantExcerpt<'a> {
    fn get_part(&self) -> &str {
        self.part
    }
}
```

Cần hiểu:

- `impl<'a>` khai báo Lifetime sử dụng trong phần triển khai.
- `ImportantExcerpt<'a>` liên kết Struct với Lifetime đó.
- `&self` tham chiếu đến đối tượng hiện tại.
- `-> &str` được suy luận có Lifetime gắn với `self`.

Không phải lúc nào cũng cần khai báo Lifetime cho từng method. Rust có thể tự suy luận theo các quy tắc Elision.

## **11. Static Lifetime –&#x20;**`'static`

Rust có một Lifetime đặc biệt là `'static`.

Nó biểu thị Reference có thể tồn tại trong toàn bộ thời gian chạy của chương trình.

Ví dụ:

```
let s: &'static str = "Hello Rust";
```

String Literal có Lifetime `'static` vì nội dung của nó được lưu trực tiếp trong file thực thi của chương trình.

**Lưu ý:** Không nên tùy tiện thêm `'static` chỉ để sửa lỗi Lifetime. Nó không phải cách kéo dài vòng đời của dữ liệu thông thường.

Nguồn: [Rust Book – Validating References with Lifetimes](https://doc.rust-lang.org/stable/book/ch10-03-lifetime-syntax.html?utm_source=chatgpt.com).

# **Tổng kết toàn bộ chương 10**

Đây là phần quan trọng nhất nên ghi nhớ sau khi học xong chương.

## **1. Phân biệt Generics, Traits và Lifetimes**

| Thành phần | Giải quyết vấn đề gì?                                  |
| ---------- | ------------------------------------------------------ |
| Generics   | Làm sao để code sử dụng được với nhiều kiểu dữ liệu?   |
| Traits     | Làm sao để các kiểu dữ liệu khác nhau có cùng hành vi? |
| Lifetimes  | Làm sao đảm bảo Reference luôn hợp lệ?                 |

## **2. Các cú pháp cần nhớ**

| Cú pháp                 | Ý nghĩa                              |
| ----------------------- | ------------------------------------ |
| `fn example<T>()`       | Hàm sử dụng Generic                  |
| `struct Point<T>`       | Struct sử dụng Generic               |
| `enum Option<T>`        | Enum sử dụng Generic                 |
| `impl<T> Point<T>`      | Triển khai method cho Generic Struct |
| `trait Summary`         | Khai báo Trait                       |
| `impl Summary for User` | Triển khai Trait                     |
| `T: Display`            | Giới hạn Generic bằng Trait          |
| `impl Display`          | Nhận kiểu triển khai Display         |
| `T: Clone + Debug`      | Yêu cầu nhiều Trait                  |
| `where`                 | Khai báo điều kiện Generic           |
| `<'a>`                  | Khai báo Lifetime                    |
| `&'a str`               | Reference có Lifetime `'a`           |
| `&'static str`          | Reference có Lifetime `'static`      |

## **3. Ví dụ kết hợp cả 3 kiến thức**

```
use std::fmt::Display;

struct Article<'a, T> {
    title: &'a str,
    content: T,
}

trait Summary {
    fn summarize(&self) -> String;
}

impl<'a, T: Display> Summary for Article<'a, T> {
    fn summarize(&self) -> String {
        format!("{}: {}", self.title, self.content)
    }
}

fn print_summary<T: Summary>(item: &T) {
    println!("{}", item.summarize());
}
```

Trong ví dụ này:

- `T`: Generic, cho phép `content` có nhiều kiểu dữ liệu.
- `Summary`: Trait định nghĩa hành vi tóm tắt.
- `T: Display`: Yêu cầu `content` có thể hiển thị.
- `'a`: Lifetime của Reference `title`.
- `impl Summary for Article`: Triển khai hành vi cho Struct.
- `print_summary<T: Summary>`: Nhận bất kỳ kiểu nào triển khai `Summary`.

Đây là cách các tính năng của Rust kết hợp với nhau trong code thực tế.

## **4. Những kiến thức nên ưu tiên hiểu sâu**

**Generics**

Nền tảng

- Hiểu `T`, `K`, `V`.
- Generic Function và Struct.
- Monomorphization.

**Traits**

Rất quan trọng

- `trait` và `impl`.
- Trait Bound.
- `impl Trait` và `where`.
- Default Implementation.

**Lifetimes**

Cần hiểu sâu

- Borrow Checker.
- Dangling Reference.
- Lifetime Annotation `'a`.
- Lifetime trong Function và Struct.
- Lifetime Elision.

**Thông điệp quan trọng nhất của chương 10:**

Generics giúp tái sử dụng code, Traits giúp chia sẻ hành vi và Lifetimes giúp đảm bảo an toàn bộ nhớ khi sử dụng Reference.

Ba kiến thức này thường xuất hiện cùng nhau khi đọc các thư viện và code Rust thực tế.

## **Tài liệu gốc**

- [10.0 – Generic Types, Traits, and Lifetimes](https://doc.rust-lang.org/stable/book/ch10-00-generics.html?utm_source=chatgpt.com)
- [10.1 – Generic Data Types](https://doc.rust-lang.org/stable/book/ch10-01-syntax.html?utm_source=chatgpt.com)
- [10.2 – Traits](https://doc.rust-lang.org/stable/book/ch10-02-traits.html?utm_source=chatgpt.com)
- [10.3 – Lifetimes](https://doc.rust-lang.org/stable/book/ch10-03-lifetime-syntax.html?utm_source=chatgpt.com)
