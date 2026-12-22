# **Chương 9 – Xử lý lỗi trong Rust (Error Handling)**

Chương này gồm 3 phần, tập trung vào cách Rust xử lý lỗi và quyết định khi nào nên dừng chương trình, khi nào nên cho phép chương trình tiếp tục.

**Mục tiêu cần nắm:**

- `panic!`: Xử lý lỗi không thể phục hồi.
- `Result<T, E>`: Xử lý lỗi có thể phục hồi.
- Cách lựa chọn giữa `panic!` và `Result`.
- Cách thiết kế hàm và kiểu dữ liệu để hạn chế lỗi.

# **9.1. Unrecoverable Errors with&#x20;**`panic!`

*Lỗi không thể phục hồi*

## **1.&#x20;**`panic!`**&#x20;là gì?**

Khi chương trình gặp lỗi nghiêm trọng và không thể tiếp tục một cách an toàn, Rust sử dụng macro `panic!` để dừng chương trình.

Có hai cách xảy ra `panic!`:

1. Chủ động gọi macro `panic!`.
2. Thực hiện thao tác không hợp lệ, ví dụ truy cập phần tử vượt quá giới hạn của mảng hoặc vector.

Ví dụ:

```
fn main() {
    panic!("Something went wrong!");
}
```

Kết quả: chương trình dừng và hiển thị thông báo lỗi.

## **2. Điều gì xảy ra khi&#x20;**`panic!`**?**

Mặc định, khi xảy ra `panic!`, Rust thực hiện:

1. Hiển thị thông báo lỗi.
2. Quay ngược lại các lời gọi hàm (stack unwinding).
3. Dọn dẹp dữ liệu và tài nguyên của các hàm liên quan.
4. Kết thúc chương trình.

Có hai cơ chế:

| Cơ chế    | Ý nghĩa                                                             |
| --------- | ------------------------------------------------------------------- |
| Unwinding | Quay ngược stack và dọn dẹp dữ liệu trước khi dừng.                 |
| Aborting  | Dừng chương trình ngay, không thực hiện quá trình dọn dẹp của Rust. |

Nếu muốn sử dụng `abort` thay cho `unwinding`, cấu hình trong `Cargo.toml`:

```
[profile.release]
panic = 'abort'
```

Cách này có thể giúp giảm kích thước file thực thi.

## **3. Ví dụ: Truy cập phần tử không tồn tại**

```
fn main() {
    let v = vec![1, 2, 3];

    v[99];
}
```

Vector chỉ có 3 phần tử, nhưng chương trình truy cập index `99`.

Rust sẽ phát sinh `panic!`:

```
index out of bounds: the len is 3 but the index is 99
```

**Tại sao Rust lại dừng chương trình?**

Vì không tồn tại phần tử tương ứng để trả về. Nếu tiếp tục truy cập vùng nhớ không hợp lệ, chương trình có thể gặp lỗi nghiêm trọng hoặc vấn đề bảo mật.

Rust chủ động dừng thay vì cho phép truy cập vùng nhớ không hợp lệ.

## **4. Debug lỗi bằng Backtrace**

Khi xảy ra `panic!`, Rust cho phép xem Backtrace để xác định nguyên nhân.

Chạy chương trình:

```
RUST_BACKTRACE=1 cargo run
```

Backtrace hiển thị danh sách các hàm đã được gọi trước khi xảy ra lỗi.

Cách đọc:

- Bắt đầu từ đầu danh sách.
- Tìm vị trí đầu tiên thuộc code do mình viết.
- Kiểm tra vị trí đó để tìm nguyên nhân gây lỗi.

**Lưu ý:** Backtrace giúp tìm vị trí lỗi, nhưng vẫn cần kiểm tra dữ liệu và logic dẫn đến lỗi đó.

**Kết luận 9.1:** Dùng `panic!` khi chương trình rơi vào trạng thái không thể tiếp tục một cách an toàn. Rust cung cấp cơ chế này để tránh tiếp tục thực thi với dữ liệu hoặc trạng thái không hợp lệ.

