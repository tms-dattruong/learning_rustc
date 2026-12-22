# Rust Book chương 8: Collection phổ biến

Cập nhật: Dec 21, 2026

## 8.0. Tổng quan

Collection là các cấu trúc dữ liệu trong thư viện chuẩn có thể chứa nhiều giá trị. Khác với mảng (array) và tuple, dữ liệu của collection nằm trên **heap**, nên không cần biết kích thước lúc biên dịch và có thể tăng, giảm trong khi chương trình chạy. Mỗi collection có khả năng và chi phí khác nhau; chọn đúng loại cho từng tình huống là kỹ năng bạn sẽ rèn dần.

Chương này nói về ba collection dùng nhiều nhất:

| Collection | Dùng để | Đặc điểm |
| --- | --- | --- |
| `Vec<T>` (vector) | Lưu một số lượng giá trị thay đổi được, đặt cạnh nhau trong bộ nhớ | Mọi phần tử cùng kiểu, truy cập theo chỉ số |
| `String` | Lưu chuỗi ký tự | Mã hóa UTF-8, không truy cập theo chỉ số |
| `HashMap<K, V>` | Gắn một giá trị với một khóa | Một cách cài đặt cụ thể của cấu trúc *map*, truy cập theo khóa |

Thư viện chuẩn còn nhiều collection khác, xem tài liệu `std::collections`. Với mỗi collection, bạn cần nắm: cách tạo, cách cập nhật, cách đọc, và điểm đặc biệt của nó.

## 8.1. Vector: lưu danh sách giá trị

`Vec<T>` (vector) lưu nhiều giá trị trong một cấu trúc, các giá trị nằm cạnh nhau trong bộ nhớ. Vector chỉ chứa các giá trị **cùng kiểu**. Nó phù hợp khi bạn có một danh sách, ví dụ các dòng của một file hay giá cả các món trong giỏ hàng.

### Tạo vector

Tạo vector rỗng bằng `Vec::new`. Vì chưa có phần tử nào, Rust không biết kiểu phần tử, nên bạn phải ghi kiểu (vector được cài bằng generics, sẽ học ở chương 10):

```rust
let v: Vec<i32> = Vec::new();
```

Thường thì bạn tạo vector kèm giá trị ban đầu bằng macro `vec!`, và Rust tự suy ra kiểu (`i32` là kiểu số nguyên mặc định):

```rust
let v = vec![1, 2, 3];
```

### Cập nhật vector

Dùng `push` để thêm phần tử. Vector phải khai báo `mut` mới thay đổi được, và Rust suy ra kiểu từ dữ liệu bạn đẩy vào:

```rust
let mut v = Vec::new();

v.push(5);
v.push(6);
v.push(7);
v.push(8);
```

Ngoài `push`, phương thức `pop` xóa và trả về phần tử cuối. Hãy xem tài liệu API của `Vec<T>` để biết thêm nhiều phương thức hữu ích.

### Đọc phần tử

Có hai cách tham chiếu tới một phần tử: dùng chỉ số (bắt đầu từ 0) hoặc phương thức `get`.

```rust
let v = vec![1, 2, 3, 4, 5];

let third: &i32 = &v[2];
println!("The third element is {third}");

let third: Option<&i32> = v.get(2);
match third {
    Some(third) => println!("The third element is {third}"),
    None => println!("There is no third element."),
}
```

Sự khác nhau nằm ở cách xử lý chỉ số vượt phạm vi:

|  | `&v[i]` | `v.get(i)` |
| --- | --- | --- |
| Kiểu trả về | `&T` | `Option<&T>` |
| Chỉ số ngoài phạm vi | Chương trình **panic** | Trả về `None`, không panic |
| Nên dùng khi | Muốn chương trình dừng nếu truy cập sai | Việc vượt phạm vi có thể xảy ra bình thường, ví dụ chỉ số do người dùng nhập |

```rust
let v = vec![1, 2, 3, 4, 5];

let does_not_exist = &v[100];     // panic
let does_not_exist = v.get(100);  // None
```

### Vector và borrow checker

Khi đã giữ một tham chiếu hợp lệ, borrow checker áp dụng quy tắc sở hữu và mượn: không được có tham chiếu mutable và immutable cùng lúc. Đoạn sau không biên dịch được vì `first` là tham chiếu immutable tới phần tử đầu, còn `push` cần mượn `v` dạng mutable, trong khi `first` vẫn được dùng ở dòng sau:

```rust
let mut v = vec![1, 2, 3, 4, 5];

let first = &v[0];

v.push(6);

println!("The first element is: {first}");
```

Lỗi là `E0502`: cannot borrow `v` as mutable because it is also borrowed as immutable.

Lý do: các phần tử nằm cạnh nhau trong bộ nhớ, nên khi thêm phần tử mà không còn chỗ, vector có thể phải cấp phát vùng nhớ mới và sao chép các phần tử cũ sang đó. Khi đó `first` sẽ trỏ vào vùng nhớ đã giải phóng. Quy tắc mượn ngăn chương trình rơi vào tình huống này.

### Duyệt vector

Dùng vòng lặp `for` thay vì truy cập từng chỉ số. Duyệt tham chiếu immutable:

```rust
let v = vec![100, 32, 57];
for i in &v {
    println!("{i}");
}
```

Duyệt tham chiếu mutable để sửa từng phần tử; phải dùng toán tử dereference `*` để truy cập giá trị mà tham chiếu trỏ tới:

```rust
let mut v = vec![100, 32, 57];
for i in &mut v {
    *i += 50;
}
```

Duyệt như vậy an toàn nhờ borrow checker: nếu chèn hoặc xóa phần tử trong thân vòng lặp, bạn sẽ gặp lỗi biên dịch tương tự ví dụ trên, vì vòng `for` đang giữ tham chiếu tới cả vector.

### Dùng enum để lưu nhiều kiểu

Vector chỉ chứa một kiểu, nhưng các variant của một enum đều thuộc **cùng kiểu enum**. Vì vậy bạn định nghĩa enum có các variant chứa các kiểu khác nhau, rồi tạo vector chứa enum đó. Ví dụ một hàng trong bảng tính có số nguyên, số thực và chuỗi:

```rust
enum SpreadsheetCell {
    Int(i32),
    Float(f64),
    Text(String),
}

let row = vec![
    SpreadsheetCell::Int(3),
    SpreadsheetCell::Text(String::from("blue")),
    SpreadsheetCell::Float(10.12),
];
```

Rust cần biết các kiểu trong vector ngay lúc biên dịch để tính lượng bộ nhớ heap cần cho mỗi phần tử. Kết hợp enum với `match` còn bắt buộc bạn xử lý mọi trường hợp. Nếu không biết trước tập kiểu sẽ xuất hiện lúc chạy thì kỹ thuật enum không dùng được, khi đó dùng trait object (chương 18).

### Drop vector

Như mọi `struct`, vector được giải phóng khi ra khỏi scope, và các phần tử bên trong cũng bị drop theo:

```rust
{
    let v = vec![1, 2, 3, 4];

    // làm gì đó với v
} // <- v ra khỏi scope và được giải phóng ở đây
```

Borrow checker đảm bảo mọi tham chiếu tới nội dung vector chỉ được dùng khi vector còn hợp lệ.

## 8.2. String: lưu văn bản mã hóa UTF-8

Người mới học Rust thường vấp ở chuỗi vì ba lý do cộng lại: Rust hay phơi bày lỗi tiềm ẩn, chuỗi là cấu trúc phức tạp hơn nhiều người nghĩ, và UTF-8. Chuỗi được xếp vào chương collection vì nó được cài như một tập các byte, cộng thêm các phương thức giúp diễn giải các byte đó thành văn bản.

### Hai kiểu chuỗi

|  | `&str` (string slice) | `String` |
| --- | --- | --- |
| Nằm ở đâu | Là kiểu chuỗi duy nhất của ngôn ngữ lõi, thường thấy dưới dạng mượn `&str` | Do thư viện chuẩn cung cấp |
| Đặc điểm | Tham chiếu tới dữ liệu UTF-8 lưu ở nơi khác (string literal nằm trong file thực thi) | Chuỗi UTF-8 sở hữu dữ liệu, có thể tăng và thay đổi |

Khi nói “string” trong Rust, người ta có thể muốn nói `String` hoặc `&str`. Cả hai đều mã hóa UTF-8 và đều được dùng nhiều trong thư viện chuẩn.

### Tạo String

`String` thực chất là lớp bọc quanh một vector byte, kèm thêm các đảm bảo, hạn chế và khả năng, nên nhiều thao tác giống `Vec<T>`:

```rust
let mut s = String::new();
```

