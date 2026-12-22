# **Chương 7: Packages, Crates và Modules trong Rust**

**Quản lý các dự án lớn bằng Package, Crate và Module**

Dưới đây là bản diễn giải tiếng Việt theo nội dung của [The Rust Programming Language – Chapter 7](https://doc.rust-lang.org/stable/book/ch07-00-managing-growing-projects-with-packages-crates-and-modules.html?utm_source=chatgpt.com), được rút gọn để dễ học nhưng vẫn giữ các kiến thức quan trọng và ví dụ code.

## **7.0. Tổng quan**

Khi dự án Rust ngày càng lớn, chúng ta cần tổ chức code để:

- Dễ đọc và bảo trì.
- Tái sử dụng code.
- Phân chia chức năng rõ ràng.
- Kiểm soát quyền truy cập.
- Che giấu chi tiết triển khai bên trong.

Rust cung cấp 4 thành phần chính:

| Thành phần | Chức năng                                       |
| ---------- | ----------------------------------------------- |
| Package    | Quản lý một hoặc nhiều crate bằng Cargo         |
| Crate      | Đơn vị biên dịch của Rust                       |
| Module     | Tổ chức code theo chức năng                     |
| Path       | Đường dẫn đến function, struct, enum, module... |

[Rust中的代码组织:package/crate/mod-腾讯云开发者社区-腾讯云](https://images.openai.com/static-rsc-4/O71TX_TKJpDPAGKYfTgJR-cZSxGBgIzIJSkEJi1kOMg21ItZ_TZKApbHe61W_J20SPDbK4KoPEAxkwNujAypENItt3u3qv2p7g2W8BTh2pH-EdD9XDbhGN08Lj0-BbMqNuuBcNgzgR_2pkgQc_9gSS9DGdyomjrsWNH13ecW8b8?purpose=inline)

[cloud.tencent.com](https://cloud.tencent.com/developer/article/1899628?utm_source=chatgpt.com)

Các từ khóa quan trọng trong chương này:

- `mod`: Khai báo module.
- `pub`: Cho phép truy cập từ bên ngoài.
- `use`: Đưa đường dẫn vào phạm vi hiện tại.
- `crate`: Truy cập từ gốc crate.
- `super`: Truy cập module cha.
- `self`: Tham chiếu module hiện tại.

## **7.1. Packages and Crates**

### **1. Crate là gì?**

Crate là đơn vị code nhỏ nhất mà trình biên dịch Rust xử lý.

Có hai loại crate:

| Binary Crate              | Library Crate            |
| ------------------------- | ------------------------ |
| Tạo chương trình thực thi | Tạo thư viện             |
| Có hàm `main()`           | Không cần hàm `main()`   |
| `src/main.rs`             | `src/lib.rs`             |
| Dùng để chạy ứng dụng     | Dùng để tái sử dụng code |

### **2. Package là gì?**

Package là một tập hợp gồm một hoặc nhiều crate, được quản lý bằng Cargo.

Một Package:

- Phải có ít nhất một crate.
- Có tối đa một Library Crate.
- Có thể có nhiều Binary Crate.
- Có file `Cargo.toml` để cấu hình.

### **3. Cấu trúc thư mục**

```
my_project/
├── Cargo.toml
└── src/
    ├── main.rs
    └── lib.rs
```

Trong đó:

- `Cargo.toml`: Cấu hình package và dependencies.
- `main.rs`: Crate root của Binary Crate.
- `lib.rs`: Crate root của Library Crate.

Nếu muốn có nhiều chương trình thực thi:

```
src/
├── main.rs
├── lib.rs
└── bin/
    ├── server.rs
    └── client.rs
```

Mỗi file trong `src/bin/` có thể trở thành một Binary Crate riêng.

### **4. Crate Root**

Crate Root là file mà Rust bắt đầu đọc khi biên dịch crate.

Ví dụ:

- Binary: `main.rs`
- Library: `lib.rs`

**Ghi nhớ:** Package quản lý Crate, Crate chứa các Module.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language



## **7.2. Control Scope and Privacy with Modules**

**Kiểm soát phạm vi và quyền truy cập bằng Module.**

### **1. Module là gì?**

Module giúp nhóm những đoạn code có liên quan vào cùng một nơi.

Ví dụ:

```
mod restaurant {
    fn cook() {
        println!("Cooking");
    }
}
```

Cấu trúc:

```
crate
└── restaurant
    └── cook
```

Module có thể chứa:

- Function
- Struct
- Enum
- Constant
- Module khác

### **2. Module mặc định là Private**

Rust mặc định không cho module cha truy cập trực tiếp các thành phần private bên trong module con.

```
mod restaurant {
    fn cook() {}
}

fn main() {
    restaurant::cook(); // Error
}
```

Nguyên nhân: `cook()` là private.

### **3. Sử dụng&#x20;**`pub`

```
mod restaurant {
    pub fn cook() {
        println!("Cooking");
    }
}

fn main() {
    restaurant::cook();
}
```

Lúc này có thể truy cập `cook()` từ module cha.

| Từ khóa        | Ý nghĩa                     |
| -------------- | --------------------------- |
| `mod`          | Khai báo module             |
| `pub`          | Cho phép truy cập công khai |
| Không có `pub` | Private mặc định            |

### **4. Ví dụ trong tài liệu**

```
mod front_of_house {
    mod hosting {
        fn add_to_waitlist() {}
    }

    mod serving {
        fn take_order() {}
        fn serve_order() {}
    }
}
```

Cây Module:

**crate**

**front_of_house**

**hosting**

add_to_waitlist()

**serving**

take_order()serve_order()

- `front_of_house`: Khu vực phục vụ khách.
- `hosting`: Đón khách.
- `serving`: Phục vụ khách.

### **5. Quy tắc hoạt động**

- Module được khai báo bằng `mod`.
- Module có thể chứa module con.
- Các thành phần mặc định là private.
- Sử dụng `pub` khi muốn cho phép truy cập.
- Module con có thể truy cập các thành phần private của module cha.

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language

## **7.3. Paths for Referring to an Item**

**Sử dụng đường dẫn để truy cập các thành phần trong cây Module.**

Rust có hai loại Path.

### **1. Absolute Path – Đường dẫn tuyệt đối**

Bắt đầu từ gốc crate bằng `crate`.

```
crate::front_of_house::hosting::add_to_waitlist();
```

### **2. Relative Path – Đường dẫn tương đối**

Bắt đầu từ module hiện tại.

```
front_of_house::hosting::add_to_waitlist();
```

Hoặc sử dụng:

- `self`: Module hiện tại.
- `super`: Module cha.

| Absolute Path           | Relative Path               |
| ----------------------- | --------------------------- |
| Bắt đầu từ crate root   | Bắt đầu từ phạm vi hiện tại |
| `crate::...`            | `self::...`, `super::...`   |
| Ít phụ thuộc vị trí gọi | Phụ thuộc vị trí gọi        |

### **3. Ví dụ truy cập thành công**

```
mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {
            println!("Added");
        }
    }
}

fn main() {
    crate::front_of_house::hosting::add_to_waitlist();
}
```

**Lưu ý:** Các thành phần trên đường dẫn phải cho phép truy cập từ vị trí đang gọi.

### **4. Sử dụng&#x20;**`super`

`super` dùng để truy cập module cha.

```
fn serve_order() {
    println!("Serving order");
}

mod kitchen {
    pub fn cook() {
        super::serve_order();
    }
}
```

Ở đây, `super` đại diện cho module cha của `kitchen`.

### **5. Public Struct**

```
pub struct User {
    pub name: String,
    age: u32,
}
```

- `User`: Public.
- `name`: Public.
- `age`: Private.

Khai báo `pub struct` không tự động biến tất cả field thành public.

### **6. Public Enum**

```
pub enum Status {
    Pending,
    Completed,
}
```

Khi Enum là public, các variant của nó cũng public.

### **7. Giới hạn phạm vi truy cập**

| Cú pháp        | Phạm vi truy cập                          |
| -------------- | ----------------------------------------- |
| `pub`          | Công khai nếu đường dẫn cho phép          |
| `pub(crate)`   | Trong cùng crate                          |
| `pub(super)`   | Trong module cha và các module con của nó |
| Không có `pub` | Module hiện tại và các module con         |

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language

## **7.4. Bringing Paths into Scope with&#x20;**`use`

**Sử dụng&#x20;**`use`**&#x20;để rút ngắn đường dẫn.**

### **1. Tại sao cần&#x20;**`use`**?**

Nếu không sử dụng `use`, chúng ta phải viết đường dẫn dài nhiều lần.

```
crate::front_of_house::hosting::add_to_waitlist();
```

Sử dụng `use`:

```
use crate::front_of_house::hosting;

fn main() {
    hosting::add_to_waitlist();
}
```

Code ngắn gọn và dễ đọc hơn.

### **2. Quy tắc sử dụng&#x20;**`use`

`use` chỉ có hiệu lực trong scope mà nó được khai báo.

```
mod customer {
    use crate::front_of_house::hosting;

    pub fn eat() {
        hosting::add_to_waitlist();
    }
}
```

### **3. Cách sử dụng phổ biến**

Đối với function, thường import module cha:

```
use std::collections::HashMap;
```

Đối với function trong module:

```
use std::fs;

fn main() {
    fs::File::open("data.txt");
}
```

Đối với struct và enum, thường import trực tiếp:

```
use std::collections::HashMap;

fn main() {
    let mut map = HashMap::new();
}
```

### **4. Đổi tên bằng&#x20;**`as`

Dùng khi trùng tên hoặc muốn tên ngắn hơn.

```
use std::fmt::Result;
use std::io::Result as IoResult;
```

Lúc này:

- `Result`: Kiểu của `std::fmt`.
- `IoResult`: Kiểu của `std::io`.

### **5. Re-export bằng&#x20;**`pub use`

```
pub use crate::front_of_house::hosting;
```

`pub use` vừa tạo đường dẫn ngắn, vừa công khai đường dẫn đó cho code bên ngoài.

### **6. Gộp nhiều&#x20;**`use`

Thay vì:

```
use std::io;
use std::io::Write;
```

Có thể viết:

```
use std::io::{self, Write};
```

Hoặc:

```
use std::collections::{HashMap, HashSet};
```

### **7. Glob Operator&#x20;**`*`

```
use std::collections::*;
```

Import tất cả thành phần public có thể truy cập trong module.

Tuy nhiên, không nên lạm dụng vì dễ gây trùng tên và khó xác định nguồn code.

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language

## **7.5. Separating Modules into Different Files**

**Tách Module thành các file riêng biệt.**

### **1. Tách module ra file**

Ban đầu:

```
mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}
```

Khi code lớn hơn, chúng ta tách thành nhiều file.

```
src/
├── lib.rs
└── front_of_house.rs
```

**File&#x20;**`lib.rs`**:**

```
mod front_of_house;

pub use crate::front_of_house::hosting;

pub fn eat_at_restaurant() {
    hosting::add_to_waitlist();
}
```

**File&#x20;**`front_of_house.rs`**:**

```
pub mod hosting {
    pub fn add_to_waitlist() {}
}
```

### **2. Tách module con**

Tiếp tục tách `hosting` thành file riêng.

```
src/
├── lib.rs
├── front_of_house.rs
└── front_of_house/
    └── hosting.rs
```

**File&#x20;**`front_of_house.rs`**:**

```
pub mod hosting;
```

**File&#x20;**`front_of_house/hosting.rs`**:**

```
pub fn add_to_waitlist() {
    println!("Added to waitlist");
}
```

Rust tự tìm file tương ứng với module đã khai báo.

### **3. Cấu trúc&#x20;**`mod.rs`**&#x20;cũ**

Rust cũng hỗ trợ cách tổ chức:

```
src/
├── lib.rs
└── front_of_house/
    ├── mod.rs
    └── hosting.rs
```

Hai cách đều hợp lệ:

| Cách hiện đại         | Cách cũ                       |
| --------------------- | ----------------------------- |
| `front_of_house.rs`   | `front_of_house/mod.rs`       |
| Dễ phân biệt tên file | Có thể có nhiều file `mod.rs` |

Không được sử dụng đồng thời cả hai cách cho cùng một module.

### **4. Phân biệt&#x20;**`mod`**&#x20;và&#x20;**`use`

Đây là kiến thức rất quan trọng.

| `mod`                        | `use`                  |
| ---------------------------- | ---------------------- |
| Khai báo module              | Tạo đường dẫn ngắn     |
| Đưa module vào cây module    | Đưa tên vào scope      |
| Có thể yêu cầu Rust đọc file | Không tự động nạp file |
| `mod database;`              | `use crate::database;` |

**Không sử dụng&#x20;**`mod`**&#x20;như một lệnh include file.** Một module chỉ cần được khai báo một lần tại đúng vị trí trong cây module.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language



# **Tổng kết chương 7**

## **1. Bảng từ khóa cần nhớ**

| Từ khóa      | Chức năng             |
| ------------ | --------------------- |
| `mod`        | Khai báo module       |
| `pub`        | Công khai thành phần  |
| `use`        | Đưa tên vào scope     |
| `crate`      | Truy cập từ gốc crate |
| `super`      | Truy cập module cha   |
| `self`       | Module hiện tại       |
| `as`         | Đổi tên               |
| `pub use`    | Re-export             |
| `pub(crate)` | Public trong crate    |
| `*`          | Import các tên public |

## **2. Ví dụ tổng hợp thực tế**

Giả sử xây dựng một ứng dụng quản lý sản phẩm bằng Rust.

```
src/
├── main.rs
├── product.rs
└── services/
    ├── mod.rs
    └── product_service.rs
```

`product.rs`

```
pub struct Product {
    pub name: String,
    pub price: f64,
}
```

`services/mod.rs`

```
pub mod product_service;
```

`services/product_service.rs`

```
use crate::product::Product;

pub fn print_product(product: &Product) {
    println!("{} - {}", product.name, product.price);
}
```

`main.rs`

```
mod product;
mod services;

use product::Product;
use services::product_service::print_product;

fn main() {
    let product = Product {
        name: String::from("Laptop"),
        price: 1500.0,
    };

    print_product(&product);
}
```

Kết quả:

```
Laptop - 1500
```

## **3. Những kiến thức quan trọng nhất**

Sau khi học xong chương 7, bạn cần hiểu:

- Phân biệt Package, Crate và Module.
- Biết tổ chức code thành nhiều file.
- Phân biệt Absolute Path và Relative Path.
- Biết sử dụng `pub` để kiểm soát quyền truy cập.
- Biết sử dụng `use` để rút ngắn đường dẫn.
- Hiểu sự khác biệt giữa `mod` và `use`.
- Biết sử dụng `crate`, `super`, `self`.
- Biết sử dụng `pub use` để re-export.

**Tài liệu gốc:** [The Rust Programming Language – Chapter 7](https://doc.rust-lang.org/stable/book/ch07-00-managing-growing-projects-with-packages-crates-and-modules.html?utm_source=chatgpt.com).

Đây là chương rất quan trọng để xây dựng các dự án Rust có cấu trúc tương tự cách tổ chức Controller, Service và Repository trong .NET.