# **9.2. Recoverable Errors with&#x20;**`Result`

*Lỗi có thể phục hồi*

## **1.&#x20;**`Result`**&#x20;là gì?**

Không phải lỗi nào cũng nghiêm trọng đến mức phải dừng chương trình.

Ví dụ:

- Mở file nhưng file không tồn tại.
- Không có quyền truy cập file.
- Đọc file thất bại.

Trong những trường hợp này, chương trình có thể xử lý lỗi và tiếp tục hoạt động.

Rust sử dụng enum `Result<T, E>`:

```
enum Result<T, E> {
    Ok(T),
    Err(E),
}
```

Ý nghĩa:

| Thành phần | Ý nghĩa                                    |
| ---------- | ------------------------------------------ |
| `Ok(T)`    | Thực hiện thành công, chứa dữ liệu trả về. |
| `Err(E)`   | Thực hiện thất bại, chứa thông tin lỗi.    |
| `T`        | Kiểu dữ liệu khi thành công.               |
| `E`        | Kiểu dữ liệu khi thất bại.                 |

Ví dụ:

```
use std::fs::File;

fn main() {
    let result = File::open("hello.txt");
}
```

`File::open()` trả về `Result`:

- Nếu mở file thành công: `Ok(file)`.
- Nếu mở thất bại: `Err(error)`.

## **2. Xử lý&#x20;**`Result`**&#x20;bằng&#x20;**`match`

Ta có thể sử dụng `match` để xử lý hai trường hợp:

```
use std::fs::File;

fn main() {
    let result = File::open("hello.txt");

    let file = match result {
        Ok(file) => file,
        Err(error) => panic!("Cannot open file: {error:?}"),
    };
}
```

Giải thích:

- `Ok(file)`: Lấy file handle và tiếp tục chương trình.
- `Err(error)`: Xảy ra lỗi và gọi `panic!`.

Ở ví dụ này, chúng ta vẫn dùng `panic!` khi gặp lỗi. Tuy nhiên, `Result` cho phép xử lý lỗi linh hoạt hơn.

## **3. Xử lý từng loại lỗi khác nhau**

Không phải lỗi nào cũng cần xử lý giống nhau.

Ví dụ:

- File không tồn tại: Tạo file mới.
- Không có quyền truy cập: Báo lỗi và dừng.

```
use std::fs::File;
use std::io::ErrorKind;

fn main() {
    let file = match File::open("hello.txt") {
        Ok(file) => file,

        Err(error) => match error.kind() {
            ErrorKind::NotFound => {
                File::create("hello.txt")
                    .unwrap_or_else(|error| {
                        panic!("Cannot create file: {error:?}");
                    })
            }

            _ => {
                panic!("Cannot open file: {error:?}");
            }
        },
    };
}
```

Điểm cần nhớ:

- `error.kind()` xác định loại lỗi.
- `ErrorKind::NotFound` biểu thị file không tồn tại.
- `File::create()` tạo file mới.
- `unwrap_or_else()` cho phép chỉ định cách xử lý khi thất bại.

Như vậy, chương trình có thể phục hồi khi gặp một số loại lỗi thay vì dừng ngay lập tức.

## **4. Các phương thức&#x20;**`unwrap()`**&#x20;và&#x20;**`expect()`

Rust cung cấp hai phương thức giúp xử lý `Result` nhanh hơn.

`unwrap()`

- Nếu là `Ok`: Lấy giá trị bên trong.
- Nếu là `Err`: Tự động gọi `panic!`.

```
let file = File::open("hello.txt").unwrap();
```

`expect()`

Hoạt động tương tự `unwrap()`, nhưng cho phép tự viết thông báo lỗi.

```
let file = File::open("hello.txt")
    .expect("hello.txt must exist");
```

Khi lỗi xảy ra, thông báo sẽ chứa nội dung đã truyền vào `expect()` cùng thông tin lỗi.