Với dữ liệu ban đầu, dùng `to_string` (có sẵn cho mọi kiểu cài `Display`, trong đó có string literal) hoặc `String::from`. Hai cách này làm cùng một việc, chọn cái nào là tùy phong cách:

```rust
let data = "initial contents";

let s = data.to_string();

// Cũng dùng được trực tiếp trên literal:
let s = "initial contents".to_string();

let s = String::from("initial contents");
```

Vì là UTF-8, bạn lưu được văn bản của mọi ngôn ngữ:

```rust
let hello = String::from("السلام عليكم");
let hello = String::from("Dobrý den");
let hello = String::from("Hello");
let hello = String::from("שלום");
let hello = String::from("नमस्ते");
let hello = String::from("こんにちは");
let hello = String::from("안녕하세요");
let hello = String::from("你好");
let hello = String::from("Olá");
let hello = String::from("Здравствуйте");
let hello = String::from("Hola");
```

### Cập nhật String

`String` có thể tăng kích thước và đổi nội dung như `Vec<T>`. Bạn còn nối chuỗi được bằng toán tử `+` hoặc macro `format!`.

**`push_str` và `push`**: `push_str` nối thêm một string slice. Nó nhận slice nên không lấy quyền sở hữu tham số, do đó dùng được `s2` sau khi nối:

```rust
let mut s1 = String::from("foo");
let s2 = "bar";
s1.push_str(s2);
println!("s2 is {s2}");
```

`push` nhận đúng một ký tự (`char`):

```rust
let mut s = String::from("lo");
s.push('l'); // s là "lol"
```

**Nối bằng `+`**:

```rust
let s1 = String::from("Hello, ");
let s2 = String::from("world!");
let s3 = s1 + &s2; // s1 đã bị move, không dùng được nữa
```

Toán tử `+` gọi phương thức `add`, có chữ ký gần như:

```rust
fn add(self, s: &str) -> String {
```

Từ chữ ký này suy ra hai điều:

- Tham số thứ hai là `&str`, nên chỉ cộng được một string slice vào `String`, không cộng được hai `String`. Dù `&s2` có kiểu `&String`, code vẫn biên dịch vì trình biên dịch dùng *deref coercion* để ép nó thành `&s2[..]`. `add` không lấy quyền sở hữu tham số này nên `s2` vẫn dùng được.
- `self` không có `&`, nghĩa là `add` lấy quyền sở hữu `s1`. Nên `s1` bị move và không dùng được nữa. Câu lệnh trông như sao chép cả hai chuỗi nhưng thực ra lấy quyền sở hữu `s1`, nối bản sao nội dung `s2` vào, rồi trả quyền sở hữu kết quả, hiệu quả hơn là sao chép toàn bộ.

Nối nhiều chuỗi bằng `+` rất khó đọc:

```rust
let s1 = String::from("tic");
let s2 = String::from("tac");
let s3 = String::from("toe");

let s = s1 + "-" + &s2 + "-" + &s3;
```

Với các cách ghép phức tạp hơn, dùng `format!`. Macro này hoạt động như `println!` nhưng trả về `String` thay vì in ra màn hình, đọc dễ hơn và dùng tham chiếu nên không lấy quyền sở hữu tham số nào:

```rust
let s = format!("{s1}-{s2}-{s3}");
```

### Vì sao không index được vào String

Ở nhiều ngôn ngữ, bạn lấy ký tự theo chỉ số được. Trong Rust thì không:

```rust
let s1 = String::from("hi");
let h = s1[0]; // Lỗi: the type `str` cannot be indexed by `{integer}`
```

**Biểu diễn bên trong.** `String` bọc một `Vec<u8>`. Với `"Hola"`, `len` là 4 byte vì mỗi chữ cái chiếm 1 byte trong UTF-8. Nhưng với `"Здравствуйте"` (12 chữ cái), Rust trả về **24**, vì mỗi Unicode scalar value ở đây chiếm 2 byte. Do đó chỉ số byte không phải lúc nào cũng tương ứng một scalar value hợp lệ. Với `&hello[0]` trên chuỗi này, byte đầu của `З` là `208`, mà `208` không phải ký tự hợp lệ khi đứng một mình. Ngay cả với `"hi"`, nếu `&"hi"[0]` hợp lệ thì nó trả về `104`, chứ không phải `h`. Rust chọn không biên dịch để tránh lỗi khó phát hiện.

**Ba cách nhìn một chuỗi: byte, scalar value và grapheme cluster.** Lấy từ tiếng Hindi “नमस्ते” (chữ Devanagari):

