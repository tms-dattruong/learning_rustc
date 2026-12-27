# **Rust – Chương 12: Xây dựng chương trình dòng lệnh (An I/O Project)**

**Bản rút gọn:** Giữ lại khoảng 80–90% kiến thức quan trọng, tập trung vào cách xây dựng một chương trình CLI thực tế bằng Rust. Lược bỏ các đoạn giải thích lặp lại nhưng giữ code, cú pháp, cách tổ chức và các nguyên tắc cần nhớ.

**Dự án thực hành:** Xây dựng `minigrep` – phiên bản đơn giản của công cụ tìm kiếm dòng văn bản `grep`.

## **12.00 – Giới thiệu dự án**

[Nguyên tác: An I/O Project](https://doc.rust-lang.org/stable/book/ch12-00-an-io-project.html?utm_source=chatgpt.com)

Trong chương này, chúng ta sẽ xây dựng chương trình dòng lệnh có khả năng:

1. Nhận từ khóa tìm kiếm từ command line.
2. Nhận đường dẫn file cần tìm kiếm.
3. Đọc nội dung file.
4. Tìm các dòng chứa từ khóa.
5. Hỗ trợ tìm kiếm phân biệt hoặc không phân biệt chữ hoa, chữ thường.
6. Sử dụng Environment Variables để cấu hình.
7. Xuất thông báo lỗi qua `stderr`.

Chương này kết hợp những kiến thức đã học:

- Module và tổ chức code.
- Vector và String.
- Xử lý lỗi với `Result`.
- Traits và Lifetimes.
- Unit Tests và Integration Tests.
- Closures, Iterators và Trait Objects.

Mục tiêu cuối cùng là hiểu cách xây dựng một ứng dụng CLI có cấu trúc rõ ràng, dễ kiểm thử và dễ mở rộng.

## **12.01 – Nhận tham số từ command line (Accepting Command Line Arguments)**

[Nguyên tác: Accepting Command Line Arguments](https://doc.rust-lang.org/stable/book/ch12-01-accepting-command-line-arguments.html?utm_source=chatgpt.com)

### **1. Tạo project**

```bash
cargo new minigrep
cd minigrep
```

Chương trình sẽ nhận hai tham số:

- `query`: Từ khóa cần tìm.
- `file_path`: Đường dẫn file cần tìm kiếm.

Cách chạy:

```bash
cargo run -- searchstring example.txt
```

Dấu `--` phân tách tham số của Cargo và tham số truyền cho chương trình.

### **2. Đọc tham số với&#x20;**`std::env::args`

Rust cung cấp hàm `std::env::args()` để lấy các tham số command line.

```rust
use std::env;

fn main() {
    let args: Vec<String> = env::args().collect();

    dbg!(args);
}
```

Giải thích:

- `env::args()`: Trả về một Iterator chứa các tham số command line.
- `collect()`: Chuyển Iterator thành Collection.
- `Vec<String>`: Lưu toàn bộ tham số dưới dạng vector chuỗi.
- `dbg!()`: In giá trị ra để debug.

Ví dụ:

```bash
cargo run -- hello example.txt
```

Vector nhận được có dạng:

```rust
vec![
    "target/debug/minigrep",
    "hello",
    "example.txt"
]
```

**Lưu ý:** Phần tử đầu tiên luôn là tên hoặc đường dẫn chương trình.

Do đó:

- `args[0]`: Tên chương trình.
- `args[1]`: Từ khóa tìm kiếm.
- `args[2]`: Đường dẫn file.

### **3. Trích xuất tham số**

```rust
use std::env;

fn main() {
    let args: Vec<String> = env::args().collect();

    let query = &args[1];
    let file_path = &args[2];

    println!("Searching for {query}");
    println!("In file {file_path}");
}
```

Ví dụ chạy:

```bash
cargo run -- hello example.txt
```

Kết quả:

```plaintext
Searching for hello
In file example.txt
```

### **4.&#x20;**`args()`**&#x20;và&#x20;**`args_os()`

| Hàm              | Giá trị trả về | Đặc điểm                                    |
| ---------------- | -------------- | ------------------------------------------- |
| `env::args()`    | `String`       | Panic nếu tham số chứa Unicode không hợp lệ |
| `env::args_os()` | `OsString`     | Hỗ trợ tham số không phải Unicode hợp lệ    |

Thông thường, sử dụng `args()` là đủ. Nếu cần hỗ trợ đường dẫn hoặc tham số hệ thống có dữ liệu không phải Unicode, sử dụng `args_os()`.

## **12.02 – Đọc file (Reading a File)**

[Nguyên tác: Reading a File](https://doc.rust-lang.org/stable/book/ch12-02-reading-a-file.html?utm_source=chatgpt.com)

### **1. Đọc nội dung file với&#x20;**`fs::read_to_string`

Rust cung cấp module `std::fs` để thao tác với file.

Hàm `fs::read_to_string()` dùng để đọc toàn bộ nội dung file thành `String`.

```rust
use std::env;
use std::fs;

fn main() {
    let args: Vec<String> = env::args().collect();

    let query = &args[1];
    let file_path = &args[2];

    println!("Searching for {query}");
    println!("In file {file_path}");

    let contents = fs::read_to_string(file_path)
        .expect("Should have been able to read the file");

    println!("With text:\n{contents}");
}
```

Giải thích:

```rust
fs::read_to_string(file_path)
```

- Mở file theo đường dẫn.
- Đọc toàn bộ nội dung.
- Trả về `Result<String, std::io::Error>`.

Sử dụng:

```rust
.expect("Should have been able to read the file");
```

Nếu đọc thành công, nhận được nội dung `String`.

Nếu xảy ra lỗi, chương trình panic và hiển thị thông báo.

### **2. Chạy thử**

Tạo file `example.txt`:

```plaintext
Rust is fast.
Rust is safe.
Python is easy.
```

Chạy:

```bash
cargo run -- Rust example.txt
```

Kết quả:

```plaintext
Searching for Rust
In file example.txt
With text:
Rust is fast.
Rust is safe.
Python is easy.
```

### **3. Vấn đề của cách triển khai ban đầu**

Hiện tại, `main()` đang thực hiện nhiều nhiệm vụ:

- Nhận tham số.
- Xử lý tham số.
- Đọc file.
- Xử lý lỗi.
- In kết quả.

Điều này khiến `main()` khó bảo trì và khó kiểm thử khi chương trình mở rộng.

Ngoài ra, việc dùng `expect()` với thông báo chung chung không giúp người dùng biết nguyên nhân thực tế khi đọc file thất bại.

Vì vậy, cần refactor để tách trách nhiệm và cải thiện xử lý lỗi.

## **12.03 – Cải thiện xử lý lỗi và tổ chức code (Refactoring to Improve Modularity and Error Handling)**

[Nguyên tác: Refactoring to Improve Modularity and Error Handling](https://doc.rust-lang.org/stable/book/ch12-03-improving-error-handling-and-modularity.html?utm_source=chatgpt.com)

Đây là phần quan trọng nhất về thiết kế chương trình trong chương 12.

### **1. Những vấn đề cần giải quyết**

Code ban đầu có bốn vấn đề:

1. `main()` thực hiện quá nhiều nhiệm vụ.
2. Các biến cấu hình như `query`, `file_path` chưa được tổ chức rõ ràng.
3. Dùng `expect()` khiến thông báo lỗi không đủ thông tin.
4. Thiếu tham số khiến chương trình panic với lỗi `index out of bounds`.

Giải pháp là tách trách nhiệm thành các thành phần riêng biệt.

### **2. Tách cấu hình thành struct&#x20;**`Config`

Thay vì truyền riêng từng biến, gom các thông tin cấu hình vào một struct.

```rust
struct Config {
    query: String,
    file_path: String,
}
```

Tạo hàm khởi tạo:

```rust
impl Config {
    fn new(args: &[String]) -> Config {
        let query = args[1].clone();
        let file_path = args[2].clone();

        Config {
            query,
            file_path,
        }
    }
}
```

Sử dụng:

```rust
let config = Config::new(&args);
```

**Tại sao dùng&#x20;**`clone()`**?**

`args` sở hữu các giá trị `String`. Hàm `Config::new` chỉ mượn slice `&[String]`.

Chúng ta cần tạo các `String` mới để `Config` sở hữu dữ liệu riêng.

`clone()` sao chép dữ liệu, giúp đơn giản hóa việc quản lý Ownership và Lifetimes.

Trong ví dụ này, chi phí sao chép nhỏ nên có thể chấp nhận được.

### **3. Xử lý lỗi bằng&#x20;**`Result`**&#x20;thay vì&#x20;**`panic!`

Nếu người dùng không truyền đủ tham số, không nên để chương trình panic.

Thay vào đó, sử dụng `Result` để trả lỗi có kiểm soát.

```rust
impl Config {
    fn build(args: &[String]) -> Result<Config, &'static str> {
        if args.len() < 3 {
            return Err("not enough arguments");
        }

        let query = args[1].clone();
        let file_path = args[2].clone();

        Ok(Config {
            query,
            file_path,
        })
    }
}
```

Giải thích:

- `Result<Config, &'static str>`: Thành công trả về `Config`, thất bại trả về chuỗi lỗi.
- `Ok(Config { ... })`: Trả về cấu hình hợp lệ.
- `Err("not enough arguments")`: Trả về lỗi khi thiếu tham số.

**Xử lý kết quả trong&#x20;**`main()`**:**

```rust
let config = Config::build(&args).unwrap_or_else(|err| {
    println!("Problem parsing arguments: {err}");
    process::exit(1);
});
```

- `unwrap_or_else()`: Lấy giá trị bên trong `Ok`, hoặc thực thi closure khi gặp `Err`.
- `process::exit(1)`: Kết thúc chương trình với mã lỗi `1`.

Khác với `panic!`, cách này cho phép hiển thị thông báo thân thiện hơn, không kèm thông tin panic và backtrace không cần thiết.

### **4. Tách logic xử lý vào hàm&#x20;**`run()`

`main()` chỉ nên chịu trách nhiệm:

- Nhận tham số.
- Khởi tạo cấu hình.
- Gọi `run()`.
- Xử lý lỗi.

Logic chính được chuyển sang `run()`.

```rust
use std::error::Error;
use std::fs;

fn run(config: Config) -> Result<(), Box<dyn Error>> {
    let contents = fs::read_to_string(config.file_path)?;

    println!("With text:\n{contents}");

    Ok(())
}
```

Giải thích:

`Result<(), Box<dyn Error>>`

- `Ok(())`: Thực thi thành công, không cần trả về dữ liệu.
- `Box<dyn Error>`: Cho phép trả về nhiều loại lỗi khác nhau thông qua trait `Error`.

**Toán tử&#x20;**`?`

```rust
let contents = fs::read_to_string(config.file_path)?;
```

Nếu đọc file thành công, lấy giá trị bên trong `Ok`.

Nếu xảy ra lỗi, trả lỗi về cho hàm gọi `run()` xử lý.

Thay vì panic như `expect()`, lỗi được truyền lên một cách có kiểm soát.

**Xử lý lỗi trong&#x20;**`main()`**:**

```rust
if let Err(e) = run(config) {
    println!("Application error: {e}");
    process::exit(1);
}
```

### **5. Tổ chức project thành&#x20;**`main.rs`**&#x20;và&#x20;**`lib.rs`

Đây là nguyên tắc quan trọng khi xây dựng Binary Project trong Rust.

```plaintext
minigrep/
├── Cargo.toml
├── src/
│   ├── main.rs
│   └── lib.rs
└── tests/
```

| File      | Trách nhiệm                         |
| --------- | ----------------------------------- |
| `main.rs` | Khởi chạy chương trình và xử lý lỗi |
| `lib.rs`  | Chứa logic nghiệp vụ chính          |
| `tests/`  | Chứa Integration Tests              |

Quy tắc tổ chức:

- Khi logic trong `main()` lớn dần, chuyển logic nghiệp vụ sang `lib.rs`.
- `main.rs` chỉ giữ phần khởi chạy và điều phối.
- Nếu xử lý tham số trở nên phức tạp, tiếp tục tách thành hàm hoặc kiểu dữ liệu riêng.

Lợi ích:

- Code dễ đọc và bảo trì.
- Logic có thể kiểm thử độc lập.
- Có thể tái sử dụng thư viện trong các chương trình khác.
- Không cần kiểm thử trực tiếp hàm `main()`.

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language+5

## **12.04 – Phát triển chức năng bằng TDD (Adding Functionality with Test-Driven Development)**

[Nguyên tác: Adding Functionality with Test-Driven Development](https://doc.rust-lang.org/stable/book/ch12-04-testing-the-librarys-functionality.html?utm_source=chatgpt.com)

Sau khi chuyển logic sang `lib.rs`, chúng ta có thể kiểm thử trực tiếp các hàm mà không cần chạy chương trình từ command line.

### **1. Quy trình TDD**

TDD (Test-Driven Development) là phương pháp phát triển phần mềm dựa trên kiểm thử.

Quy trình gồm bốn bước:

1. Viết test trước và chạy để xác nhận test thất bại.
2. Viết lượng code tối thiểu để test thành công.
3. Refactor code và đảm bảo test vẫn thành công.
4. Lặp lại quy trình.

**Vòng lặp TDD**

**1. Viết test thất bại**

**2. Viết code để test thành công**

**3. Refactor code**

**4. Chạy lại test và lặp lại**

### **2. Viết test cho hàm&#x20;**`search()`

Yêu cầu: Tìm những dòng chứa từ khóa và trả về danh sách các dòng phù hợp.

Test trong `src/lib.rs`:

```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn one_result() {
        let query = "duct";

        let contents = "\
Rust:
safe, fast, productive.
Pick three.";

        assert_eq!(
            vec!["safe, fast, productive."],
            search(query, contents)
        );
    }
}
```

Ban đầu, khai báo hàm chưa triển khai:

```rust
pub fn search<'a>(
    query: &str,
    contents: &'a str,
) -> Vec<&'a str> {
    unimplemented!();
}
```

Test sẽ thất bại vì `unimplemented!()` gây panic.

Sau đó, thay bằng:

```rust
pub fn search<'a>(
    query: &str,
    contents: &'a str,
) -> Vec<&'a str> {
    vec![]
}
```

Lúc này code biên dịch được nhưng test vẫn thất bại vì kết quả trả về chưa đúng.

Đây chính là bước xác nhận test thực sự phát hiện hành vi chưa được triển khai.

### **3. Hiểu Lifetime trong hàm&#x20;**`search()`

Đây là điểm Rust quan trọng trong ví dụ.

```rust
pub fn search<'a>(
    query: &str,
    contents: &'a str,
) -> Vec<&'a str>
```

Ý nghĩa:

- `query`: Từ khóa cần tìm.
- `contents`: Nội dung cần tìm kiếm.
- `Vec<&'a str>`: Danh sách các string slice được lấy từ `contents`.

Lifetime `'a` cho biết các tham chiếu được trả về phải hợp lệ ít nhất trong khoảng thời gian tham chiếu đến `contents` còn hợp lệ.

Tại sao không gắn lifetime vào `query`?

Vì kết quả trả về là các dòng được trích từ `contents`, không phải từ `query`.

Nếu không khai báo lifetime, Rust không biết các tham chiếu trả về phụ thuộc vào tham số nào.

### **4. Triển khai hàm&#x20;**`search()`

```rust
pub fn search<'a>(
    query: &str,
    contents: &'a str,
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

Giải thích:

| Code                   | Chức năng                      |
| ---------------------- | ------------------------------ |
| `Vec::new()`           | Tạo vector rỗng                |
| `contents.lines()`     | Duyệt từng dòng trong nội dung |
| `line.contains(query)` | Kiểm tra dòng có chứa từ khóa  |
| `results.push(line)`   | Thêm dòng phù hợp vào vector   |
| `results`              | Trả về danh sách kết quả       |

Ở đây, `lines()` trả về một Iterator giúp duyệt từng dòng.

`contains()` kiểm tra một chuỗi có xuất hiện trong chuỗi khác hay không.

### **5. Kiểm thử tìm kiếm phân biệt chữ hoa, chữ thường**

Hàm `search()` mặc định phân biệt chữ hoa và chữ thường (Case-sensitive).

Ví dụ:

```rust
let query = "duct";

let contents = "\
Rust:
safe, fast, productive.
Pick three.
Duct tape.";
```

Kết quả:

```rust
vec!["safe, fast, productive."]
```

Dòng `Duct tape.` không được trả về vì `D` viết hoa.

Sau đó, có thể bổ sung hàm tìm kiếm không phân biệt chữ hoa, chữ thường ở phần tiếp theo.

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language+2

## **12.05 – Làm việc với Environment Variables (Working with Environment Variables)**

[Nguyên tác: Working with Environment Variables](https://doc.rust-lang.org/stable/book/ch12-05-working-with-environment-variables.html?utm_source=chatgpt.com)

### **1. Mục đích**

Bổ sung chức năng tìm kiếm không phân biệt chữ hoa, chữ thường (Case-insensitive).

Thay vì yêu cầu người dùng truyền thêm tham số mỗi lần chạy, chúng ta sử dụng Environment Variable:

```plaintext
IGNORE_CASE
```

- Không thiết lập `IGNORE_CASE`: Tìm kiếm phân biệt chữ hoa, chữ thường.
- Có thiết lập `IGNORE_CASE`: Tìm kiếm không phân biệt chữ hoa, chữ thường.

### **2. Viết test cho tìm kiếm không phân biệt chữ hoa, chữ thường**

```rust
#[test]
fn case_insensitive() {
    let query = "rUsT";

    let contents = "\
Rust:
safe, fast, productive.
Pick three.
Trust me.";

    assert_eq!(
        vec!["Rust:", "Trust me."],
        search_case_insensitive(query, contents)
    );
}
```

Với từ khóa `rUsT`, kết quả phải tìm được cả:

- `Rust:`
- `Trust me.`

### **3. Triển khai&#x20;**`search_case_insensitive()`

```rust
pub fn search_case_insensitive<'a>(
    query: &str,
    contents: &'a str,
) -> Vec<&'a str> {
    let query = query.to_lowercase();

    let mut results = Vec::new();

    for line in contents.lines() {
        if line.to_lowercase().contains(&query) {
            results.push(line);
        }
    }

    results
}
```

Giải thích:

- `to_lowercase()`: Chuyển chuỗi thành chữ thường.
- `line.to_lowercase()`: Chuyển từng dòng thành chữ thường trước khi tìm kiếm.
- `contains(&query)`: Kiểm tra từ khóa có xuất hiện hay không.

Như vậy, dù chữ hoa hay chữ thường, kết quả tìm kiếm vẫn giống nhau.

**Lưu ý:** `to_lowercase()` tạo ra một `String` mới. Cách triển khai này xử lý Unicode cơ bản nhưng không đảm bảo chính xác tuyệt đối cho mọi trường hợp Unicode phức tạp.

### **4. Sử dụng Environment Variable trong&#x20;**`Config`

Thêm trường `ignore_case`:

```rust
pub struct Config {
    pub query: String,
    pub file_path: String,
    pub ignore_case: bool,
}
```

Trong `Config::build()`:

```rust
let ignore_case = env::var("IGNORE_CASE").is_ok();

Ok(Config {
    query,
    file_path,
    ignore_case,
})
```

Giải thích:

```rust
env::var("IGNORE_CASE")
```

Đọc giá trị Environment Variable và trả về:

```rust
Result<String, VarError>
```

- `Ok(value)`: Biến môi trường tồn tại.
- `Err(...)`: Biến môi trường không tồn tại hoặc không đọc được.

```rust
.is_ok()
```

Kiểm tra kết quả có phải `Ok` hay không.

Trong ví dụ này, chúng ta chỉ quan tâm biến môi trường có tồn tại hay không, không quan tâm giá trị cụ thể.

### **5. Chọn hàm tìm kiếm trong&#x20;**`run()`

```rust
let results = if config.ignore_case {
    search_case_insensitive(&config.query, &contents)
} else {
    search(&config.query, &contents)
};

for line in results {
    println!("{line}");
}
```

Nếu `ignore_case == true`, sử dụng tìm kiếm không phân biệt chữ hoa, chữ thường.

Ngược lại, sử dụng tìm kiếm thông thường.

### **6. Chạy chương trình**

**Không thiết lập Environment Variable:**

```bash
cargo run -- to poem.txt
```

Kết quả chỉ tìm những dòng chứa `to` viết thường.

**Thiết lập Environment Variable:**

macOS / Linux:

```bash
IGNORE_CASE=1 cargo run -- to poem.txt
```

Windows PowerShell:

```powershell
$Env:IGNORE_CASE=1
cargo run -- to poem.txt
```

Xóa biến môi trường trên PowerShell:

```powershell
Remove-Item Env:IGNORE_CASE
```

Khi bật `IGNORE_CASE`, kết quả sẽ bao gồm cả những dòng chứa `To` viết hoa.

**Kiến thức cần nhớ:**

| Thành phần       | Chức năng                             |
| ---------------- | ------------------------------------- |
| `env::var()`     | Đọc Environment Variable              |
| `Result`         | Biểu diễn kết quả đọc biến môi trường |
| `is_ok()`        | Kiểm tra biến môi trường có tồn tại   |
| `to_lowercase()` | Chuyển chuỗi thành chữ thường         |
| `ignore_case`    | Cấu hình chế độ tìm kiếm              |

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language+3

## **12.06 – Ghi lỗi vào stderr thay vì stdout (Redirecting Errors to Standard Error)**

[Nguyên tác: Redirecting Errors to Standard Error](https://doc.rust-lang.org/stable/book/ch12-06-writing-to-stderr-instead-of-stdout.html?utm_source=chatgpt.com)

### **1. Phân biệt&#x20;**`stdout`**&#x20;và&#x20;**`stderr`

Terminal có hai luồng output chính:

| Luồng    | Chức năng                 |
| -------- | ------------------------- |
| `stdout` | Xuất kết quả thông thường |
| `stderr` | Xuất thông báo lỗi        |

Rust cung cấp:

| Macro         | Luồng output |
| ------------- | ------------ |
| `println!()`  | stdout       |
| `eprintln!()` | stderr       |

Tại sao cần phân biệt?

Khi chạy chương trình, người dùng có thể chuyển hướng kết quả thành công vào file nhưng vẫn muốn nhìn thấy lỗi trên terminal.

### **2. Ví dụ về vấn đề**

Chạy:

```bash
cargo run > output.txt
```

Dấu `>` chuyển hướng `stdout` vào file `output.txt`.

Nếu chương trình đang sử dụng `println!()` để in thông báo lỗi, lỗi cũng bị ghi vào file thay vì hiển thị trên terminal.

Đây là hành vi không mong muốn.

### **3. Sử dụng&#x20;**`eprintln!()`**&#x20;để ghi lỗi**

Thay vì:

```rust
println!("Problem parsing arguments: {err}");
```

Sử dụng:

```rust
eprintln!("Problem parsing arguments: {err}");
```

Tương tự, thay:

```rust
println!("Application error: {e}");
```

Bằng:

```rust
eprintln!("Application error: {e}");
```

Ví dụ `main()`:

```rust
fn main() {
    let args: Vec<String> = env::args().collect();

    let config = Config::build(&args).unwrap_or_else(|err| {
        eprintln!("Problem parsing arguments: {err}");
        process::exit(1);
    });

    if let Err(e) = run(config) {
        eprintln!("Application error: {e}");
        process::exit(1);
    }
}
```

### **4. Kiểm tra kết quả**

Chạy chương trình với tham số không hợp lệ:

```bash
cargo run > output.txt
```

Kết quả:

- Thông báo lỗi vẫn hiển thị trên terminal vì được ghi vào `stderr`.
- File `output.txt` không chứa thông báo lỗi vì chỉ nhận `stdout`.

Chạy với tham số hợp lệ:

```bash
cargo run -- to poem.txt > output.txt
```

Lúc này, kết quả tìm kiếm được ghi vào `output.txt`.

**Nguyên tắc cần nhớ:**

- Kết quả xử lý thành công → `stdout`.
- Thông báo lỗi → `stderr`.

Đây là convention quan trọng khi xây dựng CLI vì người dùng có thể chuyển hướng kết quả mà không làm mất thông báo lỗi.

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language+1

# **Tổng kết chương 12**

## **1. Kiến thức quan trọng**

| Nội dung             | Cần nhớ                                                       |
| -------------------- | ------------------------------------------------------------- |
| CLI Arguments        | `std::env::args()`                                            |
| Collection           | `collect()` chuyển Iterator thành Collection                  |
| File I/O             | `fs::read_to_string()`                                        |
| Configuration        | Gom cấu hình vào `Config`                                     |
| Error Handling       | Sử dụng `Result` thay cho `panic!` khi xử lý lỗi thông thường |
| `unwrap_or_else()`   | Xử lý trường hợp `Err` tùy chỉnh                              |
| `?`                  | Trả lỗi về hàm gọi                                            |
| `Box<dyn Error>`     | Cho phép trả về nhiều loại lỗi                                |
| Modularity           | Tách `main.rs` và `lib.rs`                                    |
| TDD                  | Viết test trước, triển khai code sau                          |
| Lifetime             | Xác định nguồn dữ liệu của tham chiếu trả về                  |
| Iterator             | `contents.lines()` để duyệt từng dòng                         |
| String               | `contains()`, `to_lowercase()`                                |
| Environment Variable | `env::var()`                                                  |
| Standard Output      | `println!()`                                                  |
| Standard Error       | `eprintln!()`                                                 |

## **2. Cấu trúc project cuối cùng**

```plaintext
minigrep/
├── Cargo.toml
├── poem.txt
├── src/
│   ├── main.rs
│   └── lib.rs
└── tests/
```

Vai trò:

- `main.rs`: Nhận tham số, tạo Config, gọi `run()` và xử lý lỗi.
- `lib.rs`: Chứa các hàm `search()` và `search_case_insensitive()` cùng Unit Tests.
- `tests/`: Chứa Integration Tests nếu cần.

## **3. Luồng hoạt động của chương trình**

**Command Line Arguments**

Nhận query và file_path

**Config::build()**

Kiểm tra tham số và Environment Variable

**run(config)**

Đọc file bằng fs::read_to_string()

**search()**

Case-sensitive

**search_case_insensitive()**

Case-insensitive

**Output**

Kết quả → stdout | Lỗi → stderr

## **4. Những điểm nên hiểu sâu khi học Rust**

Đặc biệt chú ý 6 kiến thức sau vì chúng xuất hiện thường xuyên khi phát triển ứng dụng thực tế:

1. **Ownership và&#x20;**`clone()`**:** Tại sao `Config` cần sở hữu dữ liệu thay vì chỉ mượn từ `args`.
2. **Lifetime&#x20;**`'a`**:** Tại sao `search()` trả về `Vec<&'a str>` và tham chiếu phụ thuộc vào `contents`.
3. **Error Handling:** Khi nào dùng `panic!`, `Result`, `?` và `Box<dyn Error>`.
4. **Module Organization:** Tại sao nên tách logic nghiệp vụ khỏi `main.rs`.
5. **Iterator:** Cách `lines()` và `for` phối hợp để xử lý từng dòng.
6. **Environment Variables:** Cách cấu hình hành vi chương trình mà không cần thay đổi tham số command line.

**Kết luận:** Chương 12 không chỉ dạy cách đọc file và nhận tham số. Kiến thức quan trọng nhất là cách tổ chức một ứng dụng CLI thực tế: tách cấu hình, tách logic, xử lý lỗi có kiểm soát, kiểm thử bằng TDD và quản lý đầu vào/đầu ra đúng chuẩn.