| Phương thức | Thành công          | Thất bại                         |
| ----------- | ------------------- | -------------------------------- |
| `unwrap()`  | Trả về giá trị `Ok` | `panic!`                         |
| `expect()`  | Trả về giá trị `Ok` | `panic!` với thông báo tùy chỉnh |

**Lưu ý:** Trong code thực tế, nên ưu tiên `expect()` hơn `unwrap()` khi có lý do rõ ràng để tin rằng thao tác sẽ thành công. Thông báo cụ thể giúp debug dễ hơn.

## **5. Propagating Errors – Chuyển lỗi cho hàm gọi**

Thay vì xử lý lỗi ngay bên trong hàm, ta có thể trả lỗi về cho hàm gọi để nó tự quyết định cách xử lý.

Ví dụ: Hàm đọc username từ file.

```
use std::fs::File;
use std::io::{self, Read};

fn read_username_from_file() -> Result<String, io::Error> {
    let mut file = match File::open("hello.txt") {
        Ok(file) => file,
        Err(error) => return Err(error),
    };

    let mut username = String::new();

    match file.read_to_string(&mut username) {
        Ok(_) => Ok(username),
        Err(error) => Err(error),
    }
}
```

Giải thích:

- Nếu mở file thất bại: Trả `Err` về hàm gọi.
- Nếu đọc file thất bại: Trả `Err` về hàm gọi.
- Nếu thành công: Trả `Ok(username)`.

Điểm quan trọng: Hàm không tự quyết định phải làm gì khi có lỗi. Quyền quyết định thuộc về hàm gọi.

Ví dụ, hàm gọi có thể:

- Gọi `panic!`.
- Sử dụng username mặc định.
- Lấy username từ nguồn dữ liệu khác.

Đây là kỹ thuật **Error Propagation** (lan truyền lỗi).

## **6. Toán tử&#x20;**`?`**&#x20;– Cách viết ngắn gọn hơn**

Rust cung cấp toán tử `?` để thay thế nhiều đoạn `match` dùng cho việc chuyển lỗi lên hàm gọi.

Code phía trên có thể viết lại:

```
use std::fs::File;
use std::io::{self, Read};

fn read_username_from_file() -> Result<String, io::Error> {
    let mut file = File::open("hello.txt")?;

    let mut username = String::new();

    file.read_to_string(&mut username)?;

    Ok(username)
}
```

Cách hoạt động của `?`:

**Khi gặp&#x20;**`Result`

Ok(value)

Lấy giá trị bên trong `Ok` và tiếp tục chạy.

Err(error)

Trả lỗi về hàm gọi ngay lập tức, không chạy các câu lệnh phía sau.

Có thể hiểu đơn giản:

```
let file = File::open("hello.txt")?;
```

Tương đương với logic:

```
let file = match File::open("hello.txt") {
    Ok(file) => file,
    Err(error) => return Err(error),
};
```

Ngoài ra, `?` còn sử dụng trait `From` để chuyển đổi kiểu lỗi khi cần thiết.

Ví dụ: Hàm trả về một kiểu lỗi chung nhưng thao tác bên trong phát sinh nhiều kiểu lỗi khác nhau. Nếu có triển khai `From` phù hợp, `?` sẽ tự chuyển đổi lỗi.

## **7. Rút gọn code bằng cách kết hợp&#x20;**`?`

Có thể kết hợp các lời gọi hàm:

```
fn read_username_from_file() -> Result<String, std::io::Error> {
    let mut username = String::new();

    File::open("hello.txt")?
        .read_to_string(&mut username)?;

    Ok(username)
}
```

Hoặc sử dụng hàm có sẵn của thư viện chuẩn:

```
fn read_username_from_file() -> Result<String, std::io::Error> {
    std::fs::read_to_string("hello.txt")
}
```

Cách cuối cùng ngắn gọn hơn vì `read_to_string()` đã thực hiện toàn bộ quá trình mở và đọc file.

## **8. Những điều kiện khi sử dụng&#x20;**`?`

