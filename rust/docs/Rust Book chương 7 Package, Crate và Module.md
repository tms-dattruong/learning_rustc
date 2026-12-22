# Rust Book chương 7: Package, Crate và Module

Cập nhật: Dec 21, 2026

## 7.0. Tổng quan

Khi chương trình lớn dần, bạn nên chia code thành nhiều module rồi nhiều file để dễ tìm, dễ sửa và giấu được chi tiết cài đặt. Rust gọi bộ tính năng này là *module system*:

| Thành phần | Vai trò |
| --- | --- |
| Package | Tính năng của Cargo để build, test và chia sẻ crate |
| Crate | Một cây module, biên dịch ra thư viện hoặc file thực thi |
| Module và `use` | Kiểm soát tổ chức, phạm vi (scope) và quyền riêng tư của path |
| Path | Cách gọi tên một item như struct, function hay module |

Hai khái niệm đi xuyên suốt chương:

- **Encapsulation**: code bên ngoài chỉ gọi qua giao diện public, còn phần private là chi tiết cài đặt bạn có quyền thay đổi mà không phá code khác.
- **Scope**: mỗi vị trí trong code có một tập tên đang “trong phạm vi”. Hai item cùng tên không được nằm chung một scope; import module cha hoặc dùng `as` là cách tránh xung đột.

Một package có thể có nhiều binary crate và tối đa một library crate. Khi package quá lớn, bạn tách bớt thành crate riêng làm dependency; với nhiều package phát triển cùng nhau, Cargo cung cấp *workspace* (chương 14).

### Từ khóa cần nhớ

| Từ khóa | Chức năng |
| --- | --- |
| `mod` | Khai báo module |
| `pub` | Công khai một item |
| `use` | Tạo lối tắt tới một path trong scope hiện tại |
| `crate` | Bắt đầu path tuyệt đối từ gốc crate hiện tại |
| `super` | Bắt đầu path từ module cha |
| `self` | Module hiện tại |
| `as` | Đặt tên khác (alias) cho item được import |
| `pub use` | Re-export: import và đồng thời công khai |
| `*` | Glob: import mọi item public trong một path |

## 7.1. Packages và Crates

**Crate** là lượng code nhỏ nhất mà trình biên dịch Rust xét tại một thời điểm. Ngay cả khi bạn chạy `rustc` với một file duy nhất, file đó vẫn được coi là một crate. Crate có thể chứa module, và các module đó có thể nằm ở những file khác được biên dịch cùng crate.

### Hai loại crate

|  | Binary crate | Library crate |
| --- | --- | --- |
| Mục đích | Chương trình biên dịch ra file chạy được (CLI, server) | Chức năng dùng chung cho nhiều dự án |
| Hàm `main` | Bắt buộc phải có | Không có |
| Crate root mặc định | `src/main.rs` | `src/lib.rs` |
| Ví dụ | Chương trình bạn tự viết bằng `cargo new` | Crate `rand` |

Khi người dùng Rust nói “crate”, họ thường muốn nói library crate, và dùng từ này gần như đồng nghĩa với “library”.

### Crate root

**Crate root** là file nguồn mà trình biên dịch bắt đầu đọc từ đó. Nội dung của nó tạo thành module gốc của crate (module ngầm tên `crate`, xem mục 7.2).

### Package

**Package** là một nhóm gồm một hoặc nhiều crate cung cấp một bộ chức năng, kèm file `Cargo.toml` mô tả cách build các crate đó. Chính Cargo cũng là một package: nó chứa binary crate của công cụ dòng lệnh và một library crate mà binary crate phụ thuộc vào.

Quy tắc của package:

- Phải có ít nhất một crate (binary hoặc library).
- Có tối đa một library crate.
- Có thể có bao nhiêu binary crate cũng được.

### Quy ước của Cargo

Chạy `cargo new my-project` sẽ tạo `Cargo.toml` và thư mục `src` chứa `main.rs`. Trong `Cargo.toml` không hề nhắc tới `src/main.rs`, vì Cargo theo quy ước sau:

- `src/main.rs` là crate root của một binary crate cùng tên với package.
- `src/lib.rs`, nếu có, là crate root của một library crate cùng tên với package.
- Có cả hai file thì package có hai crate (một binary, một library), đều mang tên package.
- Mỗi file trong `src/bin/` là một binary crate riêng.
- Cargo truyền các file crate root cho `rustc` để build.

