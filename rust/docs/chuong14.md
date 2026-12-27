# **Chương 14: Tìm hiểu sâu hơn về Cargo và Crates.io**

Chương này giới thiệu các tính năng nâng cao của Cargo giúp quản lý dự án Rust, tối ưu quá trình biên dịch và chia sẻ thư viện với cộng đồng.

Sau chương này, bạn sẽ biết cách:

1. Tùy chỉnh quá trình biên dịch bằng **Release Profiles**.
2. Viết tài liệu và xuất bản thư viện lên **crates.io**.
3. Quản lý dự án lớn bằng **Cargo Workspaces**.
4. Cài đặt các công cụ Rust từ crates.io.
5. Mở rộng Cargo bằng các lệnh tùy chỉnh.

## **14.1. Tùy chỉnh quá trình biên dịch với Release Profiles**

**Release Profiles** là các cấu hình biên dịch được Cargo định nghĩa sẵn. Chúng cho phép điều chỉnh cách Rust biên dịch chương trình, đặc biệt là mức độ tối ưu hóa.

Cargo có hai profile chính:

| Profile   | Lệnh                    | Mục đích                                   |
| --------- | ----------------------- | ------------------------------------------ |
| `dev`     | `cargo build`           | Phát triển, ưu tiên biên dịch nhanh        |
| `release` | `cargo build --release` | Phát hành, ưu tiên chương trình chạy nhanh |

Mặc định, Cargo cấu hình như sau:

```toml
[profile.dev]
opt-level = 0

[profile.release]
opt-level = 3
```

Trong đó, `opt-level` là mức tối ưu hóa (optimization level), từ `0` đến `3`:

- `0`: Không tối ưu hóa, thời gian biên dịch nhanh.
- `1`, `2`: Tối ưu hóa ở các mức trung gian.
- `3`: Tối ưu hóa mạnh nhất, thường làm thời gian biên dịch lâu hơn.

**Tại sao cần hai profile?**

Trong quá trình phát triển, bạn thường xuyên biên dịch lại chương trình. Vì vậy, `dev` ưu tiên tốc độ biên dịch để tiết kiệm thời gian.

Khi phát hành, chương trình thường được biên dịch một lần nhưng chạy nhiều lần. Do đó, `release` chấp nhận thời gian biên dịch lâu hơn để tạo ra chương trình chạy nhanh hơn.

### **Tùy chỉnh profile**

Bạn có thể ghi đè các giá trị mặc định trong `Cargo.toml`.

Ví dụ: tăng mức tối ưu hóa của môi trường phát triển lên `1`.

```toml
[profile.dev]
opt-level = 1
```

Khi chạy `cargo build`, Cargo vẫn sử dụng các cấu hình mặc định khác của `dev`, nhưng thay `opt-level = 0` bằng `opt-level = 1`.

**Lưu ý:** Bạn chỉ cần khai báo những thiết lập muốn thay đổi. Các thiết lập còn lại vẫn sử dụng giá trị mặc định.