Toán tử `?` chỉ sử dụng được trong hàm có kiểu trả về tương thích với giá trị đang xử lý.

Ví dụ, đoạn code sau không hợp lệ:

```
fn main() {
    let file = File::open("hello.txt")?;
}
```

Vì `main()` mặc định trả về `()` chứ không phải `Result`.

Có thể sửa:

```
use std::error::Error;
use std::fs::File;

fn main() -> Result<(), Box<dyn Error>> {
    let file = File::open("hello.txt")?;

    Ok(())
}
```

Trong đó:

- `Box<dyn Error>` có thể chứa nhiều loại lỗi khác nhau.
- `Result<(), Box<dyn Error>>` cho phép `main()` trả về lỗi.
- `Ok(())` biểu thị chương trình kết thúc thành công.

Khi `main()` trả về `Ok(())`, chương trình có mã thoát `0`. Nếu trả về `Err`, chương trình có mã thoát khác `0`.

## **9.&#x20;**`?`**&#x20;cũng sử dụng được với&#x20;**`Option`

Ngoài `Result`, toán tử `?` còn hoạt động với `Option`.

Ví dụ:

```
fn last_char_of_first_line(text: &str) -> Option<char> {
    text.lines().next()?.chars().last()
}
```

Cách hoạt động:

- `Some(value)`: Lấy giá trị và tiếp tục.
- `None`: Trả `None` khỏi hàm ngay lập tức.

**Lưu ý quan trọng:**

| Giá trị  | Kiểu trả về của hàm           |
| -------- | ----------------------------- |
| `Result` | Phải tương thích với `Result` |
| `Option` | Phải tương thích với `Option` |

Không thể trực tiếp dùng `?` để chuyển `Result` thành `Option` hoặc ngược lại. Cần chuyển đổi tường minh bằng các phương thức như `ok()` hoặc `ok_or()`.

**Kết luận 9.2:**

- `Result<T, E>` biểu diễn kết quả thành công hoặc thất bại.
- `match` giúp xử lý từng loại lỗi.
- `unwrap()` và `expect()` là cách nhanh để lấy giá trị nhưng sẽ `panic!` nếu gặp lỗi.
- `?` giúp chuyển lỗi về hàm gọi một cách ngắn gọn.
- Nên để hàm gọi quyết định cách xử lý lỗi khi có thể.

# **9.3. To&#x20;**`panic!`**&#x20;or Not to&#x20;**`panic!`

*Khi nào nên sử dụng `panic!`?*

Đây là phần hướng dẫn cách lựa chọn giữa `panic!` và `Result` khi thiết kế chương trình.

## **1. Nguyên tắc lựa chọn**

Khi xảy ra `panic!`, chương trình không thể tiếp tục xử lý theo luồng thông thường.

Ngược lại, khi trả về `Result`, hàm gọi có thể tự quyết định cách xử lý lỗi.

**Nguyên tắc mặc định:**

> Khi viết một hàm có khả năng thất bại, nên ưu tiên trả về `Result` thay vì gọi `panic!`.

Vì `Result` mang lại sự linh hoạt cho code sử dụng hàm đó.

## **2. Khi nào có thể sử dụng&#x20;**`panic!`**?**

Có một số trường hợp sử dụng `panic!` là hợp lý.

### **Trường hợp 1: Code ví dụ, prototype và test**

- **Code ví dụ:** Không cần viết quá nhiều xử lý lỗi làm mất trọng tâm minh họa.
- **Prototype:** Chưa cần quyết định cách xử lý lỗi cuối cùng.
- **Test:** Khi một thao tác thất bại, muốn toàn bộ test thất bại.

Trong các trường hợp này, có thể dùng `unwrap()` hoặc `expect()`.

### **Trường hợp 2: Khi lập trình viên biết chắc thao tác sẽ thành công**

Ví dụ:

```
fn main() {
    use std::net::IpAddr;

    let home: IpAddr = "127.0.0.1"
        .parse()
        .expect("Hardcoded IP address should be valid");
}
```