```text
my-project/
├── Cargo.toml
└── src/
    ├── main.rs        # binary crate: my-project
    ├── lib.rs         # library crate: my-project
    └── bin/
        ├── server.rs  # binary crate: server
        └── client.rs  # binary crate: client
```

**Ghi nhớ:** package chứa crate, crate là một cây module.

## 7.2. Module: kiểm soát phạm vi và quyền riêng tư

Module gom code liên quan lại với nhau và quyết định phần nào là public, phần nào là private. Mục này giới thiệu bảng quy tắc tóm tắt, sau đó đi vào module tree.

### Bảng quy tắc nhanh (Modules Cheat Sheet)

- **Bắt đầu từ crate root**: trình biên dịch đọc crate root trước (thường là `src/lib.rs` hoặc `src/main.rs`).
- **Khai báo module**: trong crate root, `mod garden;` khai báo module `garden`. Trình biên dịch tìm code của nó ở ba nơi: inline trong cặp `{}` thay cho dấu `;`, file `src/garden.rs`, hoặc file `src/garden/mod.rs`.
- **Khai báo submodule**: trong file không phải crate root, ví dụ `mod vegetables;` trong `src/garden.rs`. Code được tìm trong thư mục mang tên module cha: inline, `src/garden/vegetables.rs` hoặc `src/garden/vegetables/mod.rs`.
- **Path tới code trong module**: khi module đã thuộc crate, bạn tham chiếu tới code của nó từ bất kỳ đâu trong crate, miễn là quy tắc riêng tư cho phép. Ví dụ `crate::garden::vegetables::Asparagus`.
- **Private và public**: code trong module mặc định private đối với các module cha. Dùng `pub mod` để công khai module, và `pub` trước từng item để công khai item bên trong.
- **Từ khóa `use`**: tạo lối tắt trong một scope. Sau `use crate::garden::vegetables::Asparagus;` bạn chỉ cần viết `Asparagus`.

Ví dụ binary crate `backyard`:

```text
backyard
├── Cargo.lock
├── Cargo.toml
└── src
    ├── garden
    │   └── vegetables.rs
    ├── garden.rs
    └── main.rs
```

`src/main.rs`:

```rust
use crate::garden::vegetables::Asparagus;

pub mod garden;

fn main() {
    let plant = Asparagus {};
    println!("I'm growing {plant:?}!");
}
```

`src/garden.rs`:

```rust
pub mod vegetables;
```

`src/garden/vegetables.rs`:

```rust
#[derive(Debug)]
pub struct Asparagus {}
```

Dòng `pub mod garden;` bảo trình biên dịch nạp code từ `src/garden.rs`, và `pub mod vegetables;` trong đó nạp tiếp `src/garden/vegetables.rs`.

### Gom code liên quan vào module

Module giúp tổ chức code trong một crate cho dễ đọc, dễ tái sử dụng, đồng thời kiểm soát quyền riêng tư: code trong module mặc định là private, tức là chi tiết nội bộ không dành cho bên ngoài dùng. Bạn chọn công khai module và item nào thì code bên ngoài mới dùng và phụ thuộc vào được.

Ví dụ xuyên suốt chương là thư viện `restaurant` (tạo bằng `cargo new restaurant --lib`). Nhà hàng chia thành *front of house* (nơi khách ngồi: đón khách, nhận order, thanh toán) và *back of house* (bếp, rửa bát, quản lý). Ta mô hình hóa bằng module lồng nhau, để thân hàm trống vì đang tập trung vào cách tổ chức:

```rust
// src/lib.rs
mod front_of_house {
    mod hosting {
        fn add_to_waitlist() {}

        fn seat_at_table() {}
    }

    mod serving {
        fn take_order() {}

        fn serve_order() {}

        fn take_payment() {}
    }
}
```

Module dùng `mod` kèm tên, thân module nằm trong `{}`. Module có thể chứa module khác và các item như struct, enum, hằng số, trait và function.

### Module tree

`src/main.rs` và `src/lib.rs` được gọi là crate root vì nội dung của chúng tạo thành một module tên `crate` ở gốc của cấu trúc module, gọi là **module tree**:

```text
crate
 └── front_of_house
     ├── hosting
     │   ├── add_to_waitlist
     │   └── seat_at_table
     └── serving
         ├── take_order
         ├── serve_order
         └── take_payment
```

Thuật ngữ trong cây: `hosting` nằm trong `front_of_house` nên `hosting` là **module con** (child) của `front_of_house`, còn `front_of_house` là **module cha** (parent). `hosting` và `serving` cùng nằm trong một module nên là **anh em** (sibling). Cây module giống cây thư mục: bạn cần đường dẫn để tìm đúng module, và đó là chủ đề của mục 7.3.

## 7.3. Path để gọi một item trong module tree

Path hoạt động như đường dẫn trong hệ thống file: muốn gọi một function, bạn phải biết path của nó. Path có hai dạng, đều gồm các identifier nối nhau bằng `::`:

|  | Absolute path (tuyệt đối) | Relative path (tương đối) |
| --- | --- | --- |
| Điểm bắt đầu | Gốc crate | Module hiện tại |
| Với code trong crate hiện tại | Bắt đầu bằng `crate` | Bắt đầu bằng `self`, `super` hoặc một tên nằm trong module hiện tại |
| Với code của crate ngoài | Bắt đầu bằng tên crate (ví dụ `std`, `rand`) | Không áp dụng |
| Tương tự trong hệ thống file | `/front_of_house/hosting/add_to_waitlist` | `front_of_house/hosting/add_to_waitlist` |

Ví dụ gọi `add_to_waitlist` từ `eat_at_restaurant` nằm ở crate root:

```rust
mod front_of_house {
    mod hosting {
        fn add_to_waitlist() {}
    }
}

pub fn eat_at_restaurant() {
    // Absolute path
    crate::front_of_house::hosting::add_to_waitlist();

    // Relative path
    front_of_house::hosting::add_to_waitlist();
}
```

Đoạn này có path đúng nhưng chưa biên dịch được vì vấn đề quyền riêng tư (xem bên dưới).

### Nên chọn absolute hay relative?

Tùy dự án, và tùy bạn nhiều khả năng sẽ di chuyển định nghĩa cùng hay tách rời với code gọi nó. Nếu chuyển `front_of_house` và `eat_at_restaurant` vào chung một module mới, absolute path phải sửa còn relative path vẫn đúng. Nếu chỉ chuyển `eat_at_restaurant` đi nơi khác, absolute path vẫn đúng còn relative path phải sửa. Sách khuyên ưu tiên absolute path, vì định nghĩa và nơi gọi thường được di chuyển độc lập với nhau.

### Quyền riêng tư và từ khóa `pub`

Trong Rust, mọi item (function, method, struct, enum, module, hằng số) mặc định là private đối với module cha. Hai quy tắc quan trọng:

- Code ở module cha **không** dùng được item private bên trong module con.
- Code ở module con **có** dùng được item của các module tổ tiên, vì module con giấu chi tiết bên trong nhưng nhìn thấy ngữ cảnh nơi nó được định nghĩa.

Hãy hình dung phòng làm việc phía sau của nhà hàng: khách không vào được, còn người quản lý thấy và làm được mọi thứ trong nhà hàng. Mặc định giấu chi tiết bên trong giúp bạn biết phần nào có thể đổi mà không phá code bên ngoài.

Ví dụ trên được sửa qua ba bước, mỗi bước là một thông báo lỗi của trình biên dịch:

| Bước | Code | Kết quả |
| --- | --- | --- |
| 1 | `mod hosting` và `fn add_to_waitlist` đều private | Lỗi: module `hosting` is private |
| 2 | Thêm `pub` vào `mod hosting` | Lỗi: function `add_to_waitlist` is private |
| 3 | Thêm `pub` vào cả `fn add_to_waitlist` | Biên dịch được |

Điểm cần nhớ từ bước 2: `pub` trên module chỉ cho phép code ở các module tổ tiên **tham chiếu tới module đó**, chứ không mở nội dung bên trong. Muốn dùng item nào thì item đó cũng phải `pub`.

```rust
mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

pub fn eat_at_restaurant() {
    // Absolute path
    crate::front_of_house::hosting::add_to_waitlist();

    // Relative path
    front_of_house::hosting::add_to_waitlist();
}
```

