# **Chương 8: Common Collections – Các cấu trúc dữ liệu phổ biến trong Rust**

Bản diễn giải tiếng Việt ngắn gọn, dễ hiểu, giữ lại các kiến thức và ví dụ code quan trọng theo tài liệu chính thức.

**Nội dung chương:**

- 8.1. Vector (`Vec<T>`)
- 8.2. String (`String`, `&str`)
- 8.3. HashMap (`HashMap<K, V>`)

## **8.0. Tổng quan**

Collection là cấu trúc dữ liệu dùng để lưu trữ nhiều giá trị.

Khác với Array có kích thước cố định, Collection có thể tăng hoặc giảm kích thước trong quá trình chương trình chạy.

Dữ liệu của chúng được lưu trữ trên Heap.

| Collection      | Chức năng                         | Tương đương C#            |
| --------------- | --------------------------------- | ------------------------- |
| `Vec<T>`        | Danh sách có kích thước linh hoạt | `List<T>`                 |
| `String`        | Chuỗi ký tự có thể thay đổi       | Gần giống `StringBuilder` |
| `HashMap<K, V>` | Lưu trữ Key – Value               | `Dictionary<K, V>`        |

[Data Structure and Algorithms IN C: Linear List (Dynamic Array) | by PrimerPy | Medium](https://images.openai.com/static-rsc-4/rVVv_g4fPNf6oKo3PP-mWgNVfpHQhQTkX8X0Vj2dZ6GWx42ViEBqbnU-KMurFPgL5PW4dCellkNPyDWlgDJJjENfJ-6xX3bPwpFXwbg2HPXzxNRl9wq9HEsrJVxozUkEm1zeTCXP8E2tK4HzGXi7j0ZfDszOiTJmpDF-Yr1txVs?purpose=inline)

**Vector**

Danh sách phần tử cùng kiểu dữ liệu.

[Strings in Programming Languages](https://images.openai.com/static-rsc-4/_aaORBCAyxynX-96ocUAQMrPOnQOXjw5awmDzIaDst6sK1ZOIt6LTkLmww_TMkXWEznCwPu4kYcqo9SMW-wb8onk_37FlxnRb-_sExcXawQF61sdm5NFqyeXnR94TH7M5Vwr0pn-9d2W7uLErKpnmcgOWdB7eQh1SC5DOjYkxNM?purpose=inline)

**String**

Chuỗi văn bản được mã hóa UTF-8.

[HashMap in Java: Powerful Insights](https://images.openai.com/static-rsc-4/pRu3cTRqp3xJ5mIlac70_snuqcQoi-MEShrKNholNyI6G-ysyZDJKhmge-AUNeGQC2Pzd-absig5vTS_mi8bC5UftQPWofHXd994_W8we2_2oB9-K9agkOe16O9_AzAqWMJwafNiXfsJEZw-f-I6JCXORpunMiNw0yv7m3ENhxI?purpose=inline)

**HashMap**

Lưu trữ dữ liệu theo cặp Key – Value.

Nguồn:&#x20;

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language



# **8.1. Storing Lists of Values with Vectors**

## **1. Vector là gì?**

`Vec<T>` là cấu trúc dữ liệu lưu trữ nhiều phần tử liên tiếp trong bộ nhớ.

- Các phần tử phải cùng kiểu dữ liệu.
- Có thể tăng hoặc giảm kích thước.
- Truy cập phần tử bằng index.
- Index bắt đầu từ `0`.

Vec\<i32>

**10**

Index 0

**20**

Index 1

**30**

Index 2

**40**

Index 3

**50**

Index 4

## **2. Khởi tạo Vector**

### **Cách 1: Sử dụng&#x20;**`Vec::new()`

```
let v: Vec<i32> = Vec::new();
```

Vì Vector đang rỗng nên cần khai báo kiểu dữ liệu nếu Rust chưa thể suy luận.

### **Cách 2: Sử dụng macro&#x20;**`vec!`

```
let v = vec![1, 2, 3, 4, 5];
```

Rust tự động suy luận kiểu `Vec<i32>`.

### **Cách 3: Thêm phần tử bằng&#x20;**`push()`

```
let mut v = Vec::new();

v.push(10);
v.push(20);
v.push(30);
```

Kết quả: `[10, 20, 30]`.

Cần sử dụng `mut` nếu muốn thay đổi Vector.

## **3. Truy cập phần tử**

Có hai cách chính.

### **Cách 1: Sử dụng Index**

```
let v = vec![10, 20, 30];

let value = v[1];

println!("{value}");
```

Kết quả: `20`.

Nếu truy cập index không tồn tại, chương trình sẽ bị `panic`.

```
let value = v[100]; // Panic
```

### **Cách 2: Sử dụng&#x20;**`get()`

```
let v = vec![10, 20, 30];

match v.get(1) {
    Some(value) => println!("{value}"),
    None => println!("Không tồn tại"),
}
```

`get()` trả về `Option<&T>`.

| Phương pháp    | Tồn tại        | Không tồn tại |
| -------------- | -------------- | ------------- |
| `v[index]`     | Trả về phần tử | Panic         |
| `v.get(index)` | `Some(&T)`     | `None`        |

**Nên sử dụng&#x20;**`get()`**&#x20;khi index đến từ người dùng hoặc có khả năng không hợp lệ.**

## **4. Ownership và Vector**

Ví dụ sau sẽ bị lỗi biên dịch:

```
let mut v = vec![1, 2, 3];

let first = &v[0];

v.push(4);

println!("{first}");
```

Nguyên nhân: Khi thêm phần tử, Vector có thể phải cấp phát lại bộ nhớ. Reference `first` có nguy cơ trỏ đến vùng nhớ không còn hợp lệ.

Trước khi push

1

2

3

Sau khi cấp phát lại bộ nhớ (có thể xảy ra)

1

2

3

4

Rust ngăn chặn tình huống này bằng Borrow Checker.

Cách sửa:

```
let mut v = vec![1, 2, 3];

let first = &v[0];
println!("{first}");

v.push(4);
```

Reference không còn được sử dụng khi gọi `push()`.

## **5. Duyệt Vector**

### **Duyệt chỉ đọc**

```
let v = vec![10, 20, 30];

for item in &v {
    println!("{item}");
}
```

### **Duyệt và thay đổi giá trị**

```
let mut v = vec![10, 20, 30];

for item in &mut v {
    *item += 5;
}
```

Kết quả: `[15, 25, 35]`.

`*item` dùng để truy cập và thay đổi giá trị thông qua reference.

### **Duyệt và lấy ownership**

```
for item in v {
    println!("{item}");
}
```

Với Vector chứa `String`, cách này sẽ chuyển ownership của các phần tử vào vòng lặp và tiêu thụ Vector.

## **6. Lưu trữ nhiều kiểu dữ liệu**

Vector chỉ chứa một kiểu dữ liệu, nhưng có thể sử dụng `enum` để biểu diễn nhiều loại giá trị.

```
enum Cell {
    Integer(i32),
    Float(f64),
    Text(String),
}

let row = vec![
    Cell::Integer(10),
    Cell::Float(3.14),
    Cell::Text(String::from("Hello")),
];
```

Tất cả phần tử đều có kiểu `Cell`, nhưng chứa các loại dữ liệu khác nhau.

## **7. Các phương thức Vector thường dùng**

| Method       | Chức năng                  |
| ------------ | -------------------------- |
| `push()`     | Thêm cuối                  |
| `pop()`      | Xóa và trả về phần tử cuối |
| `len()`      | Số phần tử                 |
| `is_empty()` | Kiểm tra rỗng              |
| `get()`      | Truy cập an toàn           |
| `remove()`   | Xóa theo index             |
| `insert()`   | Chèn theo index            |
| `contains()` | Kiểm tra tồn tại           |
| `clear()`    | Xóa toàn bộ                |

Nguồn:&#x20;

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language



# **8.2. Storing UTF-8 Encoded Text with Strings**

## **1. Phân biệt&#x20;**`String`**&#x20;và&#x20;**`&str`

Trong Rust, có hai kiểu chuỗi thường gặp.

| Đặc điểm             | `String`                | `&str`           |
| -------------------- | ----------------------- | ---------------- |
| Ownership            | Sở hữu dữ liệu          | Mượn dữ liệu     |
| Thay đổi nội dung    | Có nếu `mut`            | Không qua `&str` |
| Kích thước linh hoạt | Có                      | Không            |
| Mã hóa               | UTF-8                   | UTF-8            |
| Ví dụ                | `String::from("Hello")` | `"Hello"`        |

```
let s1: &str = "Hello";

let s2: String = String::from("Hello");
```

- `String`: Chuỗi có ownership, có thể mở rộng.
- `&str`: Reference đến một đoạn chuỗi UTF-8.

## **2. Khởi tạo String**

### **Cách 1: String::new()**

```
let mut s = String::new();
```

### **Cách 2: String::from()**

```
let s = String::from("Hello Rust");
```

### **Cách 3: to_string()**

```
let s = "Hello Rust".to_string();
```

Hai cách cuối có kết quả tương đương.

## **3. Thay đổi String**

### **Thêm chuỗi bằng&#x20;**`push_str()`

```
let mut s = String::from("Hello");

s.push_str(" Rust");

println!("{s}");
```

Kết quả:

```
Hello Rust
```

`push_str()` nhận một `&str`, không lấy ownership của chuỗi được truyền vào.

```
let mut s1 = String::from("Hello ");
let s2 = String::from("Rust");

s1.push_str(&s2);

println!("{s1}");
println!("{s2}"); // Vẫn sử dụng được
```

### **Thêm một ký tự bằng&#x20;**`push()`

```
let mut s = String::from("Hel");

s.push('l');
s.push('o');
```

Kết quả: `Hello`.

Lưu ý:

- `push_str()` nhận `&str`.
- `push()` nhận `char`.
- `char` sử dụng dấu nháy đơn.

## **4. Nối chuỗi bằng toán tử&#x20;**`+`

```
let s1 = String::from("Hello ");
let s2 = String::from("Rust");

let s3 = s1 + &s2;

println!("{s3}");
```

Kết quả: `Hello Rust`.

### **Ownership khi nối chuỗi**

```
let s3 = s1 + &s2;
```

- `s1`: Bị chuyển ownership, không thể tiếp tục sử dụng.
- `s2`: Chỉ được mượn, vẫn sử dụng được.
- `s3`: Sở hữu chuỗi kết quả.

`s1` → **Move ownership** → `s3`

`s2` → **Borrow** → `&s2`

Nguyên nhân là toán tử `+` sử dụng phương thức `add()` có dạng:

```
fn add(self, s: &str) -> String
```

`self` nhận ownership của chuỗi đầu tiên.

## **5. Nối nhiều chuỗi bằng&#x20;**`format!`

```
let first_name = String::from("Thanh");
let last_name = String::from("Dat");

let full_name = format!("{first_name} {last_name}");

println!("{full_name}");
```

Ưu điểm:

- Dễ đọc.
- Nối được nhiều chuỗi.
- Không lấy ownership của các biến được định dạng.

| Cách nối     | Ownership                          |
| ------------ | ---------------------------------- |
| `push_str()` | Thay đổi chuỗi đích                |
| `s1 + &s2`   | Move `s1`                          |
| `format!()`  | Không move các biến được định dạng |

**Khuyến nghị:** Khi nối nhiều chuỗi, ưu tiên `format!()` để code dễ đọc.

## **6. Tại sao không thể truy cập String bằng Index?**

Code sau bị lỗi:

```
let s = String::from("Hello");

let first = s[0]; // Error
```

Nguyên nhân: Rust sử dụng UTF-8, mỗi ký tự có thể chiếm số byte khác nhau.

**Chuỗi ASCII**

**H**

1 byte

**e**

1 byte

**l**

1 byte

**l**

1 byte

**o**

1 byte

Tổng cộng: 5 byte

**Chuỗi UTF-8**

**H**

1 byte

**ế**

3 bytes

**l**

1 byte

**l**

1 byte

**o**

1 byte

Tổng cộng: 7 byte

Ví dụ:

```
let s = String::from("ế");

println!("{}", s.len()); // 3
```

`len()` trả về số byte, không phải số ký tự.

Rust không hỗ trợ `s[index]` vì không thể xác định đơn giản index đó đại diện cho byte hay ký tự.

## **7. Cắt chuỗi bằng Slice**

```
let s = String::from("Hello Rust");

let hello = &s[0..5];

println!("{hello}");
```

Kết quả: `Hello`.

Tuy nhiên, vị trí cắt phải nằm đúng ranh giới ký tự UTF-8.

```
let s = String::from("ế");

let part = &s[0..1]; // Panic
```

Vì ký tự `ế` chiếm 3 byte, cắt tại byte thứ nhất sẽ làm hỏng UTF-8.

## **8. Duyệt String**

### **Duyệt theo ký tự Unicode**

```
let s = String::from("Hello");

for c in s.chars() {
    println!("{c}");
}
```

### **Duyệt theo byte**

```
let s = String::from("Hello");

for b in s.bytes() {
    println!("{b}");
}
```

### **Phân biệt**

| Method       | Chức năng                  |
| ------------ | -------------------------- |
| `len()`      | Độ dài tính bằng byte      |
| `chars()`    | Duyệt Unicode scalar value |
| `bytes()`    | Duyệt từng byte            |
| `push()`     | Thêm một `char`            |
| `push_str()` | Thêm một `&str`            |

Lưu ý: Một ký tự mà người dùng nhìn thấy đôi khi được tạo thành từ nhiều Unicode scalar value. Vì vậy, `chars()` không phải lúc nào cũng tương ứng với số ký tự hiển thị.

Nguồn:&#x20;

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language



# **8.3. Storing Keys with Associated Values in Hash Maps**

## **1. HashMap là gì?**

`HashMap<K, V>` là cấu trúc dữ liệu lưu trữ các cặp Key – Value.

- `K`: Kiểu dữ liệu của Key.
- `V`: Kiểu dữ liệu của Value.
- Mỗi Key là duy nhất.
- Nhiều Key có thể có cùng Value.
- Không đảm bảo thứ tự khi duyệt.

### **HashMap\<String, i32>**

| **Key** | **Value** |
| ------- | --------- |
| Apple   | 10        |
| Banana  | 20        |
| Orange  | 30        |

Tương đương với C#:

```
Dictionary<string, int> products = new();
```

## **2. Khởi tạo HashMap**

Cần import từ thư viện chuẩn.

```
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();

    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
}
```

Rust tự suy luận kiểu:

```
HashMap<String, i32>
```

Nếu muốn khai báo rõ ràng:

```
let mut scores: HashMap<String, i32> = HashMap::new();
```

## **3. Truy cập Value bằng&#x20;**`get()`

```
let team = String::from("Blue");

let score = scores.get(&team);
```

`get()` trả về `Option<&V>`.

### **Sử dụng&#x20;**`match`

```
match scores.get(&team) {
    Some(score) => println!("{score}"),
    None => println!("Không tìm thấy"),
}
```

### **Sử dụng giá trị mặc định**

```
let score = scores.get(&team).copied().unwrap_or(0);
```

Giải thích:

- `get()`: Trả về `Option<&i32>`.
- `copied()`: Sao chép giá trị thành `Option<i32>`.
- `unwrap_or(0)`: Nếu không tồn tại thì trả về `0`.

## **4. Duyệt HashMap**

```
for (key, value) in &scores {
    println!("{key}: {value}");
}
```

Kết quả có thể là:

```
Blue: 10
Yellow: 50
```

Thứ tự có thể thay đổi giữa các lần chạy.

## **5. Ownership trong HashMap**

```
let key = String::from("Color");
let value = String::from("Blue");

let mut map = HashMap::new();

map.insert(key, value);
```

Sau khi gọi `insert()`:

- HashMap sở hữu `key` và `value`.
- Hai biến `key`, `value` không thể tiếp tục sử dụng.

```
println!("{key}"); // Error
```

Nếu muốn giữ lại dữ liệu:

```
map.insert(key.clone(), value.clone());
```

Nếu kiểu dữ liệu implement `Copy`, chẳng hạn `i32`, Rust sẽ sao chép thay vì move.

Cũng có thể lưu reference trong HashMap, nhưng dữ liệu được tham chiếu phải tồn tại đủ lâu (liên quan đến Lifetime ở chương 10).

## **6. Cập nhật HashMap**

Có ba trường hợp quan trọng.

### **Trường hợp 1: Ghi đè giá trị**

```
scores.insert(String::from("Blue"), 10);

scores.insert(String::from("Blue"), 25);
```

Kết quả:

```
{"Blue": 25}
```

Nếu Key đã tồn tại, `insert()` sẽ thay thế Value cũ.

### **Trường hợp 2: Chỉ thêm khi Key chưa tồn tại**

Sử dụng `entry().or_insert()`.

```
scores.entry(String::from("Blue")).or_insert(50);

scores.entry(String::from("Yellow")).or_insert(50);
```

Giả sử ban đầu `Blue = 10`.

Kết quả:

```
Blue: 10
Yellow: 50
```

- `Blue` đã tồn tại nên giữ nguyên.
- `Yellow` chưa tồn tại nên được thêm mới.

### **Trường hợp 3: Cập nhật dựa trên giá trị cũ**

```
let score = scores
    .entry(String::from("Blue"))
    .or_insert(0);

*score += 10;
```

`or_insert()` trả về mutable reference (`&mut V`).

- Nếu Key chưa tồn tại: Thêm giá trị `0`.
- Nếu Key đã tồn tại: Lấy reference đến giá trị hiện tại.
- `*score += 10`: Tăng giá trị thêm 10.

## **7. Ví dụ thực tế: Đếm số lần xuất hiện của từ**

Đây là ví dụ quan trọng trong tài liệu Rust.

```
use std::collections::HashMap;

fn main() {
    let text = "hello world hello rust world hello";

    let mut map = HashMap::new();

    for word in text.split_whitespace() {
        let count = map.entry(word).or_insert(0);

        *count += 1;
    }

    println!("{map:?}");
}
```

Kết quả (thứ tự có thể khác):

### **Word Count**

hello

**3**

world

**2**

rust

**1**

### **Giải thích từng bước**

```
for word in text.split_whitespace()
```

Tách chuỗi thành từng từ và duyệt qua chúng.

```
let count = map.entry(word).or_insert(0);
```

Nếu từ chưa tồn tại thì khởi tạo số lần xuất hiện bằng `0`.

```
*count += 1;
```

Tăng số lần xuất hiện lên 1.

### **Mô phỏng quá trình đếm**

hello

world

hello

rust

world

hello

Đã xử lý 0/6 từHashMap đang rỗng.

ResetBước tiếp theo

## **8. Các phương thức HashMap thường dùng**

| Method           | Chức năng             |
| ---------------- | --------------------- |
| `new()`          | Khởi tạo HashMap      |
| `insert()`       | Thêm hoặc ghi đè      |
| `get()`          | Lấy Value theo Key    |
| `remove()`       | Xóa theo Key          |
| `contains_key()` | Kiểm tra Key tồn tại  |
| `entry()`        | Truy cập một Entry    |
| `or_insert()`    | Thêm nếu chưa tồn tại |
| `len()`          | Số cặp Key – Value    |
| `is_empty()`     | Kiểm tra rỗng         |
| `clear()`        | Xóa toàn bộ           |

## **9. Hashing Function**

HashMap sử dụng hàm băm để xác định vị trí lưu trữ dữ liệu.

[A Beginner’s Guide to Data Structure and Algorithm (DSA)](https://images.openai.com/static-rsc-4/GXHAFQxvBDCLis2ey0x4V1vH0W8WDTB_6VuPQWzkqA_ZOvTg2EmyuoGwrRzyjRwYWOnZ_EXikqfhqQ3FjkLmlGQNM3Ax65vWNJt42NVpc-3VlvjScX7AxsIg1z4GV07A975RgNHS32yRiCfMrJZGBPY5KB81l8gQAcnnmo3z0qQ?purpose=inline)

[bosscoderacademy.com](https://www.bosscoderacademy.com/blog/beginners-guide-to-data-structures-and-algorithms?utm_source=chatgpt.com)

Quy trình cơ bản:

1. Nhận Key.
2. Tính giá trị Hash.
3. Xác định vị trí lưu trữ.
4. Lưu hoặc tìm kiếm Value.

HashMap có tốc độ truy xuất trung bình rất nhanh, thường là O(1).

Rust sử dụng thuật toán băm mặc định có khả năng chống lại các cuộc tấn công gây Hash Collision. Có thể thay đổi thuật toán nếu cần tối ưu hiệu năng.

Nguồn:&#x20;

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language



# **8.4. So sánh Vector, String và HashMap**

| Tiêu chí             | Vec        | String          | HashMap       |
| -------------------- | ---------- | --------------- | ------------- |
| Lưu trữ              | Phần tử    | Văn bản UTF-8   | Key – Value   |
| Kích thước linh hoạt | Có         | Có              | Có            |
| Truy cập             | Index      | Slice, iterator | Key           |
| Thứ tự               | Có         | Có              | Không đảm bảo |
| Kiểu dữ liệu         | Một kiểu T | UTF-8           | K và V        |
| Thêm dữ liệu         | `push()`   | `push_str()`    | `insert()`    |
| Xóa dữ liệu          | `remove()` | `remove()`      | `remove()`    |

## **Khi nào nên sử dụng?**

### **Sử dụng Vector**

Khi cần lưu danh sách sản phẩm, người dùng, đơn hàng.

```
let products: Vec<String> = vec![
    String::from("Laptop"),
    String::from("Mouse"),
];
```

### **Sử dụng String**

Khi cần lưu và xử lý văn bản.

```
let mut message = String::from("Hello");

message.push_str(" World");
```

### **Sử dụng HashMap**

Khi cần tìm kiếm dữ liệu theo Key.

```
let mut inventory = HashMap::new();

inventory.insert("Apple", 100);
inventory.insert("Banana", 50);
```

# **8.5. Ví dụ tổng hợp thực tế**

Xây dựng chương trình quản lý số lượng sản phẩm bằng HashMap và Vector.

```
use std::collections::HashMap;

fn main() {
    let mut inventory: HashMap<String, i32> = HashMap::new();

    inventory.insert(String::from("Laptop"), 10);
    inventory.insert(String::from("Mouse"), 50);
    inventory.insert(String::from("Keyboard"), 30);

    // Thêm 5 Laptop
    let quantity = inventory
        .entry(String::from("Laptop"))
        .or_insert(0);

    *quantity += 5;

    // Tìm kiếm sản phẩm
    let name = String::from("Laptop");

    match inventory.get(&name) {
        Some(qty) => println!("{name}: {qty}"),
        None => println!("Không tìm thấy"),
    }

    // Duyệt toàn bộ sản phẩm
    for (name, qty) in &inventory {
        println!("{name}: {qty}");
    }
}
```

Kết quả có thể là:

```
Laptop: 15
Laptop: 15
Mouse: 50
Keyboard: 30
```

# **8.6. Tổng kết kiến thức cần nhớ**

## **Vector**

```
let mut v = vec![1, 2, 3];

v.push(4);

let first = v.get(0);

for item in &v {
    println!("{item}");
}
```

## **String**

```
let mut s = String::from("Hello");

s.push_str(" Rust");
s.push('!');

println!("{s}");
```

## **HashMap**

```
use std::collections::HashMap;

let mut map = HashMap::new();

map.insert("Apple", 10);

let value = map.get("Apple");

*map.entry("Apple").or_insert(0) += 1;
```

## **Những điểm dễ nhầm lẫn**

| Nội dung        | Cần ghi nhớ                        |
| --------------- | ---------------------------------- |
| `Vec<T>`        | Chỉ chứa một kiểu dữ liệu          |
| `get()`         | Trả về `Option`                    |
| Index Vector    | Có thể gây panic                   |
| `String`        | Sở hữu dữ liệu                     |
| `&str`          | Mượn dữ liệu chuỗi                 |
| `String::len()` | Đếm byte                           |
| `s1 + &s2`      | Move ownership của `s1`            |
| `format!()`     | Không move các biến được định dạng |
| `HashMap`       | Key duy nhất                       |
| `insert()`      | Ghi đè nếu Key tồn tại             |
| `or_insert()`   | Chỉ thêm nếu Key chưa tồn tại      |
| `&mut`          | Mượn để thay đổi dữ liệu           |
| `*`             | Dereference reference              |

# **8.7. Kiến thức trọng tâm khi học Rust**

Hiểu cách sử dụng `Vec<T>`.

Phân biệt `String` và `&str`.

Hiểu Ownership và Borrowing trong Collection.

Hiểu UTF-8 và lý do String không hỗ trợ Index.

Sử dụng `HashMap` để lưu Key – Value.

Hiểu `entry().or_insert()`.

Xử lý `Option` khi truy cập dữ liệu.

**Đánh giá độ quan trọng:** Chương 8 rất quan trọng khi lập trình Rust thực tế, đặc biệt là `Vec`, `String`, `HashMap` và cách kết hợp chúng với Ownership, Borrowing, Option.

### **Tài liệu gốc**

- [8.0 – Common Collections](https://doc.rust-lang.org/stable/book/ch08-00-common-collections.html?utm_source=chatgpt.com)
- [8.1 – Vectors](https://doc.rust-lang.org/stable/book/ch08-01-vectors.html?utm_source=chatgpt.com)
- [8.2 – Strings](https://doc.rust-lang.org/stable/book/ch08-02-strings.html?utm_source=chatgpt.com)
- [8.3 – Hash Maps](https://doc.rust-lang.org/stable/book/ch08-03-hash-maps.html?utm_source=chatgpt.com)

**Chương tiếp theo:** Chapter 9 – Error Handling (Xử lý lỗi với `Result`, `panic!` và các cơ chế xử lý lỗi trong Rust).