Tham khảo: [Release Profiles – Rust Book](https://doc.rust-lang.org/stable/book/ch14-01-release-profiles.html?utm_source=chatgpt.com).

## **14.2. Xuất bản thư viện lên crates.io**

Publishing a Crate to Crates.io

Bạn có thể sử dụng thư viện từ [crates.io](https://crates.io/?utm_source=chatgpt.com) làm dependency cho dự án. Ngược lại, bạn cũng có thể xuất bản thư viện của mình để người khác sử dụng.

crates.io là kho lưu trữ các package Rust, chủ yếu phân phối mã nguồn mở.

Để thư viện dễ tìm và dễ sử dụng, cần chú ý đến ba vấn đề:

- Viết tài liệu rõ ràng.
- Thiết kế API công khai thuận tiện.
- Chuẩn bị metadata và thực hiện xuất bản đúng cách.

### **14.2.1. Viết tài liệu bằng Documentation Comments**

Rust hỗ trợ **Documentation Comments** – comment dùng để tạo tài liệu HTML cho các API công khai.

Có hai kiểu comment quan trọng:

| Cú pháp | Mục đích                                         |
| ------- | ------------------------------------------------ |
| `///`   | Tài liệu cho phần tử ngay bên dưới               |
| `//!`   | Tài liệu cho module hoặc crate đang chứa comment |

Ví dụ sử dụng `///` để mô tả một function:

````rust
/// Adds one to the number given.
///
/// # Examples
///
/// ```
/// let arg = 5;
/// let answer = my_crate::add_one(arg);
///
/// assert_eq!(6, answer);
/// ```
pub fn add_one(x: i32) -> i32 {
    x + 1
}
````

Trong ví dụ:

- Dòng đầu mô tả chức năng của `add_one`.
- `# Examples` tạo một mục có tiêu đề Examples trong tài liệu.
- Khối code minh họa cách sử dụng function.
- Code trong khối ví dụ có thể được chạy như một documentation test.

Tạo tài liệu HTML bằng lệnh:

```bash
cargo doc
```

Mở tài liệu sau khi tạo:

```bash
cargo doc --open
```

Cargo sử dụng công cụ `rustdoc` để tạo tài liệu trong thư mục `target/doc`.

#### **Các mục tài liệu thường dùng**

Ngoài `Examples`, bạn nên cân nhắc những mục sau:

| Mục        | Nội dung                                                 |
| ---------- | -------------------------------------------------------- |
| `# Panics` | Những trường hợp function có thể gây panic               |
| `# Errors` | Các lỗi có thể được trả về nếu function sử dụng `Result` |
| `# Safety` | Các điều kiện cần đảm bảo khi gọi function `unsafe`      |

Không phải function nào cũng cần đủ các mục này. Hãy chọn nội dung phù hợp để người dùng biết cách sử dụng API an toàn và chính xác.

#### **Documentation Comments cũng là Tests**

Một điểm quan trọng: code trong ví dụ của documentation comments sẽ được kiểm tra khi chạy:

```bash
cargo test
```

Ví dụ ở trên có:

```rust
assert_eq!(6, answer);
```

Nếu function thay đổi khiến kết quả không còn đúng, documentation test sẽ thất bại.

Điều này giúp đảm bảo tài liệu luôn khớp với hành vi thực tế của code, tránh tình trạng tài liệu hướng dẫn cách sử dụng đã lỗi thời.

#### **Tài liệu cho toàn bộ crate hoặc module**

Sử dụng `//!` để mô tả phần tử chứa comment, thay vì phần tử nằm bên dưới.

Ví dụ trong `src/lib.rs`:

```rust
//! # My Crate
//!
//! `my_crate` is a collection of utilities
//! to make performing certain calculations
//! more convenient.

/// Adds one to the number given.
pub fn add_one(x: i32) -> i32 {
    x + 1
}
```

Ở đây, `//!` mô tả toàn bộ crate `my_crate`. Nội dung này sẽ xuất hiện ở trang đầu tài liệu của crate.

Thông thường:

- Dùng `//!` ở đầu `src/lib.rs` để giới thiệu thư viện.
- Dùng `//!` ở đầu module để mô tả mục đích của module.
- Dùng `///` để mô tả function, struct, enum và các API cụ thể.

### **14.2.2. Tạo Public API thuận tiện bằng&#x20;**`pub use`

Khi phát triển thư viện, bạn có thể tổ chức code thành nhiều module để dễ quản lý.

Tuy nhiên, cấu trúc nội bộ không phải lúc nào cũng thuận tiện cho người sử dụng thư viện.

Ví dụ, người dùng phải import một kiểu dữ liệu bằng đường dẫn dài:

```rust
use my_crate::some_module::another_module::UsefulType;
```

Điều này khiến API khó sử dụng hơn, đặc biệt với thư viện có nhiều cấp module.

Rust cho phép giải quyết vấn đề bằng `pub use`.

`pub use`**&#x20;tái xuất (re-export) một phần tử công khai**, giúp người dùng truy cập phần tử đó thông qua một đường dẫn ngắn hơn mà không cần thay đổi cấu trúc module nội bộ.

Ví dụ thư viện `art` có hai module:

```rust
pub mod kinds {
    pub enum PrimaryColor {
        Red,
        Yellow,
        Blue,
    }

    pub enum SecondaryColor {
        Orange,
        Green,
        Purple,
    }
}

pub mod utils {
    pub fn mix() {
        // ...
    }
}
```

Nếu không re-export, người dùng phải viết:

```rust
use art::kinds::PrimaryColor;
use art::utils::mix;
```

Bạn có thể bổ sung trong `src/lib.rs`:

```rust
pub use crate::kinds::PrimaryColor;
pub use crate::utils::mix;
```

Khi đó, người dùng có thể import ngắn gọn:

```rust
use art::PrimaryColor;
use art::mix;
```

**Ý nghĩa:** Cấu trúc module bên trong có thể được tổ chức theo cách phù hợp với người phát triển, trong khi public API được thiết kế riêng để thuận tiện cho người sử dụng.

### **14.2.3. Chuẩn bị package trước khi xuất bản**

Trước khi xuất bản crate, cần khai báo metadata trong `Cargo.toml`.

Các trường thường gặp:

```toml
[package]
name = "my_crate"
version = "0.1.0"
edition = "2024"
description = "A useful Rust library"
license = "MIT"
```

Ý nghĩa:

| Trường        | Nội dung                                           |
| ------------- | -------------------------------------------------- |
| `name`        | Tên package, phải chưa được sử dụng trên crates.io |
| `version`     | Phiên bản package                                  |
| `edition`     | Rust Edition mà package sử dụng                    |
| `description` | Mô tả ngắn về package                              |
| `license`     | Giấy phép sử dụng mã nguồn                         |

Có thể bổ sung thêm các metadata như `documentation`, `homepage`, `repository`, `readme` và `keywords` để người dùng dễ tìm hiểu dự án.

Đặc biệt, nên khai báo license rõ ràng để người khác biết điều kiện sử dụng và phân phối mã nguồn.

### **14.2.4. Xuất bản crate**

Trước khi xuất bản, hãy kiểm tra package sẽ bao gồm những file nào:

```bash
cargo package
```

Lệnh này đóng gói crate và kiểm tra package có thể được xây dựng hay không.

Khi đã sẵn sàng, đăng nhập vào crates.io bằng API token:

```bash
cargo login YOUR_API_TOKEN
```

Sau đó xuất bản:

```bash
cargo publish
```

Cargo sẽ đóng gói và tải package lên crates.io.

**Lưu ý quan trọng:** Việc xuất bản một phiên bản lên crates.io là hành động không thể đơn giản hoàn tác bằng cách xóa phiên bản đó. Nếu phát hiện lỗi, thông thường bạn cần phát hành phiên bản mới.

### **14.2.5. Quản lý phiên bản và gỡ bỏ crate**

Rust sử dụng quy tắc Semantic Versioning (SemVer) với dạng:

```plaintext
MAJOR.MINOR.PATCH
```

- `MAJOR`: Thay đổi không tương thích ngược.
- `MINOR`: Bổ sung chức năng nhưng vẫn tương thích ngược.
- `PATCH`: Sửa lỗi, không thay đổi API theo cách phá vỡ tương thích.

Khi phát hành phiên bản mới, hãy cập nhật `version` trong `Cargo.toml`, sau đó chạy:

```bash
cargo publish
```

Nếu không muốn người dùng mới tiếp tục sử dụng một phiên bản crate, bạn có thể **yank** phiên bản đó:

```bash
cargo yank --vers 1.0.1
```

Yank không xóa phiên bản khỏi crates.io. Nó ngăn các dự án mới chọn phiên bản đó làm dependency, nhưng những dự án đã khóa phiên bản trong `Cargo.lock` vẫn có thể tiếp tục sử dụng.

Có thể bỏ trạng thái yank:

```bash
cargo yank --vers 1.0.1 --undo
```

**Phân biệt:**

- Publish: Đưa phiên bản mới lên crates.io.
- Yank: Đánh dấu phiên bản không nên được sử dụng trong các dependency mới.
- Yank không đồng nghĩa với xóa hoàn toàn package.

Tham khảo: [Publishing a Crate to Crates.io](https://doc.rust-lang.org/stable/book/ch14-02-publishing-to-crates-io.html?utm_source=chatgpt.com).

### **Bổ sung: Metadata và bảo mật khi xuất bản**

Tên crate trên crates.io phải là duy nhất. Tên được cấp theo nguyên tắc ai đăng ký trước thì người đó sở hữu tên.

Ví dụ cấu hình `Cargo.toml`:

```toml
[package]
name = "guessing_game"
version = "0.1.0"
edition = "2024"
description = "A fun game where you guess what number the computer has chosen."
license = "MIT OR Apache-2.0"

[dependencies]
```

Hai trường quan trọng:

- `description`: Mô tả ngắn về chức năng crate, hiển thị trong kết quả tìm kiếm.
- `license`: Giấy phép sử dụng mã nguồn. Giá trị thường dùng là mã định danh theo chuẩn SPDX, ví dụ `MIT`, `Apache-2.0` hoặc `MIT OR Apache-2.0`.

Nếu giấy phép không có mã định danh SPDX phù hợp, bạn có thể đặt nội dung giấy phép trong một file của dự án và khai báo bằng `license-file`.

#### **Tạo tài khoản và API token**

Trước khi xuất bản:

1. Đăng nhập vào crates.io bằng GitHub.
2. Truy cập phần cài đặt tài khoản tại [crates.io account settings](https://crates.io/me/?utm_source=chatgpt.com).
3. Tạo hoặc lấy API token.
4. Đăng nhập Cargo bằng token:

```bash
cargo login
```

Cargo lưu token cục bộ trong:

```plaintext
~/.cargo/credentials.toml
```

**API token là thông tin bí mật.** Không chia sẻ token cho người khác. Nếu token bị lộ, hãy thu hồi token đó và tạo token mới.

#### **Xuất bản**

Sau khi đã chuẩn bị tên, phiên bản, mô tả, giấy phép và API token:

```bash
cargo publish
```

Cargo sẽ đóng gói, kiểm tra, sau đó tải crate lên crates.io.

Một khi phiên bản đã được xuất bản, bạn không thể ghi đè phiên bản đó hoặc tùy ý xóa mã nguồn. Đây là nguyên tắc giúp crates.io duy trì kho lưu trữ ổn định để các dự án phụ thuộc vào crate không bị hỏng.

Bạn vẫn có thể xuất bản nhiều phiên bản khác nhau.

#### **Xuất bản phiên bản mới**

Khi cập nhật thư viện:

1. Thay đổi code.
2. Cập nhật trường `version` trong `Cargo.toml`.
3. Chạy lại:

```bash
cargo publish
```

Sử dụng Semantic Versioning để chọn số phiên bản phù hợp với mức độ thay đổi.

#### **Yank một phiên bản**

Nếu một phiên bản có lỗi nghiêm trọng, bạn có thể ngăn các dự án mới sử dụng phiên bản đó bằng lệnh:

```bash
cargo yank --vers 1.0.1
```

Yank không xóa code và không làm hỏng các dự án đã sử dụng phiên bản đó trong `Cargo.lock`. Nó chỉ ngăn các dự án mới chọn phiên bản bị yank.

Có thể khôi phục trạng thái:

```bash
cargo yank --vers 1.0.1 --undo
```

Lưu ý: Yank không thể xóa các thông tin bí mật đã vô tình được upload. Nếu lỡ xuất bản API key hoặc secret, cần thu hồi chúng ngay lập tức.

## **14.3. Quản lý dự án bằng Cargo Workspaces**

**Workspace** là tập hợp nhiều package Rust có liên quan, được phát triển cùng nhau.

Khi dự án lớn dần, một package có thể chứa quá nhiều chức năng. Thay vì để toàn bộ code trong một crate, bạn có thể tách thành nhiều package nhỏ, mỗi package chịu trách nhiệm một phần.

Cargo Workspace giúp quản lý các package này với những đặc điểm chung:

- Dùng chung một file `Cargo.lock`.
- Dùng chung một thư mục `target`.
- Có thể build và test nhiều package từ thư mục gốc.
- Các package có thể phụ thuộc lẫn nhau.

### **14.3.1. Tạo Workspace**

Ví dụ tạo dự án gồm ba package:

```plaintext
add/
├── Cargo.toml
├── Cargo.lock
├── adder/
├── add_one/
└── add_two/
```

Trong đó:

- `adder`: Binary crate, chứa chương trình chính.
- `add_one`: Library crate, cung cấp function cộng 1.
- `add_two`: Library crate, cung cấp function cộng 2.

Đầu tiên, tạo thư mục workspace:

```bash
mkdir add
cd add
```

Tạo `Cargo.toml` ở thư mục gốc:

```toml
[workspace]
resolver = "3"
```

File này không có section `[package]`, vì nó chỉ dùng để cấu hình workspace tổng thể.

`resolver = "3"` chọn phiên bản thuật toán giải quyết dependency của Cargo.

Tạo package chính:

```bash
cargo new adder
```

Cargo tự động thêm package vừa tạo vào danh sách `members`:

```toml
[workspace]
resolver = "3"
members = ["adder"]
```

### **14.3.2. Thêm package thứ hai**

Tạo library crate:

```bash
cargo new add_one --lib
```

Cấu trúc workspace:

```plaintext
add/
├── Cargo.toml
├── Cargo.lock
├── adder/
│   ├── Cargo.toml
│   └── src/
│       └── main.rs
├── add_one/
│   ├── Cargo.toml
│   └── src/
│       └── lib.rs
└── target/
```

Cargo.toml ở thư mục gốc sẽ được cập nhật:

```toml
[workspace]
resolver = "3"
members = ["adder", "add_one"]
```

Trong `add_one/src/lib.rs`, tạo function:

```rust
pub fn add_one(x: i32) -> i32 {
    x + 1
}
```

Để package `adder` sử dụng `add_one`, cần khai báo dependency bằng đường dẫn trong `adder/Cargo.toml`:

```toml
[dependencies]
add_one = { path = "../add_one" }
```

Cargo không tự động giả định các package trong cùng workspace phụ thuộc lẫn nhau. Bạn vẫn phải khai báo dependency rõ ràng.

Trong `adder/src/main.rs`:

```rust
fn main() {
    let num = 10;

    println!(
        "Hello, world! {num} plus one is {}!",
        add_one::add_one(num)
    );
}
```

Build toàn bộ workspace từ thư mục gốc:

```bash
cargo build
```

Chạy riêng package `adder`:

```bash
cargo run -p adder
```

`-p` (package) cho phép chỉ định package muốn thực hiện lệnh.

### **14.3.3. Workspace dùng chung Cargo.lock và target**

Workspace chỉ có một file `Cargo.lock` ở thư mục gốc.

Điều này giúp các package trong workspace sử dụng cùng phiên bản dependency khi các yêu cầu phiên bản tương thích.

Ví dụ, nếu `add_one` và `adder` cùng sử dụng `rand`, Cargo có thể giải quyết chúng về cùng một phiên bản và ghi nhận trong `Cargo.lock`.

Tuy nhiên, mỗi package vẫn phải khai báo dependency trong `Cargo.toml` riêng của nó.

Ví dụ, thêm vào `add_one/Cargo.toml`:

```toml
[dependencies]
rand = "0.10.1"
```

Nếu `adder` cũng muốn sử dụng `rand`, cần khai báo thêm trong `adder/Cargo.toml`.

**Điểm cần nhớ:** Dependency được khai báo ở package nào thì package đó mới có thể sử dụng trực tiếp dependency đó. Việc một package khác trong workspace đã khai báo không làm dependency tự động có hiệu lực cho tất cả package.

Workspace cũng chỉ có một thư mục `target` ở thư mục gốc.

Lợi ích là các package có thể dùng chung kết quả biên dịch, tránh phải biên dịch lại những dependency đã được build ở package khác.

### **14.3.4. Test trong Workspace**

Có thể viết test ngay trong library crate như bình thường:

```rust
pub fn add_one(x: i32) -> i32 {
    x + 1
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        assert_eq!(3, add_one(2));
    }
}
```

Chạy test cho toàn bộ workspace:

```bash
cargo test
```

Cargo sẽ chạy unit tests và documentation tests của các package trong workspace.

Nếu chỉ muốn test một package:

```bash
cargo test -p add_one
```

Tương tự, khi xuất bản các crate thuộc workspace lên crates.io, cần xuất bản từng crate riêng biệt. Có thể chỉ định package bằng `-p`:

```bash
cargo publish -p add_one
```

**Khi nào nên dùng Workspace?**

- Dự án có nhiều thành phần độc lập.
- Các thư viện nội bộ được nhiều package sử dụng.
- Các package thường xuyên được phát triển và thay đổi cùng nhau.
- Muốn quản lý build, dependency và test tập trung.

Tham khảo: [Cargo Workspaces](https://doc.rust-lang.org/stable/book/ch14-03-cargo-workspaces.html?utm_source=chatgpt.com).

## **14.4. Cài đặt Binary bằng cargo install**

Cargo hỗ trợ cài đặt các chương trình Rust được chia sẻ trên crates.io thông qua lệnh:

```bash
cargo install
```

Lệnh này dùng để cài đặt các **binary crate** vào máy local, không nhằm thay thế trình quản lý package của hệ điều hành.

### **Binary crate và Library crate**

| Loại          | Đặc điểm                                       |
| ------------- | ---------------------------------------------- |
| Binary crate  | Tạo ra chương trình có thể chạy trực tiếp      |
| Library crate | Cung cấp code để các chương trình khác sử dụng |

Một package có binary target khi có file `src/main.rs` hoặc khai báo binary target khác trong cấu hình.

Ngược lại, library target không thể chạy độc lập như một chương trình.

### **Cài đặt công cụ**

Ví dụ, cài đặt ripgrep – công cụ tìm kiếm file được viết bằng Rust:

```bash
cargo install ripgrep
```

Sau khi cài đặt, binary được lưu trong thư mục `bin` của Cargo installation root.

Nếu cài Rust bằng rustup và không tùy chỉnh cấu hình, thư mục mặc định thường là:

```plaintext
$HOME/.cargo/bin
```

Để chạy được chương trình từ bất kỳ thư mục nào, đường dẫn này cần nằm trong biến môi trường `PATH`.

Sau khi cài đặt, có thể kiểm tra:

```bash
rg --help
```

Ở ví dụ trên, tên package là `ripgrep`, nhưng tên binary được cài đặt là `rg`.

**Điểm cần nhớ:**

- `cargo install`: Cài đặt binary crate.
- Binary được lưu trong thư mục `~/.cargo/bin` theo cấu hình mặc định của rustup.
- Cần có thư mục này trong `PATH`.
- Không phải crate nào trên crates.io cũng cài được bằng `cargo install`; package phải có binary target.

Tham khảo: [Installing Binaries with cargo install](https://doc.rust-lang.org/stable/book/ch14-04-installing-binaries.html?utm_source=chatgpt.com).

## **14.5. Mở rộng Cargo bằng Custom Commands**

Cargo được thiết kế để có thể mở rộng bằng các lệnh tùy chỉnh (custom commands), không cần sửa đổi chính Cargo.

Quy tắc khá đơn giản:

Nếu một binary nằm trong `PATH` và có tên theo định dạng:

```plaintext
cargo-something
```

Bạn có thể chạy nó như một subcommand của Cargo:

```bash
cargo something
```

Ví dụ, nếu có binary:

```plaintext
cargo-example
```

Bạn có thể gọi:

```bash
cargo example
```

Các custom command cũng xuất hiện khi chạy:

```bash
cargo --list
```

### **Tại sao cách này hữu ích?**

Bạn có thể tạo công cụ riêng để mở rộng quy trình phát triển Rust, sau đó cài đặt và sử dụng chúng gần giống các lệnh có sẵn của Cargo.

Ví dụ:

- `cargo fmt`: Định dạng code.
- `cargo clippy`: Phân tích và cảnh báo các vấn đề trong code.
- `cargo something`: Lệnh tùy chỉnh do cộng đồng hoặc dự án tự phát triển.

Không cần sửa source code của Cargo. Chỉ cần tạo binary có tên đúng quy ước và đảm bảo nó nằm trong `PATH`.

Tham khảo: [Extending Cargo with Custom Commands](https://doc.rust-lang.org/stable/book/ch14-05-extending-cargo.html?utm_source=chatgpt.com).

## **14.6. Tổng kết chương 14**

Chương 14 tập trung vào việc sử dụng Cargo để quản lý dự án Rust ở quy mô lớn hơn, từ tối ưu biên dịch đến chia sẻ thư viện và mở rộng công cụ.

### **Bảng tổng hợp kiến thức**

| Nội dung            | Kiến thức cần nhớ                                            |
| ------------------- | ------------------------------------------------------------ |
| Release Profiles    | `dev` ưu tiên biên dịch nhanh, `release` ưu tiên tốc độ chạy |
| `opt-level`         | Điều chỉnh mức tối ưu hóa từ `0` đến `3`                     |
| `///`               | Viết tài liệu cho item bên dưới                              |
| `//!`               | Viết tài liệu cho crate hoặc module chứa comment             |
| `cargo doc`         | Tạo tài liệu HTML                                            |
| `cargo test`        | Chạy cả documentation tests                                  |
| `pub use`           | Re-export để tạo public API thuận tiện                       |
| `cargo publish`     | Xuất bản crate lên crates.io                                 |
| Semantic Versioning | Quản lý phiên bản theo `MAJOR.MINOR.PATCH`                   |
| `cargo yank`        | Ngăn dự án mới sử dụng một phiên bản crate                   |
| Workspace           | Quản lý nhiều package liên quan trong cùng dự án             |
| `cargo test -p`     | Test một package cụ thể                                      |
| `cargo install`     | Cài đặt binary crate                                         |
| Custom Commands     | Mở rộng Cargo bằng binary có tên `cargo-something`           |

### **Những lệnh quan trọng**

| Lệnh                             | Chức năng                          |
| -------------------------------- | ---------------------------------- |
| `cargo build`                    | Build ở chế độ dev                 |
| `cargo build --release`          | Build ở chế độ release             |
| `cargo doc --open`               | Tạo và mở tài liệu HTML            |
| `cargo login`                    | Đăng nhập crates.io bằng API token |
| `cargo publish`                  | Xuất bản crate                     |
| `cargo yank --vers 1.0.1`        | Yank một phiên bản                 |
| `cargo yank --vers 1.0.1 --undo` | Hủy yank                           |
| `cargo new add_one --lib`        | Tạo library package                |
| `cargo run -p adder`             | Chạy package cụ thể                |
| `cargo test -p add_one`          | Test package cụ thể                |
| `cargo install ripgrep`          | Cài đặt binary crate               |
| `cargo --list`                   | Liệt kê các lệnh Cargo             |

### **Điều quan trọng nhất cần nắm**

1. **Cargo không chỉ dùng để build và chạy code.** Nó còn quản lý profile, dependency, workspace, tài liệu và xuất bản package.
2. **Documentation là một phần của API.** Viết tài liệu tốt và có ví dụ test được giúp người khác sử dụng thư viện chính xác.
3. **Public API không nhất thiết phải giống cấu trúc nội bộ.** Dùng `pub use` để tạo giao diện dễ sử dụng.
4. **Workspace giúp chia nhỏ dự án lớn.** Các package dùng chung `Cargo.lock` và `target`, nhưng dependency vẫn phải khai báo riêng.
5. **crates.io là nơi chia sẻ thư viện và công cụ Rust.** Cần quản lý version, license và API token cẩn thận.

Nguồn: The Rust Programming Language – [Chapter 14: More About Cargo and Crates.io](https://doc.rust-lang.org/stable/book/ch14-00-more-about-cargo.html?utm_source=chatgpt.com).

**Ghi chú:** Các đoạn code trong chương được trích theo từng bước minh họa, không phải một dự án hoàn chỉnh duy nhất. Riêng `cargo package` là lệnh kiểm tra/đóng gói hữu ích nhưng không phải trọng tâm được trình bày trong chương này.