Vì sao `front_of_house` không cần `pub`? Vì `eat_at_restaurant` và `front_of_house` là anh em (cùng nằm trong crate root), nên code vẫn tham chiếu được `front_of_house`. Từ đó đi xuống, `hosting` và `add_to_waitlist` cần `pub` vì ta đang truy cập vào bên trong module.

Nếu bạn chia sẻ library crate, API public là hợp đồng giữa bạn và người dùng crate. Việc quản lý thay đổi API nằm ngoài phạm vi sách, bạn có thể xem Rust API Guidelines.

### Package có cả binary và library

Một package có thể có cả `src/main.rs` và `src/lib.rs`, cả hai mang tên package. Thông lệ là để binary crate chỉ chứa đủ code để khởi chạy và gọi vào library crate. Định nghĩa module tree trong `src/lib.rs`, rồi binary crate dùng các item public bằng cách bắt đầu path với tên package. Binary crate khi đó là một người dùng của library crate giống như crate bên ngoài, chỉ dùng được API public, nên bạn vừa là tác giả vừa là người dùng và dễ thiết kế API tốt hơn.

### Bắt đầu relative path bằng `super`

`super` ở đầu path nghĩa là đi lên module cha, giống `..` trong đường dẫn thư mục. Dùng `super` khi biết item nằm ở module cha và hai bên có khả năng được di chuyển cùng nhau, nhờ vậy cần sửa ít chỗ hơn khi tổ chức lại cây module.

```rust
fn deliver_order() {}

mod back_of_house {
    fn fix_incorrect_order() {
        cook_order();
        super::deliver_order();
    }

    fn cook_order() {}
}
```

Ở đây `super` đưa ta từ `back_of_house` lên module cha là `crate`, nơi định nghĩa `deliver_order`.

### Struct và enum public

**Struct**: `pub struct` chỉ công khai struct, còn các field vẫn private. Bạn quyết định từng field có `pub` hay không.

```rust
mod back_of_house {
    pub struct Breakfast {
        pub toast: String,
        seasonal_fruit: String,
    }

    impl Breakfast {
        pub fn summer(toast: &str) -> Breakfast {
            Breakfast {
                toast: String::from(toast),
                seasonal_fruit: String::from("peaches"),
            }
        }
    }
}

pub fn eat_at_restaurant() {
    let mut meal = back_of_house::Breakfast::summer("Rye");
    meal.toast = String::from("Wheat"); // OK: field public
    // meal.seasonal_fruit = String::from("blueberries"); // Lỗi: field private
}
```

Vì `Breakfast` có field private, struct phải cung cấp một hàm khởi tạo public (ở đây là `summer`). Nếu không, bên ngoài module không tạo được instance vì không gán được giá trị cho `seasonal_fruit`.

**Enum**: `pub enum` làm **tất cả variant** public, chỉ cần `pub` trước `enum`.

```rust
mod back_of_house {
    pub enum Appetizer {
        Soup,
        Salad,
    }
}

pub fn eat_at_restaurant() {
    let order1 = back_of_house::Appetizer::Soup;
    let order2 = back_of_house::Appetizer::Salad;
}
```

Lý do khác biệt: enum không hữu ích nếu variant bị giấu, còn struct thường vẫn hữu ích khi field private.

## 7.4. Đưa path vào scope bằng `use`

`use` tạo một lối tắt tới path, để bạn không phải viết đầy đủ `front_of_house::hosting::...` mỗi lần gọi. Nó giống việc tạo symbolic link trong hệ thống file: sau khi `use`, tên ngắn trở thành tên hợp lệ trong scope đó. Path được đưa vào bằng `use` vẫn bị kiểm tra quyền riêng tư như mọi path khác.

```rust
mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

use crate::front_of_house::hosting;

pub fn eat_at_restaurant() {
    hosting::add_to_waitlist();
}
```

### `use` chỉ có hiệu lực trong scope chứa nó

Nếu chuyển `eat_at_restaurant` vào module con `customer`, đó là scope khác với dòng `use` ở crate root, nên code không biên dịch được (lỗi không tìm thấy `hosting`, kèm cảnh báo `use` không được dùng):

```rust
mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

use crate::front_of_house::hosting;

mod customer {
    pub fn eat_at_restaurant() {
        hosting::add_to_waitlist(); // Lỗi: scope này không có `hosting`
    }
}
```