| Cách nhìn | Kết quả | Số lượng |
| --- | --- | --- |
| Byte (`u8`) | `[224, 164, 168, 224, 164, 174, 224, 164, 184, 224, 165, 141, 224, 164, 164, 224, 165, 135]` | 18 |
| Unicode scalar value (`char`) | `['न', 'म', 'स', '्', 'त', 'े']` | 6, trong đó phần tử thứ 4 và thứ 6 là dấu phụ, không có nghĩa khi đứng riêng |
| Grapheme cluster (gần với “chữ cái” của con người) | `["न", "म", "स्", "ते"]` | 4 |

Rust cho bạn nhiều cách diễn giải dữ liệu thô để mỗi chương trình chọn cách phù hợp, bất kể ngôn ngữ.

Lý do cuối: thao tác index được kỳ vọng luôn mất thời gian hằng số O(1), nhưng với `String` thì Rust phải duyệt từ đầu tới vị trí đó để biết có bao nhiêu ký tự hợp lệ.

### Cắt chuỗi (slicing)

Vì không rõ kiểu trả về nên Rust yêu cầu bạn nói cụ thể. Nếu thật sự cần chỉ số, dùng `[]` với một **khoảng** để tạo string slice theo byte:

```rust
let hello = "Здравствуйте";

let s = &hello[0..4]; // 4 byte đầu: "Зд"
```

Nếu cắt giữa chừng một ký tự, ví dụ `&hello[0..1]`, chương trình **panic** lúc chạy với thông báo byte index không phải ranh giới ký tự. Vì vậy hãy cẩn thận khi cắt theo khoảng.

### Duyệt chuỗi

Hãy nói rõ bạn muốn ký tự hay byte. `chars` trả về từng Unicode scalar value (`char`); `bytes` trả về từng byte thô:

```rust
for c in "Зд".chars() {
    println!("{c}");   // З rồi д
}

for b in "Зд".bytes() {
    println!("{b}");   // 208, 151, 208, 180
}
```

Lấy grapheme cluster (như chữ Devanagari) phức tạp nên thư viện chuẩn không cung cấp; hãy tìm crate phù hợp trên crates.io.

### Chấp nhận độ phức tạp của chuỗi

Rust chọn làm cho việc xử lý `String` đúng đắn trở thành hành vi mặc định, nên bạn phải suy nghĩ về UTF-8 ngay từ đầu. Đổi lại, bạn tránh được lỗi với ký tự không phải ASCII ở giai đoạn sau của dự án. Thư viện chuẩn có nhiều phương thức xử lý đúng các tình huống phức tạp, ví dụ `contains` để tìm và `replace` để thay thế một phần chuỗi.

## 8.3. HashMap: lưu khóa và giá trị tương ứng

`HashMap<K, V>` lưu ánh xạ từ khóa kiểu `K` sang giá trị kiểu `V`, dùng một **hàm băm** (hashing function) để quyết định đặt khóa và giá trị vào bộ nhớ ra sao. Ở các ngôn ngữ khác cấu trúc này có nhiều tên: hash, map, object, hash table, dictionary, associative array. Dùng HashMap khi bạn muốn tra cứu dữ liệu bằng một khóa thuộc kiểu bất kỳ, thay vì chỉ số như vector. Ví dụ theo dõi điểm từng đội: khóa là tên đội, giá trị là điểm.

### Tạo HashMap

Tạo map rỗng bằng `new`, thêm phần tử bằng `insert`:

```rust
use std::collections::HashMap;

let mut scores = HashMap::new();

scores.insert(String::from("Blue"), 10);
scores.insert(String::from("Yellow"), 50);
```

Cần `use` vì trong ba collection, HashMap ít được dùng nhất nên không nằm trong prelude. Thư viện chuẩn cũng hỗ trợ nó ít hơn, ví dụ không có macro dựng sẵn. Giống vector, HashMap lưu dữ liệu trên heap và **đồng nhất kiểu**: mọi khóa cùng kiểu, mọi giá trị cùng kiểu.

### Truy cập giá trị

`get` nhận khóa và trả về `Option<&V>`; nếu không có khóa thì trả về `None`:

```rust
let team_name = String::from("Blue");
let score = scores.get(&team_name).copied().unwrap_or(0);
```

