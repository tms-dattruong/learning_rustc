# **Rust – Chương 11: Kiểm thử tự động (Writing Automated Tests)**

**Bản rút gọn:** Giữ lại khoảng 80–90% kiến thức quan trọng, lược bỏ các đoạn giải thích lặp lại và ví dụ phụ. Vẫn giữ các khái niệm, cú pháp, code mẫu và những điểm cần hiểu khi sử dụng Rust thực tế.

# **11.00 – Giới thiệu về kiểm thử tự động**

[Nguyên tác](https://doc.rust-lang.org/stable/book/ch11-00-testing.html?utm_source=chatgpt.com)

Kiểm thử (Testing) giúp xác nhận chương trình hoạt động đúng như mong đợi.

Rust có hệ thống kiểu (Type System) và cơ chế Ownership giúp ngăn chặn nhiều lỗi, nhưng không thể đảm bảo logic chương trình luôn chính xác.

Ví dụ, hàm `add_two()` có thể biên dịch thành công nhưng lại trả về `a + 10` thay vì `a + 2`. Đây là lỗi logic mà trình biên dịch không thể phát hiện.

Vì vậy, chúng ta cần viết test để xác nhận hành vi thực tế.

**Mục tiêu của kiểm thử:**

- Xác nhận kết quả của hàm đúng như mong đợi.
- Phát hiện lỗi khi thay đổi code.
- Đảm bảo các chức năng không bị ảnh hưởng ngoài ý muốn.
- Kiểm tra cả trường hợp thành công và thất bại.

# **11.01 – Cách viết các bài kiểm thử (How to Write Tests)**

[Nguyên tác](https://doc.rust-lang.org/stable/book/ch11-01-writing-tests.html?utm_source=chatgpt.com)

## **1. Cấu trúc của một bài kiểm thử**

Một test thường gồm ba bước:

1. **Setup:** Chuẩn bị dữ liệu.
2. **Execute:** Thực thi chức năng cần kiểm thử.
3. **Assert:** So sánh kết quả thực tế với kết quả mong đợi.

Rust cung cấp các thành phần chính:

| Thành phần        | Chức năng                                   |
| ----------------- | ------------------------------------------- |
| `#[test]`         | Đánh dấu một hàm là test                    |
| `assert!`         | Kiểm tra điều kiện đúng                     |
| `assert_eq!`      | Kiểm tra hai giá trị bằng nhau              |
| `assert_ne!`      | Kiểm tra hai giá trị khác nhau              |
| `#[should_panic]` | Kiểm tra trường hợp phải panic              |
| `#[cfg(test)]`    | Chỉ biên dịch module test khi chạy kiểm thử |

## **2. Tạo test function**

Khi tạo Library Crate bằng Cargo:

```bash
cargo new adder --lib
```

Cargo tạo sẵn cấu trúc test trong `src/lib.rs`.

```rust
pub fn add(left: u64, right: u64) -> u64 {
    left + right
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        let result = add(2, 2);
        assert_eq!(result, 4);
    }
}
```

Giải thích:

- `#[cfg(test)]`: Chỉ biên dịch module khi chạy test.
- `mod tests`: Module chứa các bài kiểm thử.
- `use super::*`: Import các thành phần từ module cha.
- `#[test]`: Đánh dấu hàm là một test.
- `assert_eq!(result, 4)`: Xác nhận kết quả bằng `4`.

Chạy test:

```bash
cargo test
```

Kết quả:

```plaintext
running 1 test
test tests::it_works ... ok

test result: ok. 1 passed; 0 failed
```

## **3. Kiểm tra điều kiện với&#x20;**`assert!`

`assert!` xác nhận một biểu thức trả về `true`.

Nếu kết quả là `false`, test sẽ panic và thất bại.

Ví dụ:

```rust
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width
            && self.height > other.height
    }
}
```

Test:

```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn larger_can_hold_smaller() {
        let larger = Rectangle {
            width: 8,
            height: 7,
        };

        let smaller = Rectangle {
            width: 5,
            height: 1,
        };

        assert!(larger.can_hold(&smaller));
        assert!(!smaller.can_hold(&larger));
    }
}
```

Lưu ý:

- `assert!(condition)`: Thành công khi condition là `true`.
- `assert!(!condition)`: Thành công khi condition là `false`.

## **4. So sánh bằng&#x20;**`assert_eq!`**&#x20;và&#x20;**`assert_ne!`

Hai macro này dùng để so sánh giá trị.

```rust
assert_eq!(result, 4);
assert_ne!(result, 5);
```

| Macro              | Ý nghĩa           |
| ------------------ | ----------------- |
| `assert_eq!(a, b)` | Xác nhận `a == b` |
| `assert_ne!(a, b)` | Xác nhận `a != b` |

Ưu điểm: Khi test thất bại, Rust hiển thị giá trị thực tế và giá trị mong đợi, giúp debug dễ dàng hơn.

Các kiểu dữ liệu được sử dụng phải hỗ trợ `PartialEq` và `Debug`.

## **5. Thêm thông báo lỗi tùy chỉnh**

Các macro `assert!`, `assert_eq!`, `assert_ne!` hỗ trợ thêm thông báo lỗi.

```rust
pub fn greeting(name: &str) -> String {
    format!("Hello, {name}!")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn greeting_contains_name() {
        let result = greeting("Carol");

        assert!(
            result.contains("Carol"),
            "Greeting did not contain name: {result}"
        );
    }
}
```

Nếu điều kiện sai, thông báo tùy chỉnh sẽ được hiển thị.

Điều này giúp xác định nguyên nhân lỗi dễ dàng hơn.

## **6. Kiểm thử trường hợp&#x20;**`panic`**&#x20;với&#x20;**`#[should_panic]`

Sử dụng khi muốn xác nhận một hàm phải panic với dữ liệu không hợp lệ.

Ví dụ:

```rust
pub struct Guess {
    value: i32,
}

impl Guess {
    pub fn new(value: i32) -> Guess {
        if value < 1 || value > 100 {
            panic!("Guess value must be between 1 and 100");
        }

        Guess { value }
    }
}
```

Test:

```rust
#[test]
#[should_panic]
fn greater_than_100() {
    Guess::new(200);
}
```

Test thành công nếu hàm `Guess::new(200)` xảy ra panic.

**Kiểm tra nội dung panic:**

```rust
#[test]
#[should_panic(expected = "between 1 and 100")]
fn greater_than_100() {
    Guess::new(200);
}
```

`expected` giúp xác nhận thông báo panic chứa nội dung mong đợi, tránh trường hợp chương trình panic vì một nguyên nhân khác.

## **7. Sử dụng&#x20;**`Result<T, E>`**&#x20;trong test**

Ngoài cách sử dụng panic, test có thể trả về `Result`.

```rust
#[test]
fn it_works() -> Result<(), String> {
    let result = 2 + 2;

    if result == 4 {
        Ok(())
    } else {
        Err(String::from("Result is incorrect"))
    }
}
```

Ý nghĩa:

- `Ok(())`: Test thành công.
- `Err(...)`: Test thất bại.

Ưu điểm: Có thể sử dụng toán tử `?` để xử lý lỗi trong test.

Lưu ý: Không sử dụng `#[should_panic]` với test trả về `Result`.

# **11.02 – Điều khiển cách chạy kiểm thử (Controlling How Tests Are Run)**

[Nguyên tác](https://doc.rust-lang.org/stable/book/ch11-02-running-tests.html?utm_source=chatgpt.com)

## **1. Cách hoạt động của&#x20;**`cargo test`

Lệnh:

```bash
cargo test
```

Thực hiện:

1. Biên dịch code ở chế độ test.
2. Tạo test binary.
3. Chạy các bài kiểm thử.
4. Hiển thị kết quả.

Mặc định:

- Các test được chạy song song.
- Output từ `println!` của test thành công không hiển thị trực tiếp.

Phân biệt tham số Cargo và test runner:

```bash
cargo test [OPTIONS] -- [TEST OPTIONS]
```

Ví dụ:

```bash
cargo test --help
```

Hiển thị các tùy chọn của Cargo.

```bash
cargo test -- --help
```

Hiển thị các tùy chọn của test runner.

## **2. Chạy test song song hoặc tuần tự**

Mặc định, Rust chạy nhiều test đồng thời để tiết kiệm thời gian.

Tuy nhiên, nếu các test sử dụng chung tài nguyên như file, database hoặc trạng thái toàn cục, chúng có thể gây xung đột.

Để chạy tuần tự:

```bash
cargo test -- --test-threads=1
```

`--test-threads=1` giới hạn số thread chạy test là một.

Lưu ý: Chạy tuần tự giúp tránh một số xung đột nhưng không thay thế việc thiết kế test độc lập với nhau.

## **3. Hiển thị output của test**

Ví dụ:

```rust
#[test]
fn test_print() {
    println!("Testing Rust");
    assert_eq!(2 + 2, 4);
}
```

Mặc định, nếu test thành công, nội dung `println!` sẽ bị ẩn.

Muốn hiển thị output:

```bash
cargo test -- --show-output
```

Tham số này hiển thị output của cả những test thành công.

## **4. Chạy test theo tên**

Khi project có nhiều test, có thể chạy riêng test cần thiết.

**Chạy một test cụ thể:**

```bash
cargo test one_hundred
```

**Chạy các test có tên chứa&#x20;**`add`**:**

```bash
cargo test add
```

Cargo sẽ lọc theo tên test và chỉ chạy những test phù hợp.

## **5. Bỏ qua test với&#x20;**`#[ignore]`

Một số test có thể tốn nhiều thời gian, ví dụ test tải dữ liệu lớn hoặc kiểm tra hiệu năng.

Có thể đánh dấu bằng `#[ignore]`:

```rust
#[test]
fn normal_test() {
    assert_eq!(2 + 2, 4);
}

#[test]
#[ignore]
fn expensive_test() {
    // Test tốn nhiều thời gian
}
```

Các lệnh:

| Lệnh                              | Chức năng                                          |
| --------------------------------- | -------------------------------------------------- |
| `cargo test`                      | Chạy test thông thường, bỏ qua test có `#[ignore]` |
| `cargo test -- --ignored`         | Chỉ chạy test bị ignore                            |
| `cargo test -- --include-ignored` | Chạy tất cả test, bao gồm test bị ignore           |

# **11.03 – Tổ chức kiểm thử (Test Organization)**

[Nguyên tác](https://doc.rust-lang.org/stable/book/ch11-03-test-organization.html?utm_source=chatgpt.com)

Rust chia kiểm thử thành hai loại chính:

1. Unit Tests.
2. Integration Tests.

## **1. So sánh Unit Tests và Integration Tests**

| Tiêu chí         | Unit Tests                | Integration Tests                       |
| ---------------- | ------------------------- | --------------------------------------- |
| Mục đích         | Kiểm tra từng đơn vị code | Kiểm tra sự kết hợp giữa các thành phần |
| Vị trí           | Trong `src`               | Trong `tests`                           |
| Phạm vi          | Một module                | Toàn bộ thư viện thông qua Public API   |
| Private function | Có thể kiểm thử           | Không thể truy cập trực tiếp            |

## **2. Unit Tests**

Unit Tests dùng để kiểm tra từng đơn vị code độc lập.

Theo convention của Rust, đặt test trong module `tests` ngay trong file chứa code cần kiểm thử.

Ví dụ `src/lib.rs`:

```rust
pub fn add_two(a: u64) -> u64 {
    internal_adder(a, 2)
}

fn internal_adder(left: u64, right: u64) -> u64 {
    left + right
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn internal() {
        let result = internal_adder(2, 2);
        assert_eq!(result, 4);
    }
}
```

Điểm quan trọng:

- `#[cfg(test)]`: Chỉ biên dịch module test khi chạy test.
- `use super::*`: Import thành phần từ module cha.
- Unit Tests có thể truy cập cả private function.

### **Tại sao Unit Tests có thể kiểm thử private function?**

Trong Rust, module con có thể truy cập các thành phần private của module cha.

Vì `tests` là module con nên có thể kiểm thử trực tiếp `internal_adder`, dù hàm này không có `pub`.

Ngoài ra, khi chạy:

```bash
cargo build
```

Code test sẽ không được đưa vào bản build thông thường.

## **3. Integration Tests**

Integration Tests nằm bên ngoài thư viện và kiểm tra thư viện thông qua Public API.

Tạo thư mục `tests` ở cấp cao nhất của project:

```plaintext
adder/
├── Cargo.toml
├── src/
│   └── lib.rs
└── tests/
    └── integration_test.rs
```

Nội dung `tests/integration_test.rs`:

```rust
use adder::add_two;

#[test]
fn it_adds_two() {
    let result = add_two(2);
    assert_eq!(result, 4);
}
```

Giải thích:

- `use adder::add_two`: Import hàm public từ thư viện.
- `#[test]`: Đánh dấu test function.
- `assert_eq!`: Xác nhận kết quả.

Khác với Unit Tests, Integration Tests sử dụng thư viện như một ứng dụng bên ngoài.

Vì vậy, chúng chỉ có thể truy cập các thành phần public.

**Lưu ý:**

- Mỗi file trực tiếp trong `tests/` được biên dịch thành một crate Integration Test riêng.
- Không cần `#[cfg(test)]` trong các file này.
- Cargo tự động phát hiện và chạy các file test.

## **4. Chạy Integration Tests**

Chạy tất cả test:

```bash
cargo test
```

Chạy riêng một file Integration Test:

```bash
cargo test --test integration_test
```

Trong đó `integration_test` là tên file không bao gồm phần mở rộng `.rs`.

## **5. Chia sẻ code giữa các Integration Tests**

Khi có nhiều Integration Tests, chúng ta thường cần sử dụng chung các hàm hỗ trợ như:

- Khởi tạo dữ liệu.
- Chuẩn bị môi trường.
- Tạo dữ liệu test.

Không nên đặt trực tiếp file `common.rs` trong thư mục `tests`, vì Cargo sẽ xem đây là một Integration Test riêng.

Thay vào đó, sử dụng cấu trúc:

```plaintext
tests/
├── common/
│   └── mod.rs
└── integration_test.rs
```

Nội dung `tests/common/mod.rs`:

```rust
pub fn setup() {
    // Code chuẩn bị môi trường test
}
```

Sử dụng trong `tests/integration_test.rs`:

```rust
mod common;

#[test]
fn it_works() {
    common::setup();

    assert_eq!(2 + 2, 4);
}
```

Như vậy, `common` là module hỗ trợ dùng chung, không phải một Integration Test riêng.

## **6. Integration Tests với Binary Crate**

Binary Crate có file `src/main.rs` nhưng không cung cấp thư viện để crate bên ngoài import.

Do đó, không thể Integration Test trực tiếp các hàm trong `main.rs` theo cách import thư viện.

Rust khuyến nghị tách logic chính thành Library Crate:

```plaintext
project/
├── src/
│   ├── lib.rs
│   └── main.rs
└── tests/
    └── integration_test.rs
```

Vai trò:

- `lib.rs`: Chứa logic nghiệp vụ chính.
- `main.rs`: Chứa phần khởi chạy chương trình và gọi các chức năng từ thư viện.
- `integration_test.rs`: Kiểm thử logic thư viện thông qua Public API.

Cách tổ chức này giúp logic chính có thể được kiểm thử độc lập và tái sử dụng.

# **Tổng kết chương 11**

## **1. Những kiến thức quan trọng**

| Nội dung          | Cần nhớ                                   |
| ----------------- | ----------------------------------------- |
| Test Function     | Sử dụng `#[test]`                         |
| Test Module       | Sử dụng `#[cfg(test)]`                    |
| Assertion         | `assert!`, `assert_eq!`, `assert_ne!`     |
| Panic Testing     | `#[should_panic]`                         |
| Result Testing    | Test có thể trả về `Result<(), E>`        |
| Chạy test         | `cargo test`                              |
| Chạy test tuần tự | `--test-threads=1`                        |
| Hiển thị output   | `--show-output`                           |
| Lọc test          | `cargo test tên_test`                     |
| Bỏ qua test       | `#[ignore]`                               |
| Unit Tests        | Nằm trong `src`, có thể truy cập private  |
| Integration Tests | Nằm trong `tests`, chỉ sử dụng Public API |

## **2. Các lệnh Cargo cần nhớ**

```bash
# Chạy toàn bộ test
cargo test

# Chạy test theo tên
cargo test test_name

# Chạy test tuần tự
cargo test -- --test-threads=1

# Hiển thị output
cargo test -- --show-output

# Chỉ chạy test bị ignore
cargo test -- --ignored

# Chạy tất cả, bao gồm test bị ignore
cargo test -- --include-ignored

# Chạy riêng Integration Test
cargo test --test integration_test
```

## **3. Tư duy khi viết test trong project thực tế**

Một quy trình kiểm thử cơ bản:

1. Viết Unit Tests để kiểm tra logic từng hàm và module.
2. Kiểm tra dữ liệu hợp lệ, dữ liệu biên và dữ liệu không hợp lệ.
3. Kiểm tra các trường hợp lỗi, bao gồm `Result` và `panic`.
4. Viết Integration Tests để xác nhận các thành phần hoạt động chính xác khi kết hợp.
5. Chạy lại toàn bộ test sau khi thay đổi code.

**Điểm cốt lõi:** Unit Tests giúp xác định lỗi nằm ở đâu; Integration Tests giúp xác nhận các thành phần khi kết hợp vẫn hoạt động đúng. Kết hợp cả hai giúp tăng độ tin cậy của chương trình Rust.