Có hai cách sửa: chuyển `use` vào trong module `customer`, hoặc ở module con tham chiếu lối tắt của module cha bằng `super::hosting`.

### Cách viết `use` theo thông lệ (idiomatic)

| Loại item | Cách import thông lệ | Ví dụ |
| --- | --- | --- |
| Function | Import **module cha**, rồi gọi `module::function()` | `use crate::front_of_house::hosting;` rồi `hosting::add_to_waitlist();` |
| Struct, enum và item khác | Import **path đầy đủ** tới item | `use std::collections::HashMap;` |
| Hai item cùng tên | Import module cha của từng item (hoặc dùng `as`) | `use std::fmt;` và `use std::io;` |

Import module cha khi gọi function cho thấy rõ function không được định nghĩa cục bộ mà vẫn tránh lặp path dài. Viết `use crate::front_of_house::hosting::add_to_waitlist;` chạy được nhưng không nên, vì đọc code không biết `add_to_waitlist` từ đâu ra. Sách nói rõ thông lệ cho struct và enum không có lý do kỹ thuật mạnh, chỉ là quy ước đã hình thành trong cộng đồng.

```rust
use std::collections::HashMap;

fn main() {
    let mut map = HashMap::new();
    map.insert(1, 2);
}
```

Ngoại lệ là khi hai item cùng tên, vì Rust không cho hai tên giống nhau trong cùng scope. Import module cha để phân biệt:

```rust
use std::fmt;
use std::io;

fn function1() -> fmt::Result {
    // --snip--
    Ok(())
}

fn function2() -> io::Result<()> {
    // --snip--
    Ok(())
}
```

### Đặt tên mới bằng `as`

Cách thứ hai để giải quyết trùng tên là đặt alias sau path:

```rust
use std::fmt::Result;
use std::io::Result as IoResult;

fn function1() -> Result {
    // --snip--
    Ok(())
}

fn function2() -> IoResult<()> {
    // --snip--
    Ok(())
}
```

Cả hai cách (import module cha hoặc dùng `as`) đều là thông lệ, bạn chọn tùy ý.

### Re-export bằng `pub use`

Tên được đưa vào scope bằng `use` là private đối với scope đó. Kết hợp `pub use` thì tên còn được công khai để code bên ngoài dùng như thể nó được định nghĩa ngay tại scope đó. Kỹ thuật này gọi là **re-export**.

```rust
mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

pub use crate::front_of_house::hosting;

pub fn eat_at_restaurant() {
    hosting::add_to_waitlist();
}
```

Trước khi re-export, code ngoài phải gọi `restaurant::front_of_house::hosting::add_to_waitlist()` (và `front_of_house` phải là `pub`). Sau khi re-export, họ gọi `restaurant::hosting::add_to_waitlist()`.

Re-export hữu ích khi cấu trúc nội bộ khác cách người dùng nghĩ về lĩnh vực đó. Người vận hành nhà hàng nghĩ theo front/back of house, còn khách hàng thì không. Với `pub use`, bạn viết code theo một cấu trúc nhưng công khai một cấu trúc khác.

### Dùng package bên ngoài