Ở đây `copied` biến `Option<&i32>` thành `Option<i32>`, rồi `unwrap_or(0)` gán `0` nếu khóa không có. Kết quả `score` là `10`.

Duyệt qua từng cặp khóa-giá trị bằng `for`; thứ tự là **tùy ý**:

```rust
for (key, value) in &scores {
    println!("{key}: {value}");
}
```

### Quyền sở hữu trong HashMap

| Loại giá trị | Khi `insert` |
| --- | --- |
| Kiểu cài `Copy` (như `i32`) | Giá trị được **sao chép** vào map |
| Giá trị sở hữu (như `String`) | Giá trị bị **move**, map trở thành chủ sở hữu |
| Tham chiếu | Giá trị không bị move, nhưng giá trị mà tham chiếu trỏ tới phải còn hợp lệ ít nhất bằng thời gian map tồn tại (xem lifetime, chương 10) |

```rust
let field_name = String::from("Favorite color");
let field_value = String::from("Blue");

let mut map = HashMap::new();
map.insert(field_name, field_value);
// field_name và field_value không còn hợp lệ ở đây
```

### Cập nhật HashMap

Số cặp có thể tăng, nhưng mỗi khóa duy nhất chỉ gắn với **một** giá trị tại một thời điểm (ngược lại thì được: hai khóa có thể cùng giá trị). Khi khóa đã có giá trị, bạn chọn một trong ba cách: thay giá trị cũ, giữ giá trị cũ và bỏ qua giá trị mới, hoặc kết hợp cả hai.

**Ghi đè giá trị.** `insert` lại cùng khóa sẽ thay giá trị cũ:

```rust
scores.insert(String::from("Blue"), 10);
scores.insert(String::from("Blue"), 25);

println!("{scores:?}"); // {"Blue": 25}
```

**Chỉ thêm nếu khóa chưa có.** Dùng API `entry`, nhận khóa cần kiểm tra và trả về một enum `Entry` biểu diễn giá trị có thể tồn tại hoặc không. `or_insert` trả về tham chiếu mutable tới giá trị của khóa nếu có; nếu chưa, nó chèn tham số làm giá trị mới rồi trả về tham chiếu mutable tới giá trị mới. Cách này gọn hơn tự viết logic và hợp với borrow checker hơn:

```rust
let mut scores = HashMap::new();
scores.insert(String::from("Blue"), 10);

scores.entry(String::from("Yellow")).or_insert(50);
scores.entry(String::from("Blue")).or_insert(50);

println!("{scores:?}"); // {"Yellow": 50, "Blue": 10}
```

Lần gọi đầu thêm `Yellow` với 50 vì chưa có; lần hai không đổi gì vì `Blue` đã là 10.

**Cập nhật dựa trên giá trị cũ.** Ví dụ đếm số lần mỗi từ xuất hiện:

```rust
let text = "hello world wonderful world";

let mut map = HashMap::new();

for word in text.split_whitespace() {
    let count = map.entry(word).or_insert(0);
    *count += 1;
}

println!("{map:?}"); // {"world": 2, "hello": 1, "wonderful": 1} (thứ tự có thể khác)
```

`split_whitespace` trả về iterator các slice tách theo khoảng trắng. `or_insert` trả về `&mut V`, nên phải dereference `count` bằng `*` trước khi gán. Tham chiếu mutable ra khỏi scope ở cuối vòng `for`, nên các thay đổi này an toàn và hợp lệ theo quy tắc mượn.

### Hàm băm

Mặc định `HashMap` dùng hàm băm **SipHash**, có khả năng chống tấn công từ chối dịch vụ (DoS) nhắm vào bảng băm. Nó không phải thuật toán nhanh nhất, nhưng đánh đổi hiệu năng lấy an toàn được coi là đáng giá. Nếu đo hiệu năng thấy quá chậm, bạn đổi sang hasher khác, là một kiểu cài trait `BuildHasher` (trait học ở chương 10). Bạn không cần tự cài từ đầu: crates.io có nhiều thư viện cung cấp các thuật toán băm phổ biến.

## Tổng kết chương 8

Vector, string và hash map cung cấp phần lớn chức năng cần thiết để lưu, truy cập và sửa dữ liệu trong chương trình. Cả ba đều lưu dữ liệu trên heap.

### So sánh nhanh