Ở đây, chuỗi IP được viết cố định trong code và chắc chắn hợp lệ.

Vì vậy, dùng `expect()` là hợp lý.

Tuy nhiên, nếu IP được nhập từ người dùng thì phải xử lý `Result` cẩn thận vì dữ liệu có thể không hợp lệ.

## **3. Khi nào nên sử dụng&#x20;**`panic!`**?**

Rust khuyến nghị sử dụng `panic!` khi chương trình có nguy cơ rơi vào trạng thái không hợp lệ (Bad State).

Một trạng thái được xem là không hợp lệ khi các giả định, cam kết hoặc điều kiện bất biến (Invariant) của chương trình bị phá vỡ.

Ví dụ:

- Nhận dữ liệu không hợp lệ.
- Nhận các giá trị mâu thuẫn nhau.
- Thiếu dữ liệu bắt buộc.

Đặc biệt, nên cân nhắc `panic!` khi có các điều kiện sau:

1. Lỗi xảy ra bất ngờ, không phải tình huống thường xuyên.
2. Code phía sau phụ thuộc vào việc trạng thái hiện tại phải hợp lệ.
3. Không có cách biểu diễn hoặc kiểm soát trạng thái lỗi phù hợp bằng hệ thống kiểu dữ liệu.

### **Ví dụ: Vi phạm điều kiện của hàm**

Giả sử một hàm yêu cầu giá trị đầu vào phải nằm trong khoảng 1–100.

Nếu nhận giá trị ngoài phạm vi, chương trình có thể gọi `panic!` để báo rằng bên gọi đã vi phạm điều kiện của hàm.

Tuy nhiên, nếu dữ liệu không hợp lệ là tình huống có thể xảy ra bình thường, chẳng hạn người dùng nhập sai, nên trả về `Result` để bên gọi xử lý.

### **Lỗi có thể ảnh hưởng đến bảo mật**

Nếu tiếp tục xử lý dữ liệu không hợp lệ có thể gây ra vấn đề bảo mật hoặc hành vi nguy hiểm, cần kiểm tra và ngăn chương trình tiếp tục trong trạng thái đó.

Đây cũng là lý do Rust gọi `panic!` khi truy cập index vượt quá giới hạn của vector.

## **4. Sử dụng hệ thống kiểu dữ liệu để hạn chế lỗi**

Thay vì kiểm tra dữ liệu lặp đi lặp lại trong mọi hàm, Rust khuyến khích sử dụng Type System để đảm bảo dữ liệu hợp lệ ngay từ đầu.

Ví dụ:

- Dùng `String` thay vì `Option<String>` khi giá trị bắt buộc phải tồn tại.
- Dùng `u32` thay vì `i32` khi giá trị không được âm.

Nhờ vậy, compiler có thể phát hiện một số lỗi ngay khi biên dịch, thay vì phải kiểm tra lúc chương trình chạy.

## **5. Custom Types for Validation – Tạo kiểu dữ liệu riêng để kiểm tra**

Đây là cách quan trọng để đảm bảo dữ liệu luôn hợp lệ.

Ví dụ: Một trò chơi yêu cầu người dùng nhập số từ 1 đến 100.

Thay vì kiểm tra phạm vi ở mọi nơi, ta tạo một kiểu dữ liệu riêng tên `Guess`.

```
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

    pub fn value(&self) -> i32 {
        self.value
    }
}
```

Giải thích:

- `Guess` là kiểu dữ liệu riêng.
- `value` lưu giá trị số.
- `new()` kiểm tra giá trị trước khi tạo đối tượng.
- Nếu giá trị ngoài khoảng 1–100, gọi `panic!`.
- `value()` cho phép lấy giá trị đã được kiểm tra.

**Tại sao&#x20;**`value`**&#x20;phải là private?**

Nếu cho phép bên ngoài truy cập và sửa trực tiếp `value`, người dùng có thể tạo ra một `Guess` không hợp lệ.