Để dùng một package từ [crates.io](https://crates.io/) (ví dụ `rand`) bạn làm hai bước:

1. Thêm vào `Cargo.toml`, ví dụ `rand = "0.10.1"`. Cargo sẽ tải package và các dependency của nó.
2. Dùng `use` bắt đầu bằng tên crate, ví dụ `use rand::prelude::*;`.

Thư viện chuẩn `std` cũng là một crate bên ngoài package của bạn. Vì đi kèm ngôn ngữ nên không cần thêm vào `Cargo.toml`, nhưng vẫn phải `use` để đưa item vào scope. Đây là absolute path bắt đầu bằng `std`:

```rust
use std::collections::HashMap;
```

### Nested path để gọn danh sách `use`

Khi dùng nhiều item từ cùng một crate hoặc module, bạn viết phần path chung, rồi `::`, rồi liệt kê phần khác nhau trong `{}`:

```rust
// Thay vì:
use std::cmp::Ordering;
use std::io;

// Viết:
use std::{cmp::Ordering, io};
```

Nested path dùng được ở bất kỳ cấp nào của path. Khi một path là phần con của path kia, dùng `self`:

```rust
// Thay vì:
use std::io;
use std::io::Write;

// Viết (đưa cả `std::io` và `std::io::Write` vào scope):
use std::io::{self, Write};
```

### Glob operator `*`

```rust
use std::collections::*;
```

Câu lệnh này đưa mọi item public của `std::collections` vào scope. Hãy cẩn thận khi dùng glob:

- Khó biết một tên đang có trong scope là từ đâu ra.
- Nếu dependency thêm một định nghĩa trùng tên với định nghĩa của bạn ở cùng scope, bạn có thể gặp lỗi biên dịch khi nâng cấp dependency.

Glob thường dùng trong module `tests` để đưa mọi thứ cần kiểm thử vào scope (chương 11), và đôi khi trong prelude pattern.

## 7.5. Tách module ra các file riêng

Khi module lớn dần, bạn chuyển định nghĩa của nó sang file riêng cho dễ điều hướng. Cách làm giống nhau với crate root `src/lib.rs` và `src/main.rs`. Cấu trúc module tree không đổi, nên code gọi `eat_at_restaurant` không cần sửa gì.

### Bước 1: tách module `front_of_house`

Trong `src/lib.rs`, xóa phần thân trong `{}` của `front_of_house`, chỉ để lại khai báo `mod front_of_house;`:

```rust
// src/lib.rs
mod front_of_house;

pub use crate::front_of_house::hosting;

pub fn eat_at_restaurant() {
    hosting::add_to_waitlist();
}
```

Rồi đặt phần thân đó vào `src/front_of_house.rs`:

```rust
// src/front_of_house.rs
pub mod hosting {
    pub fn add_to_waitlist() {}
}
```

Trình biên dịch biết tìm file này vì gặp khai báo `mod front_of_house;` ở crate root. Lưu ý: bạn chỉ cần nạp một file bằng `mod` **một lần** trong module tree. Sau khi trình biên dịch biết file thuộc dự án và đặt ở đâu trong cây, các file khác tham chiếu code đó qua path như đã học ở mục 7.3.

### Bước 2: tách module con `hosting`

`hosting` là con của `front_of_house`, không phải con của crate root, nên file của nó nằm trong một thư mục đặt theo tên module tổ tiên là `src/front_of_house/`.

```rust
// src/front_of_house.rs
pub mod hosting;
```

```rust
// src/front_of_house/hosting.rs
pub fn add_to_waitlist() {}
```

```text
src/
├── lib.rs
├── front_of_house.rs
└── front_of_house/
    └── hosting.rs
```

Nếu đặt `hosting.rs` trực tiếp trong `src/`, trình biên dịch sẽ hiểu nó là module `hosting` khai báo ở crate root, không phải con của `front_of_house`. Cây thư mục và file luôn phản ánh cây module.

### Đường dẫn file thay thế (`mod.rs`)

Rust vẫn hỗ trợ kiểu đặt file cũ hơn:

| Module | Kiểu hiện nay (khuyến nghị) | Kiểu cũ (vẫn được hỗ trợ) |
| --- | --- | --- |
| `front_of_house` ở crate root | `src/front_of_house.rs` | `src/front_of_house/mod.rs` |
| `hosting` con của `front_of_house` | `src/front_of_house/hosting.rs` | `src/front_of_house/hosting/mod.rs` |

- Dùng cả hai kiểu cho **cùng một** module sẽ gây lỗi biên dịch.
- Dùng kiểu khác nhau cho **các module khác nhau** trong cùng dự án thì được phép, nhưng dễ gây rối cho người đọc.
- Nhược điểm của kiểu `mod.rs`: dự án có thể có rất nhiều file cùng tên `mod.rs`, khó phân biệt khi mở cùng lúc trong editor.

### `mod` không phải lệnh include

| `mod` | `use` |
| --- | --- |
| Khai báo module, đưa nó vào module tree | Tạo lối tắt cho một path trong scope hiện tại |
| `mod database;` báo trình biên dịch tìm code ở file cùng tên | `use crate::database;` không ảnh hưởng đến việc file nào được biên dịch |
| Khai báo **một lần**, đúng chỗ trong cây | Dùng bao nhiêu lần cũng được |

Dòng `pub use crate::front_of_house::hosting;` ở `src/lib.rs` không đổi sau khi tách file. `mod` khai báo module và Rust tìm code trong file cùng tên với module. `mod` không phải phép include như ở một số ngôn ngữ khác.

## Tổng kết chương 7

Rust cho phép chia một package thành nhiều crate và một crate thành nhiều module, để item ở module này tham chiếu được item ở module khác bằng path tuyệt đối hoặc tương đối. Path có thể được đưa vào scope bằng `use` để viết ngắn hơn. Code trong module mặc định là private, và bạn công khai nó bằng `pub`.

### Ví dụ tổng hợp (biên dịch được)

Ứng dụng quản lý sản phẩm, đặt file theo kiểu hiện nay:

```text
src/
├── main.rs
├── product.rs
├── services.rs
└── services/
    └── product_service.rs
```

```rust
// src/product.rs
pub struct Product {
    pub name: String,
    pub price: f64,
}
```

```rust
// src/services.rs
pub mod product_service;
```

```rust
// src/services/product_service.rs
use crate::product::Product;

pub fn print_product(product: &Product) {
    println!("{} - {}", product.name, product.price);
}
```

```rust
// src/main.rs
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

Kết quả: `Laptop - 1500`.

Một vài điểm đáng chú ý trong ví dụ:

- `main.rs` là crate root nên khai báo `mod product;` và `mod services;` đúng một lần. Các file khác không khai báo lại, chỉ dùng path.
- `product_service.rs` dùng được `crate::product::Product` dù `product` là module private ở crate root, vì nó nằm bên dưới crate root (module con thấy được item của tổ tiên).
- Nếu thích kiểu cũ, thay `services.rs` bằng `services/mod.rs`; không dùng cả hai.

### Kiểm tra lại bản thân

Sau chương này bạn cần giải thích được:

- Package, crate, module khác nhau thế nào; crate root là gì và Cargo tìm nó ra sao.
- Vì sao `pub mod` chưa đủ để gọi một function bên trong, và vì sao module con thấy được item của module cha còn ngược lại thì không.
- Absolute path và relative path khác nhau thế nào, và khi nào dùng `super`.
- `pub struct` và `pub enum` khác nhau ở chỗ nào, và vì sao struct có field private cần hàm khởi tạo public.
- Thông lệ import: module cha cho function, path đầy đủ cho struct và enum, `as` khi trùng tên.
- `use` chỉ có hiệu lực trong scope của nó; `pub use` re-export; glob có rủi ro gì.
- `mod` khác `use` thế nào, và vì sao `mod` không phải lệnh include.

### Kiến thức mở rộng (ngoài chương 7)

Các dạng giới hạn phạm vi truy cập sau không nằm trong các trang chương 7 của sách, mà thuộc phần Visibility and Privacy của Rust Reference (bạn nên đối chiếu thêm khi dùng):

| Cú pháp | Phạm vi truy cập |
| --- | --- |
| Không có `pub` | Module hiện tại và các module con của nó |
| `pub(super)` | Module cha, bao gồm mọi module nằm trong module cha đó |
| `pub(crate)` | Toàn bộ crate hiện tại |
| `pub` | Công khai, miễn là path tới nó truy cập được |

Nếu bạn quen .NET: module gần với namespace kết hợp access modifier. Đừng đồng nhất nó với một tầng như Controller, Service hay Repository; việc phân lớp là quyết định kiến trúc của bạn, còn module chỉ là công cụ để thể hiện nó.

### Nguồn

Nội dung được đối chiếu với các trang gốc của *The Rust Programming Language* (đọc ngày 21/12/2026):

- [Packages, Crates, and Modules](https://doc.rust-lang.org/stable/book/ch07-00-managing-growing-projects-with-packages-crates-and-modules.html)
- [Packages and Crates](https://doc.rust-lang.org/stable/book/ch07-01-packages-and-crates.html)
- [Control Scope and Privacy with Modules](https://doc.rust-lang.org/stable/book/ch07-02-defining-modules-to-control-scope-and-privacy.html)
- [Paths for Referring to an Item in the Module Tree](https://doc.rust-lang.org/stable/book/ch07-03-paths-for-referring-to-an-item-in-the-module-tree.html)
- [Bringing Paths into Scope with the use Keyword](https://doc.rust-lang.org/stable/book/ch07-04-bringing-paths-into-scope-with-the-use-keyword.html)
- [Separating Modules into Different Files](https://doc.rust-lang.org/stable/book/ch07-05-separating-modules-into-different-files.html)