|  | `Vec<T>` | `String` | `HashMap<K, V>` |
| --- | --- | --- | --- |
| Lưu | Dãy giá trị cùng kiểu | Văn bản UTF-8 | Cặp khóa-giá trị |
| Tạo | `Vec::new()`, `vec![...]` | `String::new()`, `String::from(...)`, `.to_string()` | `HashMap::new()` (cần `use std::collections::HashMap`) |
| Thêm | `push` | `push_str`, `push`, `+`, `format!` | `insert`, `entry(...).or_insert(...)` |
| Đọc một phần tử | `&v[i]` (panic nếu sai) hoặc `v.get(i)` (`Option`) | Không index; cắt theo khoảng byte, hoặc `chars()`/`bytes()` | `get(&key)` (`Option`) |
| Duyệt | `for x in &v` | `chars()`, `bytes()` | `for (k, v) in &map`, thứ tự tùy ý |
| Bẫy hay gặp | Giữ tham chiếu rồi `push` gây lỗi borrow checker | Cắt giữa ký tự gây panic | `insert` ghi đè; khóa và giá trị sở hữu bị move vào map |

### Ví dụ tổng hợp (biên dịch được)

Đếm từ bằng `HashMap`, chuyển sang `Vec` để sắp xếp, rồi ghép kết quả bằng `String`:

```rust
use std::collections::HashMap;

fn main() {
    let text = "hello world wonderful world";

    // HashMap: đếm số lần xuất hiện của từng từ
    let mut counts: HashMap<&str, i32> = HashMap::new();
    for word in text.split_whitespace() {
        *counts.entry(word).or_insert(0) += 1;
    }

    // Vec: HashMap không có thứ tự nên chuyển sang vector rồi sắp xếp
    let mut entries: Vec<(&str, i32)> = counts.into_iter().collect();
    entries.sort_by(|a, b| b.1.cmp(&a.1).then(a.0.cmp(b.0)));

    // String: ghép kết quả bằng format!
    let report: Vec<String> = entries
        .iter()
        .map(|(w, c)| format!("{w}={c}"))
        .collect();
    println!("{}", report.join(", "));
}
```

Kết quả: `world=2, hello=1, wonderful=1`.

### Kiểm tra lại bản thân

- Vì sao `vec![1, 2, 3]` không cần ghi kiểu còn `Vec::new()` thì cần (khi chưa có phần tử)?
- Khi nào dùng `&v[i]`, khi nào dùng `v.get(i)`?
- Vì sao giữ `&v[0]` rồi `v.push(6)` không biên dịch được?
- Làm sao lưu nhiều kiểu trong một vector, và khi nào cách đó không dùng được?
- `&str` khác `String` thế nào? Vì sao `s1 + &s2` làm `s1` không dùng được nhưng `s2` vẫn dùng được?
- Vì sao Rust không cho `s[0]` trên `String`? Byte, scalar value và grapheme cluster khác nhau thế nào?
- Khi nào `entry().or_insert()` có lợi so với `insert`?
- Hàm băm mặc định của `HashMap` là gì và vì sao chọn nó?

### Bài tập cuối chương (của sách)

1. Cho danh sách số nguyên, dùng vector để trả về trung vị (giá trị ở giữa khi đã sắp xếp) và mốt (giá trị xuất hiện nhiều nhất; hash map sẽ hữu ích).
2. Chuyển chuỗi sang Pig Latin: phụ âm đầu của mỗi từ được chuyển xuống cuối từ rồi thêm *ay* (*first* thành *irst-fay*); từ bắt đầu bằng nguyên âm thì thêm *hay* vào cuối (*apple* thành *apple-hay*). Nhớ các chi tiết về UTF-8.
3. Dùng hash map và vector tạo giao diện văn bản cho phép thêm tên nhân viên vào phòng ban (ví dụ “Add Sally to Engineering”), rồi lấy danh sách người của một phòng ban hoặc của cả công ty theo phòng ban, sắp xếp theo thứ tự chữ cái.

### Nguồn

Nội dung được đối chiếu với các trang gốc của *The Rust Programming Language* (đọc ngày 21/12/2026):

- [Common Collections](https://doc.rust-lang.org/stable/book/ch08-00-common-collections.html)
- [Storing Lists of Values with Vectors](https://doc.rust-lang.org/stable/book/ch08-01-vectors.html)
- [Storing UTF-8 Encoded Text with Strings](https://doc.rust-lang.org/stable/book/ch08-02-strings.html)
- [Storing Keys with Associated Values in Hash Maps](https://doc.rust-lang.org/stable/book/ch08-03-hash-maps.html)