Bằng cách giữ `value` private, bên ngoài bắt buộc phải sử dụng `Guess::new()` để tạo đối tượng.

Nhờ vậy, mọi đối tượng `Guess` được tạo thành công đều đảm bảo giá trị nằm trong khoảng 1–100.

Các hàm sử dụng `Guess` không cần kiểm tra lại điều kiện này.

## **6. Tổng kết chương 9.3**

- Ưu tiên `Result` khi lỗi có thể xảy ra trong hoạt động bình thường.
- Dùng `panic!` khi chương trình vi phạm điều kiện quan trọng và không thể tiếp tục an toàn.
- Có thể dùng `unwrap()` hoặc `expect()` trong test, prototype hoặc khi chắc chắn thao tác sẽ thành công.
- Tận dụng Type System và Custom Types để đảm bảo dữ liệu hợp lệ ngay từ đầu.
- Tài liệu API cần mô tả những trường hợp hàm có thể `panic!`.

# **Tổng kết toàn bộ chương 9**

Đây là những kiến thức quan trọng nhất cần nhớ:

## **1. So sánh&#x20;**`panic!`**&#x20;và&#x20;**`Result`

| Tiêu chí           | `panic!`                         | `Result`                      |
| ------------------ | -------------------------------- | ----------------------------- |
| Mục đích           | Báo lỗi nghiêm trọng             | Biểu diễn thành công/thất bại |
| Khi lỗi            | Dừng luồng thực thi thông thường | Trả lỗi cho bên gọi           |
| Phục hồi           | Không phục hồi trực tiếp         | Có thể phục hồi               |
| Cách sử dụng       | `panic!("error")`                | `Result<T, E>`                |
| Trường hợp phù hợp | Trạng thái không an toàn         | Lỗi có thể dự kiến và xử lý   |

## **2. Các cú pháp cần thuộc**

| Cú pháp            | Công dụng                                         |
| ------------------ | ------------------------------------------------- |
| `panic!()`         | Dừng chương trình do lỗi nghiêm trọng             |
| `Result<T, E>`     | Biểu diễn kết quả thành công hoặc thất bại        |
| `Ok(value)`        | Trường hợp thành công                             |
| `Err(error)`       | Trường hợp thất bại                               |
| `match`            | Xử lý từng trường hợp                             |
| `unwrap()`         | Lấy giá trị hoặc `panic!`                         |
| `expect()`         | Giống `unwrap()` nhưng có thông báo riêng         |
| `unwrap_or_else()` | Tự định nghĩa cách xử lý khi lỗi                  |
| `?`                | Lấy giá trị thành công hoặc chuyển lỗi về hàm gọi |
| `RUST_BACKTRACE=1` | Hiển thị Backtrace khi `panic!`                   |

## **3. Sơ đồ tư duy xử lý lỗi**

**Một thao tác có thể xảy ra lỗi**

**Lỗi có thể phục hồi hoặc là tình huống dự kiến?**

Có

`Result<T, E>`

Xử lý bằng match hoặc ?

Không

`panic!`

Dừng khi trạng thái không an toàn

**Điều quan trọng nhất cần hiểu:**

Rust không chỉ cung cấp cách thông báo lỗi mà còn khuyến khích thiết kế chương trình sao cho lỗi được xử lý rõ ràng, dữ liệu hợp lệ và các hàm có trách nhiệm phù hợp.

Tài liệu gốc:

- [9.1 – Unrecoverable Errors with panic!](https://doc.rust-lang.org/stable/book/ch09-01-unrecoverable-errors-with-panic.html?utm_source=chatgpt.com)
- [9.2 – Recoverable Errors with Result](https://doc.rust-lang.org/stable/book/ch09-02-recoverable-errors-with-result.html?utm_source=chatgpt.com)
- [9.3 – To panic! or Not to panic!](https://doc.rust-lang.org/stable/book/ch09-03-to-panic-or-not-to-panic.html?utm_source=chatgpt.com)
