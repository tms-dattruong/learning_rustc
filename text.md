# **The Rust Programming Language – Bản dịch tiếng Việt**

Bắt đầu từ phần giới thiệu và Chương 1 của sách chính thức *The Rust Programming Language*.

Bản dịch tuân theo nguyên tắc: đầy đủ nội dung, giữ nguyên cấu trúc, thuật ngữ kỹ thuật nhất quán và không tự ý lược bỏ ví dụ.

Tác giả: Steve Klabnik, Carol Nichols và Chris Krycho, cùng cộng đồng Rust.

# **PHẦN GIỚI THIỆU (INTRODUCTION)**

## **Rust là gì?**

Rust là một ngôn ngữ lập trình giúp mọi người xây dựng phần mềm đáng tin cậy và hiệu quả.

Rust có tốc độ và khả năng kiểm soát tài nguyên ở mức thấp tương tự C và C++, nhưng đồng thời cung cấp các tính năng cấp cao giúp lập trình viên có thể viết code an toàn và dễ bảo trì hơn.

Rust đặc biệt chú trọng đến ba yếu tố:

- **Hiệu năng (Performance):** Rust tạo ra các chương trình có hiệu năng cao, phù hợp với những ứng dụng yêu cầu tốc độ xử lý và sử dụng tài nguyên hiệu quả.
- **Độ tin cậy (Reliability):** Hệ thống kiểu dữ liệu (Type System) và mô hình quyền sở hữu (Ownership System) giúp phát hiện nhiều lỗi ngay trong quá trình biên dịch.
- **Năng suất (Productivity):** Rust cung cấp các công cụ phát triển hiện đại, tài liệu phong phú và hệ sinh thái thư viện hỗ trợ lập trình viên.

Một trong những điểm nổi bật của Rust là khả năng đảm bảo an toàn bộ nhớ (Memory Safety) mà không cần sử dụng bộ thu gom rác (Garbage Collector).

Điều này giúp Rust trở thành lựa chọn phù hợp cho nhiều lĩnh vực, từ hệ điều hành, trình duyệt web, công cụ dòng lệnh đến các dịch vụ backend.

## **Ai nên học Rust?**

Rust phù hợp với nhiều đối tượng lập trình viên:

- Người mới bắt đầu học lập trình và muốn xây dựng nền tảng vững chắc.
- Lập trình viên đã có kinh nghiệm với các ngôn ngữ khác và muốn tìm hiểu một cách tiếp cận mới về quản lý bộ nhớ.
- Những người phát triển phần mềm hệ thống (Systems Programming).
- Những người muốn xây dựng ứng dụng có hiệu năng cao và độ an toàn lớn.

Cuốn sách này giả định rằng bạn chưa có kinh nghiệm với Rust. Tuy nhiên, các ví dụ cũng sẽ hữu ích đối với những lập trình viên đã có kinh nghiệm.

## **Cuốn sách này hướng dẫn những gì?**

Cuốn sách sẽ giúp bạn:

1. Cài đặt môi trường phát triển Rust.
2. Viết chương trình Rust đầu tiên.
3. Tìm hiểu các khái niệm cơ bản của ngôn ngữ.
4. Hiểu sâu về Ownership, Borrowing và Lifetimes.
5. Làm việc với cấu trúc dữ liệu, xử lý lỗi và quản lý dự án.
6. Viết chương trình đồng thời (Concurrent Programming).
7. Tìm hiểu các tính năng nâng cao của Rust.
8. Xây dựng một Web Server đa luồng ở phần dự án cuối sách.

# **CHƯƠNG 1: BẮT ĐẦU VỚI RUST (GETTING STARTED)**

## **1.1. Cài đặt Rust (Installation)**

Bước đầu tiên là cài đặt Rust. Chúng ta sẽ tải Rust thông qua `rustup` – một công cụ dòng lệnh dùng để quản lý các phiên bản Rust và những công cụ liên quan.

Bạn cần có kết nối Internet để tải xuống.

**Lưu ý:** Nếu vì lý do nào đó bạn không muốn sử dụng `rustup`, hãy tham khảo trang [Other Rust Installation Methods](https://forge.rust-lang.org/infra/other-installation-methods.html?utm_source=chatgpt.com) để tìm hiểu các phương pháp cài đặt khác.

Các bước dưới đây sẽ cài đặt phiên bản ổn định mới nhất của trình biên dịch Rust (Rust Compiler).

Rust có cam kết về tính ổn định (Stability Guarantees). Điều này đảm bảo rằng các ví dụ trong sách đã biên dịch thành công sẽ tiếp tục biên dịch được với những phiên bản Rust mới hơn.

Tuy nhiên, kết quả đầu ra có thể khác đôi chút giữa các phiên bản, bởi Rust thường xuyên cải thiện thông báo lỗi và cảnh báo.

Nói cách khác, bất kỳ phiên bản Rust ổn định nào mới hơn được cài đặt theo các bước dưới đây đều có thể hoạt động như mong đợi khi bạn thực hành nội dung trong sách.

### **1.1.1. Quy ước ký hiệu dòng lệnh (Command Line Notation)**

Trong chương này và xuyên suốt cuốn sách, chúng ta sẽ sử dụng một số lệnh được thực thi trong Terminal.

Các quy ước được sử dụng:

- Những dòng bắt đầu bằng ký tự `$` là các lệnh bạn cần nhập vào Terminal.
- Bạn không cần nhập ký tự `$`. Đây chỉ là ký hiệu nhắc lệnh (Command Prompt), dùng để cho biết vị trí bắt đầu của một lệnh.
- Những dòng không bắt đầu bằng `$` thường là kết quả đầu ra của lệnh vừa thực thi.
- Đối với các ví dụ dành riêng cho PowerShell, ký tự `>` sẽ được sử dụng thay cho `$`.

### **1.1.2. Cài đặt&#x20;**`rustup`**&#x20;trên Linux hoặc macOS**

Nếu bạn đang sử dụng Linux hoặc macOS, hãy mở Terminal và nhập lệnh sau:

```
curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh
```

Lệnh này sẽ tải xuống một script và bắt đầu quá trình cài đặt công cụ `rustup`.

`rustup` sẽ cài đặt phiên bản Rust ổn định mới nhất.

Trong quá trình cài đặt, bạn có thể được yêu cầu nhập mật khẩu.

Nếu quá trình cài đặt thành công, thông báo sau sẽ xuất hiện:

```
Rust is installed now. Great!
```

Bạn cũng cần một **Linker (trình liên kết)**. Đây là chương trình mà Rust sử dụng để kết hợp các kết quả đã biên dịch thành một tệp duy nhất.

Thông thường, hệ thống của bạn có thể đã được cài đặt sẵn Linker.

Nếu gặp lỗi liên quan đến Linker, bạn nên cài đặt một trình biên dịch C (C Compiler), vì trình biên dịch này thường đi kèm Linker.

Trình biên dịch C cũng hữu ích vì một số package Rust phổ biến có sử dụng code C và cần trình biên dịch C để hoạt động.

**Trên macOS:**

Bạn có thể cài đặt trình biên dịch C bằng lệnh:

```
xcode-select --install
```

**Trên Linux:**

Thông thường, người dùng Linux nên cài đặt GCC hoặc Clang tùy theo tài liệu hướng dẫn của bản phân phối Linux đang sử dụng.

Ví dụ, nếu bạn sử dụng Ubuntu, có thể cài đặt package `build-essential`.

### **1.1.3. Cài đặt&#x20;**`rustup`**&#x20;trên Windows**

Trên Windows, hãy truy cập trang:

[https://www.rust-lang.org/tools/install](https://www.rust-lang.org/tools/install?utm_source=chatgpt.com)

Sau đó làm theo hướng dẫn cài đặt Rust.

Trong một bước của quá trình cài đặt, bạn sẽ được yêu cầu cài đặt Visual Studio.

Visual Studio cung cấp Linker và các thư viện native cần thiết để biên dịch chương trình.

Nếu cần thêm hướng dẫn cho bước này, hãy tham khảo:

[https://rust-lang.github.io/rustup/installation/windows-msvc.html](https://rust-lang.github.io/rustup/installation/windows-msvc.html?utm_source=chatgpt.com)

Các phần còn lại của cuốn sách sử dụng những lệnh có thể chạy trên cả `cmd.exe` và PowerShell.

Nếu có sự khác biệt giữa hai môi trường này, sách sẽ giải thích rõ bạn cần sử dụng lệnh nào.

### **1.1.4. Xử lý sự cố (Troubleshooting)**

Để kiểm tra xem Rust đã được cài đặt chính xác hay chưa, hãy mở một cửa sổ Shell và nhập lệnh:

```
rustc --version
```

Bạn sẽ thấy số phiên bản, mã commit và ngày commit của phiên bản ổn định mới nhất đã được phát hành.

Kết quả có định dạng như sau:

```
rustc x.y.z (abcabcabc yyyy-mm-dd)
```

Nếu thấy thông tin này, điều đó có nghĩa là bạn đã cài đặt Rust thành công!

Nếu không thấy kết quả như trên, hãy kiểm tra xem Rust đã được thêm vào biến môi trường hệ thống `%PATH%` hay chưa.

**Trên Windows CMD:**

```
echo %PATH%
```

**Trên PowerShell:**

```
echo $env:Path
```

**Trên Linux và macOS:**

```
echo $PATH
```

Nếu các thiết lập trên đều chính xác nhưng Rust vẫn không hoạt động, bạn có thể tìm kiếm sự trợ giúp từ cộng đồng Rust.

Hãy truy cập trang cộng đồng để biết cách liên hệ với những người sử dụng Rust khác.

Những người trong cộng đồng Rust thường được gọi vui là **Rustaceans**.

### **1.1.5. Cập nhật và gỡ cài đặt (Updating and Uninstalling)**

Sau khi cài đặt Rust thông qua `rustup`, việc cập nhật lên phiên bản mới rất đơn giản.

Mở Shell và chạy lệnh:

```
rustup update
```

Để gỡ cài đặt Rust và `rustup`, hãy chạy lệnh:

```
rustup self uninstall
```

### **1.1.6. Đọc tài liệu ngay trên máy tính (Reading the Local Documentation)**

Quá trình cài đặt Rust cũng bao gồm một bản sao tài liệu được lưu trữ ngay trên máy tính của bạn.

Điều này cho phép bạn đọc tài liệu ngay cả khi không có kết nối Internet.

Để mở tài liệu cục bộ trong trình duyệt, hãy chạy lệnh:

```
rustup doc
```

Bất cứ khi nào bạn gặp một kiểu dữ liệu (Type) hoặc hàm (Function) thuộc thư viện chuẩn (Standard Library) mà chưa rõ chức năng hoặc cách sử dụng, hãy tra cứu trong tài liệu API (Application Programming Interface – Giao diện lập trình ứng dụng).

### **1.1.7. Sử dụng trình soạn thảo văn bản và IDE (Using Text Editors and IDEs)**

Cuốn sách này không yêu cầu bạn phải sử dụng một công cụ cụ thể để viết code Rust.

Hầu hết mọi trình soạn thảo văn bản đều có thể đáp ứng nhu cầu viết code.

Tuy nhiên, nhiều trình soạn thảo văn bản và môi trường phát triển tích hợp (IDE – Integrated Development Environment) đã tích hợp sẵn khả năng hỗ trợ Rust.

Bạn có thể tìm thấy danh sách tương đối cập nhật của nhiều trình soạn thảo và IDE trên trang công cụ chính thức của website Rust:

[https://www.rust-lang.org/tools](https://www.rust-lang.org/tools?utm_source=chatgpt.com)

### **1.1.8. Làm việc ngoại tuyến với cuốn sách (Working Offline with This Book)**

Trong một số ví dụ của cuốn sách, chúng ta sẽ sử dụng các package Rust nằm ngoài thư viện chuẩn (Standard Library).

Để thực hành những ví dụ này, bạn cần có kết nối Internet hoặc phải tải trước các dependency (thư viện phụ thuộc) cần thiết.

Để tải trước các dependency, bạn có thể chạy những lệnh sau:

```
cargo new get-dependencies
cd get-dependencies
cargo add rand@0.10.1 trpl@0.2.0
```

Chúng ta sẽ giải thích chi tiết `cargo` là gì và từng lệnh trên thực hiện chức năng gì trong các phần sau của cuốn sách.

Các lệnh này sẽ lưu bộ nhớ đệm (Cache) cho những package đã tải xuống. Nhờ đó, bạn không cần tải lại chúng khi thực hành những phần tiếp theo.

Sau khi chạy các lệnh trên, bạn không cần giữ lại thư mục `get-dependencies`.

Nếu đã thực hiện bước này, bạn có thể sử dụng tùy chọn `--offline` trong tất cả các lệnh `cargo` ở những phần còn lại của cuốn sách.

Tùy chọn này giúp Cargo sử dụng các phiên bản dependency đã được lưu trong bộ nhớ đệm thay vì cố gắng kết nối Internet để tải chúng xuống.

## **1.2. Chương trình Hello, World! (Hello, World!)**

Bây giờ, sau khi đã cài đặt Rust, chúng ta sẽ viết chương trình Rust đầu tiên.

Theo truyền thống khi học một ngôn ngữ lập trình mới, người học thường bắt đầu bằng một chương trình nhỏ có chức năng in dòng chữ `Hello, world!` ra màn hình.

Chúng ta cũng sẽ làm tương tự!

**Lưu ý:**

Cuốn sách này giả định rằng bạn đã có kiến thức cơ bản về cách sử dụng dòng lệnh (Command Line).

Rust không yêu cầu bạn phải sử dụng một công cụ chỉnh sửa code cụ thể hoặc lưu code ở một vị trí nhất định.

Vì vậy, nếu bạn thích sử dụng IDE thay vì dòng lệnh, bạn hoàn toàn có thể sử dụng IDE yêu thích của mình.

Hiện nay, nhiều IDE đã hỗ trợ Rust ở một mức độ nhất định. Hãy tham khảo tài liệu của IDE tương ứng để biết thêm chi tiết.

Nhóm phát triển Rust đang tập trung cải thiện khả năng hỗ trợ IDE thông qua công cụ `rust-analyzer`.

Bạn có thể tìm hiểu thêm trong Phụ lục D (Appendix D).

### **1.2.1. Thiết lập thư mục dự án (Project Directory Setup)**

Đầu tiên, chúng ta sẽ tạo một thư mục để lưu trữ code Rust.

Rust không quan tâm code của bạn được lưu ở đâu. Tuy nhiên, đối với các bài thực hành và dự án trong cuốn sách này, chúng tôi khuyến nghị bạn tạo một thư mục có tên `projects` trong thư mục Home và lưu tất cả dự án tại đó.

Mở Terminal và nhập các lệnh sau để tạo thư mục `projects`, sau đó tạo thư mục dành riêng cho dự án `Hello, world!` bên trong.

**Đối với Linux, macOS và PowerShell trên Windows:**

```
mkdir ~/projects
cd ~/projects
mkdir hello_world
cd hello_world
```

**Đối với Windows CMD:**

```
mkdir "%USERPROFILE%\projects"
cd /d "%USERPROFILE%\projects"
mkdir hello_world
cd hello_world
```

Sau khi thực hiện, cấu trúc thư mục của bạn sẽ có dạng:

```
projects/
└── hello_world/
```

### **1.2.2. Những kiến thức cơ bản về chương trình Rust (Rust Program Basics)**

Tiếp theo, hãy tạo một tệp mã nguồn mới có tên `main.rs`.

Các tệp Rust luôn sử dụng phần mở rộng `.rs`.

Nếu tên tệp có nhiều từ, quy ước thông thường là sử dụng dấu gạch dưới (`_`) để phân tách các từ.

Ví dụ:

- Nên sử dụng: `hello_world.rs`
- Không nên sử dụng: `helloworld.rs`

Bây giờ, hãy mở tệp `main.rs` vừa tạo và nhập đoạn code trong Listing 1-1.

Tệp: main.rs

```
fn main() {
    println!("Hello, world!");
}
```

Listing 1-1: Chương trình in dòng chữ Hello, world!

Lưu tệp và quay lại cửa sổ Terminal tại thư mục `~/projects/hello_world`.

**Trên Linux hoặc macOS**, nhập các lệnh sau để biên dịch và chạy chương trình:

```
rustc main.rs
./main
```

Kết quả:

```
Hello, world!
```

**Trên Windows**, sử dụng lệnh `.\main` thay cho `./main`:

```
rustc main.rs
.\main
```

Kết quả:

```
Hello, world!
```

Bất kể bạn sử dụng hệ điều hành nào, dòng chữ `Hello, world!` đều phải được in ra Terminal.

Nếu không nhận được kết quả này, hãy quay lại phần Troubleshooting trong mục Installation để tìm cách khắc phục sự cố.

Nếu chương trình đã in ra `Hello, world!`, xin chúc mừng!

Bạn vừa chính thức viết được chương trình Rust đầu tiên. Điều đó có nghĩa là bạn đã trở thành một lập trình viên Rust.

Chào mừng bạn đến với cộng đồng Rust!

### **1.2.3. Phân tích cấu trúc của một chương trình Rust (The Anatomy of a Rust Program)**

Hãy cùng phân tích chi tiết chương trình `Hello, world!` vừa viết.

Đầu tiên là đoạn code sau:

```
fn main() {

}
```

Các dòng code này định nghĩa một hàm có tên là `main`.

Hàm `main` là một hàm đặc biệt: đây luôn là đoạn code đầu tiên được thực thi trong mọi chương trình Rust có thể chạy độc lập (Executable Rust Program).

Dòng đầu tiên khai báo một hàm có tên `main`. Hàm này không nhận tham số và không trả về giá trị nào.

Nếu hàm có tham số, chúng sẽ được đặt bên trong cặp dấu ngoặc đơn `()`.

Phần thân hàm (Function Body) được bao quanh bởi cặp dấu ngoặc nhọn `{}`.

Rust yêu cầu tất cả phần thân của hàm phải được đặt bên trong cặp dấu ngoặc nhọn này.

Một quy ước viết code tốt là đặt dấu ngoặc nhọn mở trên cùng dòng với khai báo hàm và cách phần khai báo một khoảng trắng.

**Lưu ý:**

Nếu bạn muốn duy trì một phong cách code thống nhất giữa các dự án Rust, bạn có thể sử dụng công cụ định dạng code tự động có tên `rustfmt`.

Công cụ này sẽ tự động định dạng code theo một quy chuẩn nhất định.

Bạn có thể tìm hiểu thêm về `rustfmt` trong Phụ lục D (Appendix D).

Nhóm phát triển Rust đã tích hợp công cụ này vào bộ phân phối Rust tiêu chuẩn, giống như `rustc`. Vì vậy, thông thường công cụ này đã được cài đặt sẵn trên máy tính của bạn.

Tiếp theo, hãy xem phần thân của hàm `main`:

```
fn main() {
    println!("Hello, world!");
}
```

Dòng code sau thực hiện toàn bộ công việc của chương trình nhỏ này:

```
println!("Hello, world!");
```

Nó có nhiệm vụ in văn bản ra màn hình.

Có ba điểm quan trọng cần chú ý:

**Thứ nhất:&#x20;**`println!`**&#x20;là một Macro.**

`println!` gọi một Macro trong Rust.

Nếu đây là một lời gọi hàm thông thường, chúng ta sẽ viết là `println` (không có dấu `!`).

Macro trong Rust là một cách viết code có khả năng tạo ra code khác, qua đó mở rộng cú pháp của ngôn ngữ Rust.

Chúng ta sẽ tìm hiểu chi tiết hơn về Macro trong Chương 20.

Ở thời điểm hiện tại, bạn chỉ cần nhớ:

- Khi có dấu `!`, điều đó có nghĩa là bạn đang gọi một Macro thay vì một hàm thông thường.
- Macro không phải lúc nào cũng tuân theo các quy tắc giống như hàm.

**Thứ hai: Chuỗi ký tự&#x20;**`"Hello, world!"`**.**

Chúng ta truyền chuỗi ký tự này làm đối số (Argument) cho Macro `println!`.

Macro sẽ in chuỗi ký tự đó ra màn hình.

**Thứ ba: Dấu chấm phẩy&#x20;**`;`**.**

Cuối dòng code có dấu chấm phẩy:

```
println!("Hello, world!");
```

Dấu chấm phẩy cho biết biểu thức hiện tại đã kết thúc và biểu thức tiếp theo có thể bắt đầu.

Hầu hết các dòng code Rust đều kết thúc bằng dấu chấm phẩy.

### **1.2.4. Biên dịch và thực thi (Compilation and Execution)**

Bạn vừa chạy thành công một chương trình mới tạo. Bây giờ, hãy cùng tìm hiểu từng bước trong quá trình đó.

Trước khi chạy chương trình Rust, bạn phải biên dịch chương trình bằng trình biên dịch Rust.

Để thực hiện, hãy sử dụng lệnh `rustc` và truyền tên tệp mã nguồn cho lệnh này như sau:

```
rustc main.rs
```

Nếu bạn đã từng lập trình bằng C hoặc C++, bạn sẽ nhận thấy cách thực hiện này tương tự như sử dụng `gcc` hoặc `clang`.

Sau khi biên dịch thành công, Rust sẽ tạo ra một tệp thực thi nhị phân (Binary Executable).

**Kiểm tra tệp thực thi trên Linux, macOS và PowerShell trên Windows:**

Sử dụng lệnh `ls` trong Shell:

```
ls
```

Kết quả:

```
main  main.rs
```

Trên Linux và macOS, bạn sẽ thấy hai tệp.

Đối với PowerShell trên Windows, bạn sẽ thấy ba tệp giống như khi sử dụng CMD.

**Đối với Windows CMD**, nhập lệnh:

```
dir /B %= the /B option says to only show the file names =%
```

Kết quả:

```
main.exe
main.pdb
main.rs
```

Kết quả cho thấy các tệp sau:

| Tệp        | Ý nghĩa                                                         |
| ---------- | --------------------------------------------------------------- |
| `main.rs`  | Tệp mã nguồn Rust.                                              |
| `main`     | Tệp thực thi trên Linux và macOS.                               |
| `main.exe` | Tệp thực thi trên Windows.                                      |
| `main.pdb` | Tệp chứa thông tin gỡ lỗi (Debugging Information) trên Windows. |

Từ đây, bạn có thể chạy tệp `main` hoặc `main.exe` bằng lệnh sau:

```
./main
```

Trên Windows, sử dụng:

```
.\main
```

Nếu tệp `main.rs` chứa chương trình `Hello, world!`, lệnh trên sẽ in dòng chữ `Hello, world!` ra Terminal.

Nếu bạn đã quen với các ngôn ngữ lập trình động (Dynamic Languages) như Ruby, Python hoặc JavaScript, có thể bạn chưa quen với việc biên dịch và chạy chương trình thành hai bước riêng biệt.

Rust là một ngôn ngữ được biên dịch trước (Ahead-of-Time Compiled Language).

Điều này có nghĩa là bạn có thể biên dịch một chương trình thành tệp thực thi, sau đó gửi tệp đó cho người khác và họ có thể chạy chương trình ngay cả khi không cài đặt Rust trên máy tính.

Ngược lại, nếu bạn gửi cho người khác một tệp `.rb`, `.py` hoặc `.js`, họ cần phải cài đặt môi trường thực thi tương ứng:

- Ruby cần có Ruby.
- Python cần có Python.
- JavaScript cần có môi trường thực thi JavaScript.

Tuy nhiên, đối với những ngôn ngữ đó, bạn chỉ cần sử dụng một lệnh để biên dịch và chạy chương trình.

Mỗi ngôn ngữ đều có những sự đánh đổi (Trade-offs) riêng trong thiết kế.

Việc chỉ sử dụng `rustc` để biên dịch là đủ đối với những chương trình đơn giản.

Tuy nhiên, khi dự án phát triển lớn hơn, bạn sẽ muốn quản lý tất cả các tùy chọn cấu hình và giúp việc chia sẻ code trở nên dễ dàng hơn.

Ở phần tiếp theo, chúng ta sẽ tìm hiểu công cụ **Cargo**, công cụ sẽ hỗ trợ bạn phát triển các chương trình Rust thực tế.

Nguồn đối chiếu: [The Rust Programming Language – Hello, World!](https://doc.rust-lang.org/stable/book/ch01-02-hello-world.html?utm_source=chatgpt.com) và [Installation](https://doc.rust-lang.org/stable/book/ch01-01-installation.html?utm_source=chatgpt.com).

## **Tiến độ**

**Chương 1 – Getting Started**

Đang thực hiện

1.1 Installation

1.2 Hello, World!

1.3 Hello, Cargo!

# **1.3. Hello, Cargo! – Làm quen với Cargo**

**Cargo** là công cụ xây dựng (Build System) và quản lý package (Package Manager) của Rust.

Phần lớn lập trình viên Rust (Rustaceans) sử dụng Cargo để quản lý các dự án Rust vì công cụ này tự động xử lý nhiều công việc, chẳng hạn như:

- Biên dịch code của bạn.
- Tải xuống các thư viện mà code của bạn phụ thuộc vào.
- Biên dịch những thư viện đó.

Những thư viện mà chương trình của bạn cần sử dụng được gọi là **Dependency (thư viện phụ thuộc)**.

Các chương trình Rust đơn giản nhất, chẳng hạn như chương trình chúng ta vừa viết, không có bất kỳ dependency nào.

Nếu sử dụng Cargo để xây dựng dự án `Hello, world!`, Cargo chỉ cần thực hiện phần công việc liên quan đến biên dịch code.

Khi bạn viết những chương trình Rust phức tạp hơn, bạn sẽ cần bổ sung các dependency. Nếu bắt đầu dự án bằng Cargo, việc thêm các dependency sẽ trở nên dễ dàng hơn rất nhiều.

Vì phần lớn dự án Rust đều sử dụng Cargo, nên những phần còn lại của cuốn sách sẽ mặc định rằng bạn cũng đang sử dụng công cụ này.

Nếu bạn cài đặt Rust bằng bộ cài đặt chính thức được đề cập trong mục Installation, Cargo sẽ được cài đặt cùng với Rust.

Nếu bạn cài đặt Rust bằng một phương pháp khác, hãy kiểm tra xem Cargo đã được cài đặt hay chưa bằng cách nhập lệnh sau trong Terminal:

```
cargo --version
```

Nếu bạn thấy số phiên bản xuất hiện, điều đó có nghĩa là Cargo đã được cài đặt.

Nếu xuất hiện lỗi, chẳng hạn như `command not found`, hãy tham khảo tài liệu của phương pháp cài đặt Rust mà bạn đã sử dụng để biết cách cài đặt Cargo riêng biệt.

## **1.3.1. Tạo dự án bằng Cargo (Creating a Project with Cargo)**

Hãy tạo một dự án mới bằng Cargo và tìm hiểu sự khác biệt giữa dự án này với chương trình `Hello, world!` mà chúng ta đã tạo trước đó.

Đầu tiên, hãy di chuyển trở lại thư mục `projects` (hoặc thư mục mà bạn đã chọn để lưu trữ code).

Sau đó, trên bất kỳ hệ điều hành nào, hãy chạy các lệnh sau:

```
cargo new hello_cargo
cd hello_cargo
```

Lệnh đầu tiên tạo một thư mục mới và một dự án có tên `hello_cargo`.

Chúng ta đặt tên dự án là `hello_cargo`, và Cargo sẽ tạo các tệp của dự án bên trong một thư mục có cùng tên.

Tiếp theo, hãy truy cập thư mục `hello_cargo` và liệt kê các tệp bên trong.

Bạn sẽ thấy Cargo đã tạo cho chúng ta hai tệp và một thư mục:

- Tệp `Cargo.toml`.
- Thư mục `src`, bên trong chứa tệp `main.rs`.

Cargo cũng đã khởi tạo một Git repository mới cùng với tệp `.gitignore`.

Các tệp Git sẽ không được tạo nếu bạn chạy `cargo new` bên trong một Git repository đã tồn tại. Bạn có thể ghi đè hành vi này bằng cách sử dụng tùy chọn `cargo new --vcs=git`.

**Lưu ý:**

Git là một hệ thống quản lý phiên bản (Version Control System) phổ biến.

Bạn có thể thay đổi hệ thống quản lý phiên bản mà `cargo new` sử dụng, hoặc yêu cầu không sử dụng hệ thống quản lý phiên bản nào, bằng cách sử dụng tùy chọn `--vcs`.

Chạy lệnh sau để xem các tùy chọn có sẵn:

```
cargo new --help
```

Bây giờ, hãy mở tệp `Cargo.toml` bằng trình soạn thảo văn bản mà bạn yêu thích.

Nội dung của tệp sẽ tương tự như Listing 1-2.

Tệp: Cargo.toml

```
[package]
name = "hello_cargo"
version = "0.1.0"
edition = "2024"

[dependencies]
```

Listing 1-2: Nội dung tệp Cargo.toml được tạo bởi lệnh `cargo new`.

Tệp này sử dụng định dạng TOML (Tom's Obvious, Minimal Language), đây là định dạng cấu hình mà Cargo sử dụng.

Dòng đầu tiên:

```
[package]
```

Là tiêu đề của một section (phần), cho biết những khai báo tiếp theo dùng để cấu hình một package.

Khi bổ sung thêm thông tin vào tệp này, chúng ta sẽ thêm các section khác.

Ba dòng tiếp theo thiết lập những thông tin cấu hình mà Cargo cần để biên dịch chương trình:

```
name = "hello_cargo"
version = "0.1.0"
edition = "2024"
```

Ý nghĩa của từng trường:

- `name`: Tên package.
- `version`: Phiên bản của package.
- `edition`: Phiên bản Edition của Rust được sử dụng cho dự án.

Chúng ta sẽ tìm hiểu về khóa `edition` trong Phụ lục E (Appendix E).

Dòng cuối cùng:

```
[dependencies]
```

Đánh dấu phần bắt đầu của section dùng để liệt kê các dependency của dự án.

Trong Rust, các package chứa code được gọi là **Crate**.

Dự án hiện tại không cần sử dụng thêm crate nào khác. Tuy nhiên, trong dự án đầu tiên ở Chương 2, chúng ta sẽ cần sử dụng crate bên ngoài. Vì vậy, chúng ta sẽ sử dụng section `dependencies` này ở phần tiếp theo.

Bây giờ, hãy mở tệp `src/main.rs` và xem nội dung bên trong.

Tệp: src/main.rs

```
fn main() {
    println!("Hello, world!");
}
```

Cargo đã tự động tạo một chương trình `Hello, world!` cho bạn, giống hệt chương trình chúng ta đã viết trong Listing 1-1.

Ở thời điểm này, sự khác biệt giữa dự án chúng ta tự tạo trước đó và dự án do Cargo tạo ra là:

- Cargo đặt code bên trong thư mục `src`.
- Cargo tạo thêm một tệp cấu hình `Cargo.toml` trong thư mục gốc của dự án.

Cargo mặc định yêu cầu các tệp mã nguồn phải nằm bên trong thư mục `src`.

Thư mục gốc của dự án chủ yếu dành cho những tệp như:

- README.
- Thông tin giấy phép (License Information).
- Các tệp cấu hình.
- Những tệp khác không liên quan trực tiếp đến mã nguồn.

Sử dụng Cargo giúp bạn tổ chức dự án một cách khoa học hơn.

Mỗi loại tệp đều có vị trí riêng và mọi thứ được sắp xếp đúng chỗ.

Nếu bạn đã bắt đầu một dự án không sử dụng Cargo, giống như dự án `Hello, world!` trước đó, bạn vẫn có thể chuyển đổi nó thành một dự án sử dụng Cargo.

Bạn chỉ cần:

1. Di chuyển code của dự án vào thư mục `src`.
2. Tạo một tệp `Cargo.toml` phù hợp.

Một cách đơn giản để tạo tệp `Cargo.toml` là chạy lệnh:

```
cargo init
```

Lệnh này sẽ tự động tạo tệp cấu hình cho bạn.

## **1.3.2. Biên dịch và chạy dự án Cargo (Building and Running a Cargo Project)**

Bây giờ, hãy tìm hiểu những điểm khác biệt khi biên dịch và chạy chương trình `Hello, world!` bằng Cargo.

Từ thư mục `hello_cargo`, hãy biên dịch dự án bằng lệnh sau:

```
cargo build
```

Kết quả:

```
Compiling hello_cargo v0.1.0 (file:///projects/hello_cargo)
Finished dev [unoptimized + debuginfo] target(s) in 2.85 secs
```

Lệnh này tạo một tệp thực thi tại:

```
target/debug/hello_cargo
```

Hoặc trên Windows:

```
target\debug\hello_cargo.exe
```

Thay vì đặt tệp thực thi ngay trong thư mục hiện tại, Cargo lưu nó bên trong thư mục `target/debug`.

Nguyên nhân là vì cấu hình biên dịch mặc định là **Debug Build (bản biên dịch phục vụ phát triển và gỡ lỗi)**, do đó Cargo đặt tệp thực thi vào thư mục có tên `debug`.

Bạn có thể chạy chương trình bằng lệnh:

```
./target/debug/hello_cargo
```

Trên Windows:

```
.\target\debug\hello_cargo.exe
```

Nếu mọi thứ hoạt động chính xác, dòng chữ sau sẽ được in ra Terminal:

```
Hello, world!
```

Khi chạy `cargo build` lần đầu tiên, Cargo cũng tạo thêm một tệp mới ở thư mục gốc của dự án:

```
Cargo.lock
```

Tệp này lưu lại chính xác các phiên bản dependency được sử dụng trong dự án.

Dự án hiện tại không có dependency, vì vậy nội dung của tệp khá đơn giản.

Bạn không cần chỉnh sửa tệp này bằng tay. Cargo sẽ tự động quản lý nội dung của nó.

Chúng ta vừa biên dịch dự án bằng `cargo build` và chạy chương trình bằng đường dẫn `./target/debug/hello_cargo`.

Tuy nhiên, Cargo còn cung cấp một lệnh tiện lợi hơn là `cargo run`, cho phép biên dịch code và chạy chương trình sau khi biên dịch chỉ bằng một lệnh duy nhất:

```
cargo run
```

Kết quả:

```
Finished dev [unoptimized + debuginfo] target(s) in 0.0 secs
Running `target/debug/hello_cargo`
Hello, world!
```

Sử dụng `cargo run` thuận tiện hơn so với việc phải nhớ chạy `cargo build` rồi tiếp tục nhập toàn bộ đường dẫn đến tệp thực thi.

Vì vậy, phần lớn lập trình viên sử dụng `cargo run`.

Hãy chú ý rằng lần này chúng ta không thấy thông báo cho biết Cargo đang biên dịch `hello_cargo`.

Nguyên nhân là Cargo nhận thấy các tệp trong dự án chưa có thay đổi, vì vậy nó không cần biên dịch lại mà chỉ chạy tệp thực thi đã được tạo trước đó.

Nếu bạn sửa đổi mã nguồn, Cargo sẽ tự động biên dịch lại dự án trước khi chạy.

Khi đó, bạn sẽ thấy kết quả tương tự như sau:

```
Compiling hello_cargo v0.1.0 (file:///projects/hello_cargo)
Finished dev [unoptimized + debuginfo] target(s) in 0.33 secs
Running `target/debug/hello_cargo`
Hello, world!
```

Cargo cũng cung cấp một lệnh khác có tên `cargo check`.

Lệnh này nhanh chóng kiểm tra code để đảm bảo chương trình có thể biên dịch thành công, nhưng không tạo ra tệp thực thi.

```
cargo check
```

Kết quả:

```
Checking hello_cargo v0.1.0 (file:///projects/hello_cargo)
Finished dev [unoptimized + debuginfo] target(s) in 0.32 secs
```

Tại sao bạn lại muốn kiểm tra code mà không cần tạo tệp thực thi?

Trong nhiều trường hợp, `cargo check` nhanh hơn đáng kể so với `cargo build` vì nó bỏ qua bước tạo tệp thực thi.

Nếu bạn thường xuyên kiểm tra code trong quá trình lập trình, sử dụng `cargo check` sẽ giúp rút ngắn thời gian chờ để biết liệu dự án của bạn có còn biên dịch thành công hay không.

Vì lý do đó, nhiều lập trình viên Rust thường xuyên chạy `cargo check` trong khi viết chương trình để đảm bảo code vẫn có thể biên dịch.

Sau đó, họ mới chạy `cargo build` khi sẵn sàng sử dụng tệp thực thi.

Hãy tổng kết những gì chúng ta đã tìm hiểu về Cargo:

1. Tạo dự án bằng `cargo new`.
2. Biên dịch dự án bằng `cargo build`.
3. Biên dịch và chạy dự án chỉ bằng một lệnh `cargo run`.
4. Kiểm tra lỗi biên dịch mà không tạo tệp thực thi bằng `cargo check`.
5. Thay vì lưu kết quả biên dịch trong cùng thư mục với mã nguồn, Cargo lưu chúng trong thư mục `target/debug`.

Một lợi ích khác của Cargo là các lệnh đều giống nhau bất kể bạn đang sử dụng hệ điều hành nào.

Vì vậy, từ thời điểm này trở đi, chúng ta sẽ không cần đưa ra những hướng dẫn riêng biệt cho Linux, macOS và Windows nữa.

## **1.3.3. Biên dịch phiên bản phát hành (Building for Release)**

Khi dự án đã hoàn thiện và sẵn sàng phát hành, bạn có thể sử dụng lệnh:

```
cargo build --release
```

Lệnh này biên dịch chương trình với các tùy chọn tối ưu hóa (Optimizations).

Tệp thực thi sẽ được tạo trong thư mục:

```
target/release
```

Thay vì:

```
target/debug
```

Các tùy chọn tối ưu hóa giúp chương trình Rust chạy nhanh hơn, nhưng đồng thời làm tăng thời gian biên dịch.

Đây là lý do Cargo có hai cấu hình biên dịch (Build Profiles) khác nhau:

- **Development Profile:** Dành cho quá trình phát triển, khi bạn cần biên dịch lại code thường xuyên và muốn quá trình này diễn ra nhanh chóng.
- **Release Profile:** Dành cho việc tạo chương trình cuối cùng để cung cấp cho người dùng. Chương trình này không cần được biên dịch lại liên tục và cần đạt tốc độ thực thi cao nhất có thể.

Nếu bạn muốn đo hiệu năng thực thi (Benchmark) của chương trình, hãy chắc chắn rằng bạn sử dụng lệnh:

```
cargo build --release
```

Sau đó, hãy thực hiện Benchmark bằng tệp thực thi nằm trong thư mục `target/release`.

## **1.3.4. Tận dụng các quy ước của Cargo (Leveraging Cargo’s Conventions)**

Đối với những dự án đơn giản, Cargo không mang lại quá nhiều lợi ích so với việc chỉ sử dụng `rustc`.

Tuy nhiên, khi chương trình trở nên phức tạp hơn, bạn sẽ thấy Cargo thực sự phát huy giá trị.

Khi dự án có nhiều tệp hoặc cần sử dụng các dependency, việc để Cargo điều phối quá trình biên dịch sẽ dễ dàng hơn rất nhiều.

Mặc dù dự án `hello_cargo` khá đơn giản, nhưng hiện tại nó đã sử dụng phần lớn những công cụ thực tế mà bạn sẽ tiếp tục sử dụng trong suốt quá trình phát triển Rust.

Trên thực tế, khi muốn làm việc với bất kỳ dự án có sẵn nào, bạn có thể sử dụng các lệnh sau để lấy code từ Git, di chuyển vào thư mục dự án và biên dịch:

```
git clone example.org/someproject
cd someproject
cargo build
```

Để tìm hiểu thêm về Cargo, hãy tham khảo tài liệu chính thức của công cụ này.

## **1.4. Tổng kết chương (Summary)**

Bạn đã có một khởi đầu rất tốt trên hành trình học Rust!

Trong chương này, chúng ta đã tìm hiểu cách:

- Cài đặt phiên bản Rust ổn định mới nhất bằng `rustup`.
- Cập nhật Rust lên phiên bản mới hơn.
- Mở tài liệu Rust được cài đặt cục bộ trên máy tính.
- Viết và chạy chương trình `Hello, world!` bằng cách sử dụng trực tiếp `rustc`.
- Tạo và chạy một dự án mới theo các quy ước của Cargo.

Đây là thời điểm thích hợp để xây dựng một chương trình có quy mô lớn hơn nhằm làm quen với việc đọc và viết code Rust.

Trong Chương 2, chúng ta sẽ xây dựng một chương trình trò chơi đoán số (Guessing Game).

Nếu bạn muốn bắt đầu bằng việc tìm hiểu những khái niệm lập trình phổ biến trong Rust, bạn có thể học Chương 3 trước, sau đó quay lại Chương 2.

## **Tổng kết kiến thức quan trọng của Chương 1**

### **Các lệnh Rust và Cargo**

| Lệnh                     | Chức năng                                          |
| ------------------------ | -------------------------------------------------- |
| `rustc --version`        | Kiểm tra phiên bản Rust.                           |
| `rustup update`          | Cập nhật Rust.                                     |
| `rustup doc`             | Mở tài liệu Rust trên máy tính.                    |
| `rustc main.rs`          | Biên dịch trực tiếp tệp Rust.                      |
| `cargo new project_name` | Tạo dự án mới.                                     |
| `cargo init`             | Khởi tạo Cargo trong dự án hiện tại.               |
| `cargo build`            | Biên dịch dự án ở chế độ Debug.                    |
| `cargo run`              | Biên dịch và chạy chương trình.                    |
| `cargo check`            | Kiểm tra khả năng biên dịch, không tạo executable. |
| `cargo build --release`  | Biên dịch với tối ưu hóa dành cho phát hành.       |
| `cargo --version`        | Kiểm tra phiên bản Cargo.                          |

### **Cấu trúc một dự án Cargo**

```
hello_cargo/
├── Cargo.toml
├── Cargo.lock
├── .gitignore
├── .git/
├── src/
│   └── main.rs
└── target/
    ├── debug/
    └── release/
```

Lưu ý: `.git/` và `.gitignore` được tạo theo điều kiện khởi tạo Git; `Cargo.lock` và `target/` xuất hiện trong quá trình sử dụng Cargo.

### **Phân biệt các công cụ**

| Công cụ         | Vai trò                                       |
| --------------- | --------------------------------------------- |
| `rustc`         | Trình biên dịch Rust.                         |
| `rustup`        | Quản lý phiên bản và bộ công cụ Rust.         |
| `cargo`         | Quản lý dự án, dependency và quá trình build. |
| `rustfmt`       | Tự động định dạng code Rust.                  |
| `rust-analyzer` | Hỗ trợ phân tích code và tính năng IDE.       |

## **Tiến độ học sách**

**Chapter 1 – Getting Started**

Hoàn thành

1.1 Installation · 1.2 Hello, World! · 1.3 Hello, Cargo! · 1.4 Summary

**Tiếp theo: Chapter 2 – Programming a Guessing Game**

Xây dựng trò chơi đoán số để thực hành:

- Nhập dữ liệu từ bàn phím.
- Biến và kiểu dữ liệu.
- Xử lý dữ liệu đầu vào.
- So sánh giá trị.
- Vòng lặp và điều kiện.
- Sử dụng thư viện bên ngoài (`rand`).

Nguồn: [The Rust Programming Language – Hello, Cargo!](https://doc.rust-lang.org/stable/book/ch01-03-hello-cargo.html?utm_source=chatgpt.com).

----
# **CHƯƠNG 2: LẬP TRÌNH TRÒ CHƠI ĐOÁN SỐ**

*(Programming a Guessing Game)*

Trong chương này, chúng ta sẽ bắt đầu thực hành Rust thông qua một dự án thực tế.

Đây là chương giúp bạn làm quen với một số khái niệm phổ biến của Rust bằng cách áp dụng chúng vào một chương trình hoàn chỉnh.

Bạn sẽ tìm hiểu về:

- `let`: Khai báo biến.
- `match`: Biểu thức đối sánh.
- Methods: Các phương thức.
- Associated Functions: Các hàm liên kết với kiểu dữ liệu.
- External Crates: Các thư viện bên ngoài.
- Và một số khái niệm khác.

Trong những chương tiếp theo, chúng ta sẽ tìm hiểu sâu hơn về các khái niệm này. Còn trong chương này, mục tiêu chính là thực hành những kiến thức nền tảng.

Chúng ta sẽ xây dựng một trò chơi lập trình kinh điển dành cho người mới bắt đầu: **Trò chơi đoán số (Guessing Game)**.

Cách trò chơi hoạt động:

1. Chương trình tạo ra một số nguyên ngẫu nhiên trong khoảng từ 1 đến 100.
2. Chương trình yêu cầu người chơi nhập một số dự đoán.
3. Sau khi người chơi nhập số, chương trình thông báo số dự đoán quá nhỏ hay quá lớn so với số bí mật.
4. Nếu người chơi đoán chính xác, chương trình hiển thị thông báo chúc mừng và kết thúc.

## **2.1. Thiết lập dự án mới (Setting Up a New Project)**

Để tạo dự án mới, hãy truy cập thư mục `projects` mà bạn đã tạo trong Chương 1.

Sau đó, sử dụng Cargo để tạo dự án mới như sau:

```
cargo new guessing_game
cd guessing_game
```

Lệnh đầu tiên `cargo new` nhận tên dự án (`guessing_game`) làm đối số đầu tiên.

Lệnh thứ hai chuyển thư mục làm việc hiện tại vào thư mục dự án vừa tạo.

Hãy mở tệp `Cargo.toml` được tạo tự động:

Tệp: Cargo.toml

```
[package]
name = "guessing_game"
version = "0.1.0"
edition = "2024"

[dependencies]
```

Như đã tìm hiểu trong Chương 1, `cargo new` tự động tạo một chương trình `Hello, world!` cho bạn.

Hãy mở tệp `src/main.rs` để kiểm tra:

Tệp: src/main.rs

```
fn main() {
    println!("Hello, world!");
}
```

Bây giờ, hãy biên dịch và chạy chương trình `Hello, world!` trong cùng một bước bằng lệnh `cargo run`:

```
cargo run
```

Kết quả:

```
Compiling guessing_game v0.1.0
Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.08s
Running `target/debug/guessing_game`
Hello, world!
```

Lệnh `run` rất hữu ích khi bạn cần phát triển dự án theo từng bước nhỏ và liên tục kiểm tra kết quả của mỗi lần thay đổi.

Đây chính là cách chúng ta sẽ làm việc trong quá trình xây dựng trò chơi này.

Hãy mở lại tệp `src/main.rs`. Toàn bộ code của chúng ta sẽ được viết trong tệp này.

## **2.2. Xử lý số dự đoán (Processing a Guess)**

Phần đầu tiên của chương trình trò chơi đoán số sẽ thực hiện những công việc sau:

- Yêu cầu người dùng nhập dữ liệu.
- Xử lý dữ liệu đầu vào.
- Kiểm tra xem dữ liệu nhập vào có đúng định dạng mong đợi hay không.

Để bắt đầu, chúng ta sẽ cho phép người chơi nhập một số dự đoán.

Hãy nhập đoạn code trong Listing 2-1 vào tệp `src/main.rs`.

Tệp: src/main.rs

```
use std::io;

fn main() {
    println!("Guess the number!");

    println!("Please input your guess.");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Failed to read line");

    println!("You guessed: {guess}");
}
```

Listing 2-1: Đoạn code nhận số dự đoán từ người dùng và in giá trị đó ra màn hình.

Đoạn code này chứa khá nhiều thông tin. Hãy cùng tìm hiểu từng dòng.

Để nhận dữ liệu đầu vào từ người dùng và in kết quả ra màn hình, chúng ta cần đưa thư viện nhập/xuất dữ liệu `io` vào phạm vi sử dụng (Scope).

Thư viện `io` thuộc thư viện chuẩn của Rust, có tên là `std`.

```
use std::io;
```

Theo mặc định, Rust đưa một tập hợp các thành phần được định nghĩa trong thư viện chuẩn vào phạm vi sử dụng của mọi chương trình.

Tập hợp này được gọi là **Prelude**.

Bạn có thể xem toàn bộ các thành phần thuộc Prelude trong tài liệu thư viện chuẩn Rust.

Nếu một kiểu dữ liệu mà bạn muốn sử dụng không nằm trong Prelude, bạn phải đưa nó vào phạm vi sử dụng một cách tường minh bằng câu lệnh `use`.

Việc sử dụng thư viện `std::io` cung cấp cho bạn nhiều chức năng hữu ích, trong đó có khả năng nhận dữ liệu đầu vào từ người dùng.

Như đã tìm hiểu trong Chương 1, hàm `main` là điểm bắt đầu thực thi của chương trình:

```
fn main() {
```

Cú pháp `fn` dùng để khai báo một hàm mới.

Cặp dấu ngoặc đơn `()` cho biết hàm không có tham số.

Dấu ngoặc nhọn `{` đánh dấu điểm bắt đầu phần thân hàm.

Như đã tìm hiểu trong Chương 1, `println!` là một Macro dùng để in chuỗi ký tự ra màn hình:

```
println!("Guess the number!");

println!("Please input your guess.");
```

Hai dòng code này hiển thị lời giới thiệu trò chơi và yêu cầu người dùng nhập dữ liệu.

### **2.2.1. Lưu trữ giá trị bằng biến (Storing Values with Variables)**

Tiếp theo, chúng ta sẽ tạo một biến để lưu dữ liệu mà người dùng nhập vào:

```
let mut guess = String::new();
```

Bây giờ, chương trình bắt đầu trở nên thú vị hơn!

Mặc dù chỉ là một dòng code ngắn, nhưng có khá nhiều điều cần tìm hiểu.

Chúng ta sử dụng câu lệnh `let` để tạo biến.

Ví dụ:

```
let apples = 5;
```

Dòng code này tạo một biến mới có tên `apples` và gán giá trị `5` cho biến đó.

Trong Rust, biến mặc định là **Immutable (không thể thay đổi)**. Điều này có nghĩa là sau khi gán một giá trị cho biến, chúng ta không thể thay đổi giá trị đó.

Chúng ta sẽ tìm hiểu kỹ hơn về khái niệm này trong mục 3.1 – Variables and Mutability của Chương 3.

Để tạo một biến có thể thay đổi giá trị, chúng ta thêm từ khóa `mut` trước tên biến:

```
let apples = 5;     // Immutable: không thể thay đổi
let mut bananas = 5; // Mutable: có thể thay đổi
```

**Lưu ý:**

Cú pháp `//` bắt đầu một dòng chú thích (Comment). Chú thích tiếp tục cho đến hết dòng đó.

Rust sẽ bỏ qua toàn bộ nội dung trong chú thích khi biên dịch chương trình.

Chúng ta sẽ tìm hiểu chi tiết hơn về Comment trong Chương 3.

Quay lại chương trình đoán số, bây giờ bạn đã hiểu rằng:

```
let mut guess
```

Sẽ khai báo một biến có tên `guess` và cho phép thay đổi giá trị của biến đó.

Dấu bằng (`=`) cho Rust biết rằng chúng ta muốn gán một giá trị cho biến.

Ở phía bên phải dấu bằng là giá trị được gán cho `guess`, đó là kết quả trả về từ lời gọi hàm:

```
String::new()
```

`String` là một kiểu dữ liệu chuỗi ký tự được cung cấp bởi thư viện chuẩn.

Đây là một chuỗi có khả năng mở rộng kích thước và sử dụng mã hóa UTF-8.

Cú pháp `::` trong `::new` cho biết `new` là một **Associated Function (Hàm liên kết)** của kiểu dữ liệu `String`.

Associated Function là một hàm được triển khai trên một kiểu dữ liệu. Trong trường hợp này, kiểu dữ liệu đó là `String`.

Hàm `new` tạo ra một chuỗi mới, ban đầu không chứa nội dung nào.

Bạn sẽ bắt gặp hàm `new` ở nhiều kiểu dữ liệu khác nhau vì đây là một tên gọi phổ biến cho những hàm có nhiệm vụ tạo ra một giá trị mới.

Tóm lại, toàn bộ dòng code:

```
let mut guess = String::new();
```

Đã tạo một biến có thể thay đổi giá trị, hiện đang chứa một đối tượng `String` mới và rỗng.

### **2.2.2. Nhận dữ liệu đầu vào từ người dùng (Receiving User Input)**

Hãy nhớ rằng chúng ta đã đưa chức năng nhập/xuất dữ liệu từ thư viện chuẩn vào phạm vi sử dụng bằng câu lệnh sau ở đầu chương trình:

```
use std::io;
```

Bây giờ, chúng ta sẽ gọi hàm `stdin` từ module `io`. Hàm này cho phép chương trình xử lý dữ liệu đầu vào từ người dùng.

```
io::stdin()
```

Nếu không import module `io` bằng câu lệnh `use std::io;` ở đầu chương trình, chúng ta vẫn có thể sử dụng hàm này bằng cách viết đầy đủ:

```
std::io::stdin()
```

Hàm `stdin` trả về một đối tượng thuộc kiểu `std::io::Stdin`.

Đây là kiểu dữ liệu đại diện cho một Handle (đối tượng tham chiếu quản lý truy cập) đến luồng nhập chuẩn (Standard Input) của Terminal.

Tiếp theo, dòng code:

```
.read_line(&mut guess)
```

Gọi phương thức `read_line` trên đối tượng quản lý luồng nhập chuẩn để nhận dữ liệu từ người dùng.

Chúng ta truyền `&mut guess` làm đối số cho `read_line` nhằm chỉ định chuỗi mà phương thức này sẽ sử dụng để lưu dữ liệu đầu vào.

Nhiệm vụ của `read_line` là lấy bất kỳ nội dung nào người dùng nhập vào Standard Input và nối nội dung đó vào chuỗi được cung cấp.

Phương thức này không ghi đè nội dung hiện có của chuỗi mà nối thêm dữ liệu vào đó.

Vì vậy, chúng ta truyền chuỗi làm đối số cho phương thức.

Chuỗi được truyền vào phải có khả năng thay đổi (Mutable), vì phương thức cần thay đổi nội dung của chuỗi đó.

Ký hiệu `&` cho biết đối số được truyền vào là một **Reference (Tham chiếu)**.

Reference cho phép nhiều phần khác nhau trong chương trình truy cập cùng một vùng dữ liệu mà không cần sao chép dữ liệu đó nhiều lần vào bộ nhớ.

Reference là một tính năng khá phức tạp. Tuy nhiên, một trong những ưu điểm lớn của Rust là khả năng sử dụng Reference một cách an toàn và dễ dàng.

Ở thời điểm hiện tại, bạn chưa cần hiểu tất cả chi tiết về Reference để hoàn thành chương trình này.

Điều quan trọng cần nhớ là, giống như biến, Reference mặc định cũng không thể thay đổi dữ liệu mà nó tham chiếu.

Do đó, chúng ta cần viết:

```
&mut guess
```

Thay vì:

```
&guess
```

Để tạo một Mutable Reference.

Chúng ta sẽ giải thích chi tiết hơn về Reference trong Chương 4.

### **2.2.3. Xử lý những lỗi có thể xảy ra bằng Result (Handling Potential Failure with&#x20;**`Result`**)**

Chúng ta vẫn đang phân tích dòng code nhận dữ liệu đầu vào:

```
io::stdin()
    .read_line(&mut guess)
    .expect("Failed to read line");
```

Đây thực chất là một dòng lệnh logic duy nhất, mặc dù được trình bày trên nhiều dòng để dễ đọc.

Chúng ta hoàn toàn có thể viết nó thành một dòng như sau:

```
io::stdin().read_line(&mut guess).expect("Failed to read line");
```

Tuy nhiên, một dòng code quá dài sẽ khó đọc.

Vì vậy, khi gọi phương thức theo cú pháp `.method_name()`, việc xuống dòng và sử dụng khoảng trắng để chia nhỏ câu lệnh thường là một lựa chọn tốt.

Bây giờ, hãy tìm hiểu chức năng của phần code này.

Như đã đề cập, `read_line` đưa dữ liệu người dùng nhập vào chuỗi mà chúng ta truyền cho nó.

Tuy nhiên, phương thức này còn trả về một giá trị thuộc kiểu `Result`.

`Result` là một **Enumeration (Kiểu liệt kê)**, thường được gọi tắt là Enum.

Enum là một kiểu dữ liệu có thể tồn tại ở một trong nhiều trạng thái khác nhau. Mỗi trạng thái có thể có của Enum được gọi là một Variant.

Chúng ta sẽ tìm hiểu chi tiết về Enum trong Chương 6.

Mục đích của kiểu `Result` là mã hóa thông tin liên quan đến việc xử lý lỗi.

`Result` có hai Variant:

- `Ok`: Cho biết thao tác đã thực hiện thành công và chứa giá trị được tạo ra sau khi thao tác hoàn tất.
- `Err`: Cho biết thao tác đã thất bại và chứa thông tin về cách thức hoặc nguyên nhân xảy ra lỗi.

Giá trị thuộc kiểu `Result`, giống như các kiểu dữ liệu khác, có những phương thức được định nghĩa trên nó.

Một đối tượng `Result` có phương thức `expect` mà chúng ta có thể gọi.

Nếu đối tượng `Result` chứa giá trị `Err`, phương thức `expect` sẽ khiến chương trình dừng lại (Crash) và hiển thị thông báo mà chúng ta truyền vào `expect` làm đối số.

Nếu phương thức `read_line` trả về `Err`, nguyên nhân có thể đến từ một lỗi phát sinh trong hệ điều hành bên dưới.

Ngược lại, nếu đối tượng `Result` chứa giá trị `Ok`, phương thức `expect` sẽ lấy giá trị mà `Ok` đang chứa và trả trực tiếp giá trị đó về cho chúng ta sử dụng.

Trong trường hợp này, giá trị được trả về là số byte của dữ liệu người dùng đã nhập.

Nếu không gọi `expect`, chương trình vẫn có thể biên dịch, nhưng bạn sẽ nhận được cảnh báo:

```
warning: unused `Result` that must be used
  --> src/main.rs:10:5
   |
10 |     io::stdin().read_line(&mut guess);
   |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
   |
   = note: this `Result` may be an `Err` variant, which should be handled
```

Rust cảnh báo rằng bạn chưa sử dụng giá trị `Result` được trả về từ `read_line`.

Điều này cho thấy chương trình chưa xử lý một lỗi có thể xảy ra.

Cách đúng để loại bỏ cảnh báo là thực sự viết code xử lý lỗi.

Tuy nhiên, trong ví dụ này, chúng ta chỉ muốn chương trình dừng lại khi xảy ra sự cố. Vì vậy, có thể sử dụng `expect`.

Chúng ta sẽ tìm hiểu cách phục hồi và xử lý lỗi một cách đầy đủ hơn trong Chương 9.

### **2.2.4. In giá trị bằng Placeholder của println! (Printing Values with&#x20;**`println!`**&#x20;Placeholders)**

Ngoài dấu ngoặc nhọn đóng của hàm, chỉ còn một dòng code nữa cần phân tích:

```
println!("You guessed: {guess}");
```

Dòng code này in chuỗi ký tự đang chứa dữ liệu người dùng vừa nhập ra màn hình.

Cặp dấu ngoặc nhọn `{}` được sử dụng làm **Placeholder (Vị trí giữ chỗ)**.

Bạn có thể hình dung `{}` giống như một chiếc kẹp nhỏ dùng để giữ một giá trị tại vị trí tương ứng trong chuỗi.

Khi muốn in giá trị của một biến, bạn có thể đặt tên biến bên trong cặp dấu ngoặc nhọn.

Khi muốn in kết quả của một biểu thức, hãy đặt cặp dấu ngoặc nhọn rỗng trong chuỗi định dạng, sau đó truyền danh sách các biểu thức cần in vào phía sau chuỗi, phân tách bằng dấu phẩy.

Các biểu thức sẽ được đưa vào những Placeholder rỗng theo đúng thứ tự xuất hiện.

Ví dụ, để in giá trị của một biến và kết quả của một biểu thức trong cùng một lời gọi `println!`, chúng ta có thể viết:

```
fn main() {
    let x = 5;
    let y = 10;

    println!("x = {x} and y + 2 = {}", y + 2);
}
```

Kết quả:

```
x = 5 and y + 2 = 12
```

### **2.2.5. Kiểm tra phần đầu tiên của chương trình (Testing the First Part)**

Bây giờ, hãy chạy thử phần đầu tiên của trò chơi đoán số bằng lệnh:

```
cargo run
```

Kết quả:

```
Guess the number!
Please input your guess.
6
You guessed: 6
```

Tại thời điểm này, phần đầu tiên của trò chơi đã hoàn thành.

Chúng ta đã có thể nhận dữ liệu từ bàn phím và in dữ liệu đó ra màn hình.

## **2.3. Tạo số bí mật (Generating a Secret Number)**

Tiếp theo, chúng ta cần tạo một số bí mật để người chơi tìm cách đoán chính xác.

Số bí mật phải thay đổi sau mỗi lần chơi để trò chơi luôn thú vị, kể cả khi người chơi chơi nhiều lần.

Chúng ta sẽ sử dụng một số ngẫu nhiên trong khoảng từ 1 đến 100 để trò chơi không quá khó.

Rust hiện không cung cấp chức năng tạo số ngẫu nhiên trong thư viện chuẩn.

Tuy nhiên, nhóm Rust có cung cấp một crate tên là `rand`, chứa chức năng tạo số ngẫu nhiên.

### **2.3.1. Mở rộng chức năng bằng Crate (Increasing Functionality with a Crate)**

Hãy nhớ rằng một crate là tập hợp các tệp mã nguồn Rust.

Dự án chúng ta đang xây dựng là một **Binary Crate (Crate nhị phân)**, tức là một chương trình có thể thực thi.

Trong khi đó, crate `rand` là một **Library Crate (Crate thư viện)**, chứa code được thiết kế để các chương trình khác sử dụng và bản thân nó không thể chạy độc lập như một chương trình thực thi.

Đây chính là điểm mà Cargo thể hiện rõ thế mạnh trong việc quản lý các crate bên ngoài.

Trước khi có thể viết code sử dụng `rand`, chúng ta cần chỉnh sửa tệp `Cargo.toml` để khai báo crate này như một dependency.

Hãy mở tệp và thêm dòng sau bên dưới section `[dependencies]`.

**Lưu ý:** Hãy khai báo chính xác phiên bản `rand` như ví dụ dưới đây để các đoạn code trong hướng dẫn này hoạt động đúng.

Tệp: Cargo.toml

```
[dependencies]
rand = "0.10.1"
```

Trong tệp `Cargo.toml`, tất cả nội dung nằm sau một tiêu đề section đều thuộc section đó cho đến khi xuất hiện một section mới.

Trong section `[dependencies]`, bạn khai báo những crate bên ngoài mà dự án phụ thuộc vào và phiên bản mà bạn yêu cầu sử dụng.

Trong trường hợp này, chúng ta khai báo crate `rand` với bộ chỉ định phiên bản ngữ nghĩa (Semantic Versioning), viết tắt là SemVer:

```
rand = "0.10.1"
```

Cargo hiểu Semantic Versioning, một tiêu chuẩn được sử dụng để biểu diễn số phiên bản phần mềm.

Thực tế, ký hiệu `"0.10.1"` là cách viết rút gọn của:

```
rand = "^0.10.1"
```

Điều này có nghĩa là Cargo có thể sử dụng bất kỳ phiên bản nào thỏa mãn:

- Lớn hơn hoặc bằng `0.10.1`.
- Nhỏ hơn `0.11.0`.

Cargo xem những phiên bản này có API công khai tương thích với phiên bản `0.10.1`.

Quy định này đảm bảo Cargo có thể lấy phiên bản bản vá (Patch Release) mới nhất mà vẫn tương thích với code trong chương này.

Các phiên bản từ `0.11.0` trở lên không được đảm bảo có cùng API với những ví dụ tiếp theo.

Bây giờ, không cần thay đổi bất kỳ code nào, hãy chạy lệnh sau để biên dịch dự án.

```
cargo build
```

Kết quả minh họa:

```
Updating crates.io index
Locking 8 packages to latest compatible versions
Downloaded rand_core v0.10.1
Downloaded chacha20 v0.10.1
Downloaded rand v0.10.1
Downloaded 3 crates
Compiling libc
Compiling rand_core
Compiling getrandom
Compiling cfg-if
Compiling chacha20
Compiling rand
Compiling guessing_game
Finished `dev` profile
```

Listing 2-2: Kết quả chạy `cargo build` sau khi thêm crate `rand` làm dependency.

Bạn có thể thấy các số phiên bản và các dòng thông báo khác nhau tùy theo hệ điều hành và môi trường của mình.

Các phiên bản khác nhau vẫn có thể tương thích với code nhờ cơ chế Semantic Versioning.

Khi chúng ta khai báo một dependency bên ngoài, Cargo sẽ lấy các phiên bản mới nhất của những package mà dependency đó cần từ Registry.

Registry này là một bản sao dữ liệu từ **Crates.io**.

Crates.io là nơi cộng đồng Rust đăng tải các dự án Rust mã nguồn mở để những người khác có thể sử dụng.

Sau khi cập nhật Registry, Cargo kiểm tra section `[dependencies]` và tải xuống những crate được liệt kê nhưng chưa có trên máy tính.

Trong trường hợp này, mặc dù chúng ta chỉ khai báo `rand` làm dependency, Cargo cũng tự động tải thêm các crate mà `rand` cần để hoạt động.

Sau khi tải xuống, Rust sẽ biên dịch các crate đó, sau đó biên dịch dự án của chúng ta với những dependency đã sẵn sàng.

Nếu bạn chạy lại `cargo build` ngay lập tức mà không thay đổi bất kỳ thứ gì, kết quả sẽ không có nhiều thông tin ngoài dòng `Finished`.

Nguyên nhân là:

- Cargo biết các dependency đã được tải xuống và biên dịch.
- Bạn chưa thay đổi thông tin dependency trong `Cargo.toml`.
- Code của dự án cũng chưa thay đổi.

Vì vậy, Cargo không cần thực hiện lại các bước biên dịch và sẽ kết thúc ngay.

Nếu bạn mở tệp `src/main.rs`, thực hiện một thay đổi nhỏ, lưu lại rồi chạy `cargo build`, bạn sẽ chỉ thấy hai dòng tương tự:

```
Compiling guessing_game v0.1.0
Finished `dev` profile
```

Điều này cho thấy Cargo chỉ cập nhật quá trình build dựa trên thay đổi nhỏ trong tệp `src/main.rs`.

Các dependency không thay đổi, vì vậy Cargo có thể sử dụng lại những gì đã tải xuống và biên dịch trước đó.

#### **Đảm bảo quá trình Build có thể tái lập (Ensuring Reproducible Builds)**

Cargo có một cơ chế đảm bảo rằng bạn hoặc bất kỳ ai khác đều có thể tạo lại cùng một kết quả build khi biên dịch code.

Cụ thể, Cargo chỉ sử dụng những phiên bản dependency đã được xác định cho dự án, trừ khi bạn yêu cầu cập nhật.

Ví dụ:

Giả sử tuần tới crate `rand` phát hành phiên bản `0.10.2`.

Phiên bản mới này có thể chứa một bản sửa lỗi quan trọng, nhưng đồng thời cũng vô tình xuất hiện một lỗi hồi quy (Regression) khiến chương trình của bạn không còn hoạt động đúng.

Để xử lý vấn đề này, Rust/Cargo tạo tệp `Cargo.lock` ngay lần đầu tiên bạn chạy:

```
cargo build
```

Vì vậy, hiện tại chúng ta đã có tệp `Cargo.lock` trong thư mục `guessing_game`.

Khi biên dịch dự án lần đầu, Cargo sẽ xác định tất cả phiên bản dependency phù hợp với những điều kiện đã khai báo, sau đó ghi các phiên bản đó vào `Cargo.lock`.

Trong những lần build tiếp theo, Cargo kiểm tra xem tệp `Cargo.lock` có tồn tại hay không.

Nếu có, Cargo sẽ sử dụng các phiên bản được ghi trong tệp này thay vì phải tính toán lại toàn bộ quá trình lựa chọn phiên bản.

Điều này giúp Cargo tự động đảm bảo tính tái lập của quá trình build.

Nói cách khác, nhờ `Cargo.lock`, dự án của bạn sẽ tiếp tục sử dụng phiên bản `0.10.1` cho đến khi bạn chủ động yêu cầu nâng cấp.

Vì `Cargo.lock` đóng vai trò quan trọng trong việc đảm bảo quá trình build có thể tái lập, tệp này thường được đưa vào hệ thống quản lý phiên bản cùng với những tệp code khác của dự án.

#### **Cập nhật Crate lên phiên bản mới (Updating a Crate to Get a New Version)**

Khi thực sự muốn cập nhật một crate, Cargo cung cấp lệnh:

```
cargo update
```

Lệnh này bỏ qua những phiên bản đang được khóa trong `Cargo.lock` và tìm các phiên bản mới nhất thỏa mãn điều kiện được khai báo trong `Cargo.toml`.

Sau đó, Cargo ghi các phiên bản mới vào `Cargo.lock`.

Theo mặc định, Cargo chỉ tìm những phiên bản lớn hơn `0.10.1` và nhỏ hơn `0.11.0`.

Ví dụ, giả sử crate `rand` phát hành thêm hai phiên bản:

- `0.10.2`
- `0.999.0`

Khi chạy `cargo update`, bạn có thể nhận được kết quả:

```
Updating crates.io index
Locking 1 package to latest compatible version
Updating rand v0.10.1 -> v0.10.2
```

Cargo bỏ qua phiên bản `0.999.0` vì phiên bản này không thỏa mãn điều kiện đã khai báo trong `Cargo.toml`.

Lúc này, bạn cũng sẽ thấy tệp `Cargo.lock` được cập nhật để ghi nhận phiên bản `rand` mới là `0.10.2`.

Nếu muốn sử dụng phiên bản `rand` là `0.999.0` hoặc bất kỳ phiên bản nào thuộc dòng `0.999.x`, bạn cần sửa `Cargo.toml` như sau.

**Không thực hiện thay đổi này trong lúc thực hành chương này**, vì các ví dụ tiếp theo giả định bạn đang sử dụng `rand` phiên bản `0.10`.

```
[dependencies]
rand = "0.999.0"
```

Lần tiếp theo bạn chạy `cargo build`, Cargo sẽ cập nhật Registry các crate hiện có và đánh giá lại yêu cầu phiên bản `rand` theo phiên bản mới mà bạn đã khai báo.

Cargo và hệ sinh thái của nó còn rất nhiều nội dung đáng tìm hiểu. Chúng ta sẽ thảo luận chi tiết hơn trong Chương 14.

Ở thời điểm hiện tại, bạn chỉ cần hiểu rằng Cargo giúp việc tái sử dụng thư viện trở nên rất dễ dàng.

Nhờ đó, các lập trình viên Rust có thể xây dựng những dự án nhỏ hơn bằng cách kết hợp nhiều package khác nhau.

### **2.3.2. Tạo số ngẫu nhiên (Generating a Random Number)**

Bây giờ, hãy bắt đầu sử dụng `rand` để tạo số mà người chơi cần đoán.

Bước tiếp theo là cập nhật tệp `src/main.rs` như Listing 2-3.

Tệp: src/main.rs

```
use std::io;

use rand::prelude::*;

fn main() {
    println!("Guess the number!");

    let secret_number = rand::rng().random_range(1..=100);

    println!("The secret number is: {secret_number}");

    println!("Please input your guess.");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Failed to read line");

    println!("You guessed: {guess}");
}
```

Listing 2-3: Bổ sung code tạo một số ngẫu nhiên.

Đầu tiên, chúng ta thêm dòng:

```
use rand::prelude::*;
```

Module `prelude` chứa những thành phần được sử dụng phổ biến nhất của crate `rand`.

Câu lệnh `use` giúp những thành phần này có thể được sử dụng trong phạm vi của chương trình.

Tiếp theo, chúng ta thêm hai dòng code vào giữa chương trình.

Dòng đầu tiên gọi hàm:

```
rand::rng()
```

Hàm này cung cấp một bộ tạo số ngẫu nhiên (Random Number Generator) mà chúng ta sẽ sử dụng.

Đây là bộ tạo số ngẫu nhiên:

- Có phạm vi cục bộ trong luồng thực thi hiện tại (Current Thread).
- Được khởi tạo giá trị ban đầu (Seed) bởi hệ điều hành.

Sau đó, chúng ta gọi phương thức `random_range` trên bộ tạo số ngẫu nhiên:

```
.random_range(1..=100)
```

Phương thức này được định nghĩa bởi Trait `RngExt`, thuộc module `rand::prelude` mà chúng ta đã đưa vào phạm vi sử dụng bằng câu lệnh:

```
use rand::prelude::*;
```

Phương thức `random_range` nhận một biểu thức phạm vi (Range Expression) làm đối số và tạo ra một số ngẫu nhiên nằm trong phạm vi đó.

Trong ví dụ này, chúng ta sử dụng cú pháp:

```
start..=end
```

Đây là một phạm vi bao gồm cả giá trị bắt đầu và giá trị kết thúc.

Vì vậy, chúng ta cần viết:

```
1..=100
```

Để yêu cầu chương trình tạo một số ngẫu nhiên từ 1 đến 100, bao gồm cả hai giá trị 1 và 100.

**Lưu ý:**

Bạn sẽ không thể tự biết ngay cần đưa thành phần nào vào phạm vi sử dụng hoặc cần gọi phương thức và hàm nào từ một crate.

Vì vậy, mỗi crate đều có tài liệu hướng dẫn cách sử dụng.

Một tính năng hữu ích khác của Cargo là lệnh:

```
cargo doc --open
```

Lệnh này sẽ tạo tài liệu cục bộ cho tất cả dependency của dự án và mở tài liệu trong trình duyệt.

Ví dụ, nếu muốn tìm hiểu thêm về những chức năng khác của crate `rand`, hãy chạy:

```
cargo doc --open
```

Sau đó, chọn `rand` trong thanh điều hướng bên trái.

Dòng code mới thứ hai có nhiệm vụ in số bí mật ra màn hình:

```
println!("The secret number is: {secret_number}");
```

Điều này hữu ích trong quá trình phát triển chương trình vì giúp chúng ta kiểm tra kết quả.

Tuy nhiên, chúng ta sẽ xóa dòng code này trong phiên bản cuối cùng.

Sẽ chẳng còn gì thú vị nếu chương trình tiết lộ đáp án ngay khi trò chơi bắt đầu!

Bây giờ, hãy chạy chương trình một vài lần:

```
cargo run
```

Kết quả lần thứ nhất:

```
Guess the number!
The secret number is: 7
Please input your guess.
4
You guessed: 4
```

Kết quả lần thứ hai:

```
Guess the number!
The secret number is: 83
Please input your guess.
5
You guessed: 5
```

Bạn sẽ nhận được những số ngẫu nhiên khác nhau sau mỗi lần chạy, và tất cả đều nằm trong khoảng từ 1 đến 100.

Nếu nhận được cảnh báo, bạn có thể tạm thời bỏ qua chúng.

Nếu gặp lỗi, hãy kiểm tra xem trong `Cargo.toml` bạn đã khai báo đúng hay chưa:

```
rand = "0.10.1"
```

Vì các phiên bản `rand` trong tương lai có thể thay đổi API, nhưng các phiên bản thuộc dòng `0.10` đều có thể sử dụng với code trong chương này.

## **2.4. So sánh số dự đoán với số bí mật (Comparing the Guess to the Secret Number)**

Bây giờ, chúng ta đã có dữ liệu đầu vào từ người dùng và một số ngẫu nhiên.

Bước tiếp theo là so sánh hai giá trị này.

Phần code được trình bày trong Listing 2-4.

**Lưu ý:** Code này chưa thể biên dịch thành công. Chúng ta sẽ giải thích nguyên nhân ngay sau đây.

Tệp: src/main.rs

```
use std::cmp::Ordering;
use std::io;

use rand::prelude::*;

fn main() {
    println!("Guess the number!");

    let secret_number = rand::rng().random_range(1..=100);

    println!("The secret number is: {secret_number}");

    println!("Please input your guess.");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Failed to read line");

    println!("You guessed: {guess}");

    match guess.cmp(&secret_number) {
        Ordering::Less => println!("Too small!"),
        Ordering::Greater => println!("Too big!"),
        Ordering::Equal => println!("You win!"),
    }
}
```

Listing 2-4: Xử lý những kết quả có thể xảy ra khi so sánh hai giá trị.

Đầu tiên, chúng ta thêm một câu lệnh `use`:

```
use std::cmp::Ordering;
```

Câu lệnh này đưa kiểu dữ liệu `std::cmp::Ordering` từ thư viện chuẩn vào phạm vi sử dụng.

`Ordering` cũng là một Enum và có ba Variant:

- `Less`: Giá trị thứ nhất nhỏ hơn giá trị thứ hai.
- `Greater`: Giá trị thứ nhất lớn hơn giá trị thứ hai.
- `Equal`: Hai giá trị bằng nhau.

Đây là ba kết quả có thể xảy ra khi so sánh hai giá trị.

Tiếp theo, chúng ta thêm năm dòng code ở cuối chương trình để sử dụng kiểu `Ordering`.

Phương thức `cmp` thực hiện so sánh hai giá trị và có thể được gọi trên bất kỳ kiểu dữ liệu nào hỗ trợ so sánh.

Phương thức này nhận một Reference đến giá trị mà bạn muốn so sánh.

Trong trường hợp này, chúng ta so sánh `guess` với `secret_number`.

Sau đó, phương thức trả về một Variant của Enum `Ordering` mà chúng ta đã đưa vào phạm vi sử dụng bằng câu lệnh `use`.

Chúng ta sử dụng biểu thức `match` để quyết định chương trình cần thực hiện hành động nào tiếp theo, dựa trên Variant của `Ordering` được trả về từ lời gọi `cmp`.

### **Biểu thức Match hoạt động như thế nào?**

Một biểu thức `match` được cấu thành từ nhiều **Arm (nhánh xử lý)**.

Mỗi Arm bao gồm:

- Một Pattern (Mẫu) dùng để đối chiếu với giá trị đầu vào.
- Đoạn code sẽ được thực thi nếu giá trị đầu vào khớp với Pattern đó.

Rust lấy giá trị được truyền vào `match`, sau đó lần lượt kiểm tra với Pattern của từng Arm.

Pattern và cấu trúc `match` là những tính năng mạnh mẽ của Rust.

Chúng cho phép bạn biểu diễn nhiều tình huống khác nhau mà chương trình có thể gặp phải, đồng thời giúp đảm bảo rằng bạn đã xử lý đầy đủ những trường hợp cần thiết.

Chúng ta sẽ tìm hiểu chi tiết hơn về Enum trong Chương 6 và Pattern trong Chương 19.

Hãy xem một ví dụ cụ thể với biểu thức `match` trong chương trình này.

Giả sử:

- Người dùng dự đoán số `50`.
- Số bí mật được tạo ngẫu nhiên là `38`.

Khi chương trình so sánh `50` với `38`, phương thức `cmp` trả về:

```
Ordering::Greater
```

Vì `50` lớn hơn `38`.

Biểu thức `match` nhận giá trị `Ordering::Greater` và bắt đầu kiểm tra từng Pattern.

Đầu tiên, nó kiểm tra Pattern:

```
Ordering::Less
```

Vì giá trị thực tế là `Ordering::Greater`, nên không khớp.

Do đó, Rust bỏ qua đoạn code trong Arm đầu tiên và chuyển sang Arm tiếp theo.

Pattern tiếp theo là:

```
Ordering::Greater
```

Lần này, giá trị khớp với Pattern.

Vì vậy, đoạn code tương ứng sẽ được thực thi và in thông báo:

```
Too big!
```

Biểu thức `match` kết thúc ngay sau khi tìm thấy kết quả khớp đầu tiên.

Do đó, trong trường hợp này, nó không tiếp tục kiểm tra Arm cuối cùng.

### **Lỗi biên dịch do không tương thích kiểu dữ liệu**

Code trong Listing 2-4 vẫn chưa thể biên dịch thành công.

Hãy thử chạy:

```
cargo build
```

Bạn sẽ nhận được lỗi tương tự:

```
error[E0308]: mismatched types

match guess.cmp(&secret_number) {
                ^^^^^^^^^^^^^^ expected `&String`,
                                found `&{integer}`

error: could not compile `guessing_game`
```

Nội dung cốt lõi của lỗi cho biết:

**Các kiểu dữ liệu không khớp nhau (Mismatched Types).**

Rust có hệ thống kiểu dữ liệu tĩnh mạnh mẽ (Strong, Static Type System).

Tuy nhiên, Rust cũng hỗ trợ suy luận kiểu dữ liệu (Type Inference).

Ví dụ, khi chúng ta viết:

```
let mut guess = String::new();
```

Rust có thể tự suy luận rằng `guess` phải có kiểu `String`, vì vậy chúng ta không cần khai báo kiểu dữ liệu một cách tường minh.

Trong khi đó, `secret_number` lại là một giá trị số.

Rust có một số kiểu số có thể biểu diễn giá trị từ 1 đến 100, chẳng hạn:

- `i32`: Số nguyên có dấu 32 bit.
- `u32`: Số nguyên không dấu 32 bit.
- `i64`: Số nguyên có dấu 64 bit.
- Và một số kiểu khác.

Nếu không có thông tin bổ sung, Rust mặc định sử dụng `i32` cho các số nguyên.

Vì vậy, `secret_number` hiện có kiểu `i32`, trừ khi có thông tin kiểu dữ liệu khác khiến Rust suy luận ra một kiểu số khác.

Nguyên nhân gây ra lỗi là Rust không thể trực tiếp so sánh một chuỗi (`String`) với một giá trị số.

Cuối cùng, điều chúng ta cần làm là chuyển đổi `String` nhận được từ người dùng thành một kiểu số để có thể so sánh về mặt số học với số bí mật.

Hãy thêm dòng code sau vào phần thân hàm `main`:

Tệp: src/main.rs

```
let guess: u32 = guess.trim().parse().expect("Please type a number!");
```

Toàn bộ phần code liên quan:

```
let mut guess = String::new();

io::stdin()
    .read_line(&mut guess)
    .expect("Failed to read line");

let guess: u32 = guess.trim().parse().expect("Please type a number!");

println!("You guessed: {guess}");

match guess.cmp(&secret_number) {
    Ordering::Less => println!("Too small!"),
    Ordering::Greater => println!("Too big!"),
    Ordering::Equal => println!("You win!"),
}
```

Hãy cùng phân tích dòng code mới:

```
let guess: u32 = guess.trim().parse().expect("Please type a number!");
```

Chúng ta tạo một biến có tên `guess`.

Nhưng chẳng phải chương trình đã có một biến tên `guess` rồi sao?

Đúng vậy!

Tuy nhiên, Rust cho phép chúng ta sử dụng một tính năng gọi là **Shadowing (Che khuất biến)** để thay thế giá trị và kiểu dữ liệu của biến trước đó bằng một biến mới có cùng tên.

Shadowing cho phép chúng ta tái sử dụng tên biến `guess`, thay vì phải tạo hai tên biến khác nhau, chẳng hạn như `guess_str` và `guess`.

Chúng ta sẽ tìm hiểu chi tiết hơn về Shadowing trong Chương 3.

Ở thời điểm hiện tại, bạn chỉ cần biết rằng tính năng này thường được sử dụng khi muốn chuyển đổi một giá trị từ kiểu dữ liệu này sang kiểu dữ liệu khác.

Chúng ta gán cho biến mới kết quả của biểu thức:

```
guess.trim().parse()
```

Trong biểu thức này, `guess` vẫn tham chiếu đến biến `guess` ban đầu, biến đang chứa dữ liệu đầu vào dưới dạng chuỗi.

Phương thức `trim` của một đối tượng `String` sẽ loại bỏ những khoảng trắng ở đầu và cuối chuỗi.

Chúng ta cần thực hiện việc này trước khi chuyển đổi chuỗi thành `u32`, bởi vì `u32` chỉ có thể chứa dữ liệu số.

Người dùng cần nhấn phím Enter để hoàn tất thao tác nhập dữ liệu cho `read_line`.

Thao tác này sẽ thêm một ký tự xuống dòng vào chuỗi.

Ví dụ, nếu người dùng nhập `5` rồi nhấn Enter, biến `guess` sẽ có nội dung:

```
5\n
```

Trong đó:

- `\n` đại diện cho ký tự xuống dòng (Newline).
- Trên Windows, khi nhấn Enter, chuỗi thường chứa cả ký tự xuống dòng và ký tự Carriage Return: `\r\n`.

Phương thức `trim` loại bỏ `\n` hoặc `\r\n`, giúp kết quả chỉ còn:

```
5
```

Tiếp theo, phương thức `parse` của kiểu String có nhiệm vụ chuyển đổi một chuỗi thành một kiểu dữ liệu khác.

Trong ví dụ này, chúng ta sử dụng nó để chuyển chuỗi thành số.

Chúng ta cần thông báo chính xác cho Rust kiểu số muốn chuyển đổi bằng cách khai báo:

```
let guess: u32
```

Dấu hai chấm (`:`) sau tên biến cho Rust biết rằng chúng ta đang khai báo kiểu dữ liệu của biến một cách tường minh (Type Annotation).

Rust có một số kiểu dữ liệu số được tích hợp sẵn.

Trong ví dụ này, `u32` là kiểu số nguyên không dấu 32 bit (Unsigned 32-bit Integer).

Đây là một lựa chọn mặc định phù hợp cho những số nguyên dương có kích thước nhỏ.

Chúng ta sẽ tìm hiểu những kiểu số khác trong Chương 3.

Ngoài ra, việc khai báo `u32` cho biến `guess` kết hợp với phép so sánh `secret_number` cũng khiến Rust suy luận rằng `secret_number` phải có kiểu `u32`.

Nhờ đó, hai giá trị được so sánh hiện đã có cùng kiểu dữ liệu.

**Xử lý lỗi khi chuyển đổi dữ liệu**

Phương thức `parse` chỉ hoạt động với những ký tự có thể được chuyển đổi hợp lý thành số.

Vì vậy, phương thức này có thể phát sinh lỗi.

Ví dụ, nếu chuỗi chứa:

```
A👍%
```

Thì không có cách nào chuyển đổi chuỗi này thành một số hợp lệ.

Vì quá trình chuyển đổi có thể thất bại, phương thức `parse` trả về một giá trị thuộc kiểu `Result`, tương tự như phương thức `read_line` mà chúng ta đã tìm hiểu trước đó.

Chúng ta cũng xử lý giá trị `Result` này bằng phương thức `expect`.

Nếu `parse` trả về Variant `Err` vì không thể chuyển chuỗi thành số, lời gọi `expect` sẽ khiến trò chơi dừng lại và in thông báo lỗi mà chúng ta đã truyền vào.

Ngược lại, nếu `parse` chuyển đổi chuỗi thành số thành công, nó sẽ trả về Variant `Ok` của `Result`.

Sau đó, `expect` lấy giá trị số từ `Ok` và trả về cho chương trình.

Bây giờ, hãy chạy chương trình:

```
cargo run
```

Kết quả minh họa:

```
Guess the number!
The secret number is: 58
Please input your guess.
76
You guessed: 76
Too big!
```

Rất tốt!

Ngay cả khi người dùng nhập thêm khoảng trắng trước số dự đoán, chương trình vẫn xác định chính xác giá trị người dùng đã nhập là `76`.

Hãy chạy chương trình nhiều lần để kiểm tra những hành vi khác nhau:

- Đoán đúng số bí mật.
- Đoán một số lớn hơn số bí mật.
- Đoán một số nhỏ hơn số bí mật.

Đến đây, chúng ta đã hoàn thành phần lớn chức năng của trò chơi.

Tuy nhiên, người dùng hiện chỉ có thể đoán một lần.

Hãy thay đổi điều này bằng cách bổ sung một vòng lặp!

## **2.5. Cho phép đoán nhiều lần bằng vòng lặp (Allowing Multiple Guesses with Looping)**

Từ khóa `loop` trong Rust tạo ra một vòng lặp vô hạn (Infinite Loop).

Chúng ta sẽ thêm vòng lặp để người chơi có nhiều cơ hội đoán số bí mật hơn.

Hãy cập nhật tệp `src/main.rs` như sau:

Tệp: src/main.rs

```
use std::cmp::Ordering;
use std::io;

use rand::prelude::*;

fn main() {
    println!("Guess the number!");

    let secret_number = rand::rng().random_range(1..=100);

    println!("The secret number is: {secret_number}");

    loop {
        println!("Please input your guess.");

        let mut guess = String::new();

        io::stdin()
            .read_line(&mut guess)
            .expect("Failed to read line");

        let guess: u32 = guess.trim().parse().expect("Please type a number!");

        println!("You guessed: {guess}");

        match guess.cmp(&secret_number) {
            Ordering::Less => println!("Too small!"),
            Ordering::Greater => println!("Too big!"),
            Ordering::Equal => println!("You win!"),
        }
    }
}
```

Như bạn thấy, chúng ta đã đưa toàn bộ phần code từ đoạn yêu cầu nhập số dự đoán trở đi vào bên trong vòng lặp.

Hãy đảm bảo rằng mỗi dòng code bên trong vòng lặp được thụt vào thêm bốn dấu cách.

Sau đó, chạy lại chương trình.

Bây giờ, chương trình sẽ liên tục yêu cầu người chơi nhập số dự đoán.

Tuy nhiên, điều này lại tạo ra một vấn đề mới: Có vẻ như người dùng không thể thoát khỏi trò chơi!

Người dùng luôn có thể dừng chương trình bằng cách sử dụng tổ hợp phím:

```
Ctrl + C
```

Nhưng còn một cách khác để thoát khỏi vòng lặp vô tận này.

Như đã đề cập khi tìm hiểu phương thức `parse` trong mục trước, nếu người dùng nhập một giá trị không phải số, chương trình sẽ bị lỗi và dừng lại.

Chúng ta có thể tận dụng hành vi này để cho phép người dùng thoát khỏi trò chơi.

Ví dụ:

```
cargo run
```

Kết quả:

```
Guess the number!
The secret number is: 59
Please input your guess.
45
You guessed: 45
Too small!
Please input your guess.
60
You guessed: 60
Too big!
Please input your guess.
59
You guessed: 59
You win!
Please input your guess.
quit

thread 'main' panicked at src/main.rs:
Please type a number!: ParseIntError
```

Nhập `quit` sẽ khiến trò chơi kết thúc.

Tuy nhiên, bạn sẽ nhận thấy rằng bất kỳ dữ liệu nào không phải số đều có thể khiến chương trình dừng lại.

Đây rõ ràng không phải cách xử lý tối ưu.

Ngoài ra, chúng ta cũng muốn trò chơi tự động kết thúc khi người chơi đoán đúng số bí mật.

### **2.5.1. Thoát khỏi trò chơi sau khi đoán đúng (Quitting After a Correct Guess)**

Hãy lập trình để trò chơi tự động kết thúc khi người dùng chiến thắng bằng cách thêm câu lệnh `break`.

Cập nhật phần `match` như sau:

```
match guess.cmp(&secret_number) {
    Ordering::Less => println!("Too small!"),
    Ordering::Greater => println!("Too big!"),
    Ordering::Equal => {
        println!("You win!");
        break;
    }
}
```

Việc thêm dòng:

```
break;
```

Ngay sau thông báo `You win!` khiến chương trình thoát khỏi vòng lặp khi người dùng đoán chính xác số bí mật.

Thoát khỏi vòng lặp đồng nghĩa với việc kết thúc chương trình, bởi vì vòng lặp chính là phần cuối cùng trong hàm `main`.

### **2.5.2. Xử lý dữ liệu đầu vào không hợp lệ (Handling Invalid Input)**

Để cải thiện hành vi của trò chơi, thay vì khiến chương trình bị lỗi khi người dùng nhập dữ liệu không phải số, chúng ta sẽ thay đổi để trò chơi bỏ qua dữ liệu không hợp lệ và tiếp tục cho phép người dùng đoán.

Chúng ta có thể thực hiện điều này bằng cách thay đổi dòng code chuyển đổi `guess` từ `String` sang `u32`.

Đây là phiên bản được trình bày trong Listing 2-5.

Tệp: src/main.rs

```
use std::cmp::Ordering;
use std::io;

use rand::prelude::*;

fn main() {
    println!("Guess the number!");

    let secret_number = rand::rng().random_range(1..=100);

    println!("The secret number is: {secret_number}");

    loop {
        println!("Please input your guess.");

        let mut guess = String::new();

        io::stdin()
            .read_line(&mut guess)
            .expect("Failed to read line");

        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => continue,
        };

        println!("You guessed: {guess}");

        match guess.cmp(&secret_number) {
            Ordering::Less => println!("Too small!"),
            Ordering::Greater => println!("Too big!"),
            Ordering::Equal => {
                println!("You win!");
                break;
            }
        }
    }
}
```

Listing 2-5: Bỏ qua dữ liệu dự đoán không phải số và yêu cầu người dùng nhập lại thay vì khiến chương trình bị lỗi.

Chúng ta đã thay thế lời gọi `expect` bằng một biểu thức `match`.

Mục đích là chuyển từ cách xử lý khiến chương trình dừng lại khi xảy ra lỗi sang cách xử lý lỗi một cách chủ động.

Hãy nhớ rằng phương thức `parse` trả về một giá trị thuộc kiểu `Result`.

`Result` là một Enum có hai Variant:

- `Ok`
- `Err`

Chúng ta sử dụng biểu thức `match` để xử lý kết quả này, tương tự cách đã làm với giá trị `Ordering` được trả về từ phương thức `cmp`.

**Trường hợp 1: Chuyển đổi thành công**

Nếu `parse` có thể chuyển đổi chuỗi thành số thành công, nó sẽ trả về giá trị `Ok` chứa số vừa được chuyển đổi.

Giá trị `Ok` sẽ khớp với Pattern của Arm đầu tiên:

```
Ok(num) => num,
```

Biểu thức `match` sẽ lấy giá trị `num` được chứa bên trong `Ok` và trả về giá trị đó.

Số này sau đó sẽ được gán vào biến `guess` mới mà chúng ta đang tạo.

**Trường hợp 2: Chuyển đổi thất bại**

Nếu `parse` không thể chuyển đổi chuỗi thành số, nó sẽ trả về giá trị `Err` chứa thêm thông tin về lỗi.

Giá trị `Err` không khớp với Pattern `Ok(num)` của Arm đầu tiên.

Tuy nhiên, nó sẽ khớp với Pattern của Arm thứ hai:

```
Err(_) => continue,
```

Dấu gạch dưới `_` là một Pattern có khả năng khớp với mọi giá trị.

Trong ví dụ này, chúng ta muốn xử lý tất cả giá trị `Err`, bất kể chúng chứa thông tin lỗi gì.

Khi đó, chương trình sẽ thực thi:

```
continue;
```

Lệnh `continue` yêu cầu chương trình bỏ qua phần code còn lại của vòng lặp hiện tại và chuyển sang lần lặp tiếp theo.

Nói cách khác, chương trình sẽ bỏ qua dữ liệu không hợp lệ và yêu cầu người dùng nhập số dự đoán mới.

Như vậy, chúng ta đã xử lý được các lỗi có thể xảy ra trong quá trình chuyển đổi dữ liệu bằng `parse`.

Bây giờ, mọi thứ trong chương trình sẽ hoạt động như mong đợi.

Hãy thử chạy:

```
cargo run
```

Kết quả:

```
Guess the number!
The secret number is: 61
Please input your guess.
10
You guessed: 10
Too small!
Please input your guess.
99
You guessed: 99
Too big!
Please input your guess.
foo
Please input your guess.
61
You guessed: 61
You win!
```

Rất tốt!

Chỉ với một thay đổi nhỏ, chúng ta đã có thể xử lý dữ liệu đầu vào không hợp lệ mà không khiến chương trình bị dừng đột ngột.

Người dùng có thể nhập dữ liệu không phải số, chương trình sẽ bỏ qua dữ liệu đó và tiếp tục yêu cầu một số dự đoán mới.

Cuối cùng, chúng ta chỉ còn một thay đổi nhỏ để hoàn thiện trò chơi.

Hãy nhớ rằng chương trình vẫn đang in số bí mật ra màn hình.

Điều này hữu ích trong quá trình kiểm thử, nhưng lại phá hỏng trải nghiệm của trò chơi.

Hãy xóa dòng `println!` có nhiệm vụ in số bí mật.

Listing 2-6 trình bày phiên bản code cuối cùng.

Tệp: src/main.rs

```
use std::cmp::Ordering;
use std::io;

use rand::prelude::*;

fn main() {
    println!("Guess the number!");

    let secret_number = rand::rng().random_range(1..=100);

    loop {
        println!("Please input your guess.");

        let mut guess = String::new();

        io::stdin()
            .read_line(&mut guess)
            .expect("Failed to read line");

        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => continue,
        };

        println!("You guessed: {guess}");

        match guess.cmp(&secret_number) {
            Ordering::Less => println!("Too small!"),
            Ordering::Greater => println!("Too big!"),
            Ordering::Equal => {
                println!("You win!");
                break;
            }
        }
    }
}
```

Listing 2-6: Code hoàn chỉnh của trò chơi đoán số.

Bây giờ, trò chơi đã hoàn thành!

Bạn có thể chạy chương trình bằng:

```
cargo run
```

Chương trình sẽ tạo một số bí mật ngẫu nhiên từ 1 đến 100 và yêu cầu người dùng đoán.

Nếu đoán sai, chương trình sẽ thông báo số dự đoán quá lớn hay quá nhỏ.

Nếu nhập dữ liệu không hợp lệ, chương trình sẽ bỏ qua dữ liệu đó và yêu cầu nhập lại.

Nếu đoán đúng, chương trình sẽ thông báo chiến thắng và kết thúc.

# **2.6. Tổng kết chương (Summary)**

Trong chương này, chúng ta đã xây dựng một trò chơi đoán số hoàn chỉnh bằng cách kết hợp nhiều khái niệm cơ bản của Rust.

Bạn đã tìm hiểu cách:

- Sử dụng `let` để khai báo biến.
- Sử dụng `String` và `String::new()` để lưu trữ dữ liệu đầu vào.
- Sử dụng `std::io` để nhận dữ liệu từ bàn phím.
- Sử dụng `read_line` để đọc dữ liệu đầu vào.
- Xử lý kết quả có thể thất bại bằng kiểu `Result`.
- Sử dụng `expect` để xử lý trường hợp xảy ra lỗi.
- Sử dụng `println!` để in dữ liệu và Placeholder.
- Sử dụng crate bên ngoài thông qua Cargo.
- Tạo số ngẫu nhiên bằng crate `rand`.
- Sử dụng `match` để xử lý nhiều trường hợp khác nhau.
- Sử dụng Enum `Ordering` để so sánh hai giá trị.
- Sử dụng `parse` để chuyển đổi chuỗi thành số.
- Sử dụng Shadowing để tái sử dụng tên biến.
- Sử dụng `loop`, `break` và `continue` để điều khiển vòng lặp.
- Xử lý dữ liệu đầu vào không hợp lệ mà không khiến chương trình bị dừng.

Bạn đã xây dựng được một chương trình Rust thực tế đầu tiên!

Trong Chương 3, chúng ta sẽ tìm hiểu những khái niệm lập trình phổ biến hơn, đồng thời đi sâu vào cách Rust xử lý biến, kiểu dữ liệu, hàm và luồng điều khiển.

## **Tổng kết kiến thức quan trọng của Chương 2**

| Thành phần      | Chức năng                                                 |
| --------------- | --------------------------------------------------------- |
| `let`           | Khai báo biến.                                            |
| `mut`           | Cho phép thay đổi giá trị biến.                           |
| `String::new()` | Tạo một chuỗi rỗng mới.                                   |
| `std::io`       | Thư viện nhập/xuất dữ liệu.                               |
| `stdin()`       | Truy cập luồng nhập chuẩn.                                |
| `read_line()`   | Đọc dữ liệu từ bàn phím.                                  |
| `&mut`          | Tạo Mutable Reference.                                    |
| `Result`        | Biểu diễn kết quả thành công hoặc thất bại.               |
| `Ok` / `Err`    | Hai Variant của `Result`.                                 |
| `expect()`      | Lấy giá trị thành công hoặc dừng chương trình khi có lỗi. |
| `trim()`        | Loại bỏ khoảng trắng ở đầu và cuối chuỗi.                 |
| `parse()`       | Chuyển đổi chuỗi sang kiểu dữ liệu khác.                  |
| `match`         | Đối chiếu và xử lý các trường hợp.                        |
| `Ordering`      | Biểu diễn kết quả so sánh.                                |
| `loop`          | Tạo vòng lặp vô hạn.                                      |
| `break`         | Thoát khỏi vòng lặp.                                      |
| `continue`      | Chuyển sang lần lặp tiếp theo.                            |
| `rand`          | Crate hỗ trợ tạo số ngẫu nhiên.                           |
| `Cargo.toml`    | Khai báo cấu hình và dependency.                          |
| `Cargo.lock`    | Khóa phiên bản dependency đã được lựa chọn.               |

## **Tiến độ học sách**

**Chapter 2 – Programming a Guessing Game**

Hoàn thành

2.1 Setting Up a New Project · 2.2 Processing a Guess · 2.3 Generating a Secret Number · 2.4 Comparing the Guess · 2.5 Multiple Guesses · 2.6 Summary

**Chương tiếp theo: Chapter 3 – Common Programming Concepts**

Nội dung chính:

- Variables and Mutability.
- Data Types.
- Functions.
- Comments.
- Control Flow.

Nguồn đối chiếu: [The Rust Programming Language – Chapter 2: Programming a Guessing Game](https://doc.rust-lang.org/stable/book/ch02-00-guessing-game-tutorial.html?utm_source=chatgpt.com).

**Lưu ý về phiên bản:** Bản dịch này bám theo tài liệu Rust Book hiện tại, sử dụng Edition 2024 và `rand = "0.10.1"`. Vì vậy, code có thể khác các hướng dẫn Rust cũ sử dụng `rand 0.8` hoặc `rand 0.9`.

---
# **CHƯƠNG 3: CÁC KHÁI NIỆM LẬP TRÌNH PHỔ BIẾN**

*(Common Programming Concepts)*

Trong chương này, chúng ta sẽ tìm hiểu những khái niệm xuất hiện trong hầu hết các ngôn ngữ lập trình và cách chúng hoạt động trong Rust.

Nhiều ngôn ngữ lập trình có những khái niệm nền tảng tương tự nhau. Những khái niệm được trình bày trong chương này không phải là đặc điểm riêng của Rust. Tuy nhiên, chúng ta sẽ tìm hiểu chúng trong ngữ cảnh của Rust và giải thích những quy ước khi sử dụng chúng.

Cụ thể, bạn sẽ học về:

1. **Variables and Mutability:** Biến và khả năng thay đổi giá trị.
2. **Data Types:** Các kiểu dữ liệu.
3. **Functions:** Hàm.
4. **Comments:** Chú thích trong code.
5. **Control Flow:** Luồng điều khiển chương trình.

Đây là những nền tảng xuất hiện trong mọi chương trình Rust. Nắm vững chúng ngay từ đầu sẽ giúp bạn xây dựng nền tảng kiến thức vững chắc để tiếp tục học Rust.

## **Từ khóa trong Rust (Keywords)**

Ngôn ngữ Rust có một tập hợp các từ khóa (Keywords) được dành riêng để sử dụng cho những mục đích của ngôn ngữ, tương tự như nhiều ngôn ngữ lập trình khác.

Bạn cần lưu ý rằng không thể sử dụng những từ này làm tên biến hoặc tên hàm.

Phần lớn từ khóa có ý nghĩa đặc biệt và được sử dụng để thực hiện những công việc khác nhau trong chương trình Rust.

Một số từ khóa hiện chưa có chức năng cụ thể, nhưng đã được dành riêng để sử dụng cho những tính năng có thể được bổ sung vào Rust trong tương lai.

Bạn có thể tìm thấy danh sách đầy đủ các từ khóa trong Phụ lục A (Appendix A).

# **3.1. Biến và khả năng thay đổi giá trị (Variables and Mutability)**

Như đã đề cập trong Chương 2, mặc định các biến trong Rust là không thể thay đổi giá trị (Immutable).

Đây là một trong nhiều cách Rust khuyến khích bạn viết code theo hướng an toàn và dễ dàng xử lý lỗi.

Tuy nhiên, bạn vẫn có thể thay đổi giá trị của biến nếu muốn. Hãy cùng tìm hiểu cách thức hoạt động của tính năng này và lý do tại sao Rust khuyến khích sử dụng biến Immutable theo mặc định.

Khi một biến là Immutable, sau khi đã gán giá trị cho nó, bạn không thể thay đổi giá trị đó.

Để minh họa, hãy tạo một dự án mới có tên `variables` bằng Cargo:

```
cargo new variables
cd variables
```

Sau đó, mở tệp `src/main.rs` và thay thế nội dung bằng đoạn code sau:

Tệp: src/main.rs

```
fn main() {
    let x = 5;
    println!("The value of x is: {x}");
    x = 6;
    println!("The value of x is: {x}");
}
```

Lưu tệp và chạy chương trình bằng lệnh:

```
cargo run
```

Bạn sẽ nhận được thông báo lỗi tương tự:

```
error[E0384]: cannot assign twice to immutable variable `x`
 --> src/main.rs:4:5
  |
2 |     let x = 5;
  |         - first assignment to `x`
3 |     println!("The value of x is: {x}");
4 |     x = 6;
  |     ^^^^^ cannot assign twice to immutable variable
```

Ví dụ này cho thấy trình biên dịch giúp bạn phát hiện lỗi ngay từ sớm.

Lỗi này cho biết bạn không thể gán giá trị mới cho biến Immutable `x`.

Điều này rất quan trọng vì những tình huống như vậy có thể dẫn đến lỗi trong quá trình thực thi chương trình.

Nếu một phần code giả định rằng giá trị của biến không bao giờ thay đổi, nhưng một phần code khác lại thay đổi giá trị đó, phần code đầu tiên có thể không hoạt động như mong đợi.

Nguyên nhân khiến Rust mặc định sử dụng biến Immutable là vì chương trình sẽ dễ hiểu và dễ dự đoán hơn khi các giá trị không thay đổi.

Tuy nhiên, khả năng thay đổi giá trị vẫn rất hữu ích trong nhiều trường hợp. Vì vậy, Rust cho phép bạn khai báo biến Mutable bằng cách sử dụng từ khóa `mut`.

Hãy thay đổi chương trình như sau:

```
fn main() {
    let mut x = 5;
    println!("The value of x is: {x}");
    x = 6;
    println!("The value of x is: {x}");
}
```

Bây giờ, chương trình có thể biên dịch và chạy thành công:

```
The value of x is: 5
The value of x is: 6
```

Việc thêm `mut` trước tên biến cho biết rằng biến này có thể thay đổi giá trị.

Khi sử dụng `mut`, bạn đang thể hiện rõ ý định rằng giá trị của biến có thể được thay đổi trong quá trình thực thi chương trình.

Đây cũng là một lời nhắc dành cho những người khác khi đọc code: Giá trị của biến này có thể thay đổi ở những vị trí khác trong chương trình.

## **3.1.1. Khai báo hằng số (Declaring Constants)**

Tương tự như biến Immutable, **Constant (Hằng số)** là một giá trị được gắn với một tên và không được phép thay đổi.

Tuy nhiên, giữa hằng số và biến có một số điểm khác biệt.

**Thứ nhất: Không thể sử dụng&#x20;**`mut`**&#x20;với hằng số.**

Hằng số không chỉ đơn thuần là Immutable theo mặc định mà luôn luôn Immutable.

Bạn khai báo hằng số bằng từ khóa `const` thay vì `let`.

Ngoài ra, bạn bắt buộc phải khai báo kiểu dữ liệu của giá trị hằng số một cách tường minh.

Chúng ta sẽ tìm hiểu về kiểu dữ liệu và khai báo kiểu dữ liệu trong phần tiếp theo. Hiện tại, bạn chỉ cần nhớ rằng kiểu dữ liệu của hằng số luôn phải được khai báo.

**Thứ hai: Hằng số có thể được khai báo ở bất kỳ phạm vi nào.**

Bạn có thể khai báo hằng số trong mọi Scope, bao gồm cả phạm vi toàn cục (Global Scope).

Điều này khiến hằng số trở nên hữu ích khi nhiều phần khác nhau trong chương trình cần sử dụng cùng một giá trị.

**Thứ ba: Hằng số chỉ được gán bằng biểu thức hằng (Constant Expression).**

Bạn không thể gán cho hằng số kết quả của một giá trị chỉ có thể được tính toán trong thời gian chạy chương trình (Runtime).

Ví dụ khai báo hằng số:

```
const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3;
```

Tên của hằng số là `THREE_HOURS_IN_SECONDS`.

Giá trị của nó được tính bằng phép nhân:

- `60`: Số giây trong một phút.
- `60`: Số phút trong một giờ.
- `3`: Số giờ mà chúng ta muốn tính.

Quy ước đặt tên hằng số trong Rust là viết tất cả chữ cái bằng chữ in hoa và sử dụng dấu gạch dưới (`_`) để phân tách các từ.

Trình biên dịch có thể tính toán một tập hợp giới hạn các phép toán ngay trong thời gian biên dịch (Compile Time).

Nhờ vậy, chúng ta có thể viết biểu thức:

```
60 * 60 * 3
```

Thay vì ghi trực tiếp giá trị:

```
10800
```

Cách viết này giúp ý nghĩa của hằng số dễ hiểu và dễ kiểm tra hơn.

Bạn có thể tham khảo mục Constant Evaluation trong Rust Reference để tìm hiểu những phép toán được phép sử dụng khi khai báo hằng số.

Hằng số có hiệu lực trong toàn bộ thời gian chương trình chạy, bên trong phạm vi mà chúng được khai báo.

Đặc điểm này khiến hằng số phù hợp để lưu trữ những giá trị thuộc phạm vi nghiệp vụ của ứng dụng mà nhiều phần trong chương trình cần biết.

Ví dụ:

- Điểm số tối đa mà một người chơi có thể đạt được.
- Tốc độ ánh sáng.
- Giới hạn số lượng phần tử.
- Thời gian chờ mặc định.

Việc đặt tên cho những giá trị được viết cố định trong chương trình (Hardcoded Values) bằng hằng số giúp người bảo trì code sau này hiểu được ý nghĩa của chúng.

Ngoài ra, nếu cần thay đổi giá trị, bạn chỉ cần chỉnh sửa tại một vị trí duy nhất trong code.

## **3.1.2. Shadowing – Che khuất biến**

Như đã thấy trong trò chơi đoán số ở Chương 2, Rust cho phép bạn khai báo một biến mới có cùng tên với một biến đã tồn tại trước đó.

Lập trình viên Rust gọi hiện tượng này là **Shadowing (Che khuất biến)**.

Điều đó có nghĩa là khi sử dụng tên biến, trình biên dịch sẽ nhận diện biến được khai báo sau cùng.

Biến mới sẽ che khuất biến cũ và tiếp tục được sử dụng cho đến khi chính nó bị một biến khác che khuất hoặc phạm vi chứa nó kết thúc.

Bạn có thể thực hiện Shadowing bằng cách sử dụng lại tên biến cũ và lặp lại từ khóa `let` như sau:

Tệp: src/main.rs

```
fn main() {
    let x = 5;

    let x = x + 1;

    {
        let x = x * 2;
        println!("The value of x in the inner scope is: {x}");
    }

    println!("The value of x is: {x}");
}
```

Hãy phân tích chương trình trên theo từng bước:

**Bước 1:** Khai báo biến `x` với giá trị ban đầu là `5`.

```
let x = 5;
```

**Bước 2:** Khai báo một biến mới cũng có tên `x`, sử dụng giá trị của biến trước đó cộng thêm `1`.

```
let x = x + 1;
```

Lúc này, biến `x` mới có giá trị `6` và che khuất biến `x` cũ.

**Bước 3:** Tạo một Scope bên trong bằng cặp dấu ngoặc nhọn `{}`.

```
{
    let x = x * 2;
    println!("The value of x in the inner scope is: {x}");
}
```

Bên trong Scope này, chúng ta tiếp tục khai báo một biến `x` mới.

Giá trị của nó bằng giá trị `x` hiện tại nhân với `2`, tức là:

\\[ 6 \times 2 = 12 \\]

Vì vậy, giá trị được in ra bên trong Scope là `12`.

**Bước 4:** Khi Scope bên trong kết thúc, biến `x` được khai báo trong Scope đó không còn hiệu lực.

Biến `x` bên ngoài lại trở thành biến được sử dụng.

Do đó, giá trị được in ra ở dòng cuối cùng là `6`.

Kết quả chương trình:

```
The value of x in the inner scope is: 12
The value of x is: 6
```

### **Shadowing khác gì với&#x20;**`mut`**?**

Shadowing và việc sử dụng `mut` có vẻ giống nhau vì cả hai đều cho phép chúng ta tiếp tục sử dụng cùng một tên biến sau khi giá trị thay đổi.

Tuy nhiên, chúng có sự khác biệt quan trọng.

| Tiêu chí                           | `mut`                       | Shadowing               |
| ---------------------------------- | --------------------------- | ----------------------- |
| Cú pháp                            | `let mut x = 5;`            | `let x = 5; let x = 6;` |
| Khai báo biến mới                  | Không                       | Có                      |
| Có cần `let` khi thay đổi giá trị? | Không                       | Có                      |
| Thay đổi kiểu dữ liệu              | Không thể chỉ bằng phép gán | Có thể                  |
| Biến cũ                            | Vẫn là cùng một biến        | Bị biến mới che khuất   |

Ví dụ, với `mut`:

```
let mut spaces = "   ";
spaces = spaces.len();
```

Code này không biên dịch được vì biến `spaces` ban đầu có kiểu `&str`, trong khi giá trị mới có kiểu `usize`.

Nhưng nếu sử dụng Shadowing:

```
let spaces = "   ";
let spaces = spaces.len();
```

Code sẽ biên dịch thành công.

Lý do là chúng ta đang tạo một biến mới có cùng tên, nhưng kiểu dữ liệu có thể khác với biến trước đó.

Nhờ Shadowing, bạn có thể thực hiện một số phép chuyển đổi trên giá trị, sau đó tiếp tục sử dụng tên biến cũ mà không cần tạo nhiều tên biến khác nhau.

Đây cũng chính là cách chúng ta đã sử dụng trong Chương 2 khi chuyển dữ liệu đầu vào từ `String` sang `u32`.

# **3.2. Các kiểu dữ liệu (Data Types)**

Mỗi giá trị trong Rust đều thuộc một kiểu dữ liệu nhất định.

Kiểu dữ liệu cho Rust biết loại dữ liệu đang được sử dụng để trình biên dịch có thể xác định cách xử lý dữ liệu đó.

Trong phần này, chúng ta sẽ tìm hiểu hai nhóm kiểu dữ liệu:

1. **Scalar Types:** Kiểu dữ liệu đơn.
2. **Compound Types:** Kiểu dữ liệu tổng hợp.

Hãy nhớ rằng Rust là một ngôn ngữ có kiểu dữ liệu tĩnh (Statically Typed Language).

Điều này có nghĩa là Rust phải xác định được kiểu dữ liệu của tất cả biến tại thời điểm biên dịch (Compile Time).

Thông thường, trình biên dịch có thể tự suy luận kiểu dữ liệu dựa trên giá trị được gán và cách chúng ta sử dụng biến.

Tuy nhiên, trong một số trường hợp có nhiều kiểu dữ liệu có thể được sử dụng, chúng ta phải khai báo kiểu dữ liệu một cách tường minh.

Ví dụ, trong Chương 2, khi chuyển đổi một `String` thành kiểu số bằng phương thức `parse`, chúng ta đã phải khai báo kiểu dữ liệu:

```
let guess: u32 = "42".parse().expect("Not a number!");
```

Nếu không khai báo `: u32`, Rust sẽ báo lỗi vì trình biên dịch không đủ thông tin để xác định kiểu dữ liệu mà bạn muốn sử dụng.

Ví dụ:

```
let guess = "42".parse().expect("Not a number!");
```

Lỗi có nội dung tương tự:

```
error[E0284]: type annotations needed
```

Trình biên dịch yêu cầu bạn cung cấp thêm thông tin về kiểu dữ liệu.

Bạn sẽ gặp những cách khai báo kiểu dữ liệu khác nhau trong các phần tiếp theo.

## **3.2.1. Kiểu dữ liệu đơn (Scalar Types)**

Kiểu dữ liệu Scalar đại diện cho một giá trị đơn lẻ.

Rust có bốn nhóm Scalar Type chính:

1. Integer (Số nguyên).
2. Floating-Point Numbers (Số thực dấu phẩy động).
3. Boolean (Kiểu logic).
4. Character (Ký tự).

Bạn có thể đã quen thuộc với những kiểu dữ liệu này từ các ngôn ngữ lập trình khác.

Bây giờ, chúng ta sẽ tìm hiểu cách chúng hoạt động trong Rust.

### **Kiểu số nguyên (Integer Types)**

Số nguyên là những số không có phần thập phân.

Trong Chương 2, chúng ta đã sử dụng một kiểu số nguyên là `u32`.

Khai báo kiểu `u32` cho biết giá trị tương ứng phải là một số nguyên không dấu (Unsigned Integer) và sử dụng 32 bit bộ nhớ.

Các kiểu số nguyên được tích hợp sẵn trong Rust được trình bày trong bảng sau.

**Bảng 3-1: Các kiểu số nguyên trong Rust**

| Kích thước          | Có dấu (Signed) | Không dấu (Unsigned) |
| ------------------- | --------------- | -------------------- |
| 8 bit               | `i8`            | `u8`                 |
| 16 bit              | `i16`           | `u16`                |
| 32 bit              | `i32`           | `u32`                |
| 64 bit              | `i64`           | `u64`                |
| 128 bit             | `i128`          | `u128`               |
| Phụ thuộc kiến trúc | `isize`         | `usize`              |

Mỗi kiểu số nguyên có thể là Signed hoặc Unsigned và có kích thước được xác định rõ ràng.

**Signed và Unsigned khác nhau như thế nào?**

- Signed: Có thể biểu diễn số âm và số dương.
- Unsigned: Chỉ biểu diễn số không và số dương.

Bạn có thể hình dung tương tự cách viết số trên giấy:

- Khi dấu của số có ý nghĩa, chúng ta sử dụng dấu cộng hoặc dấu trừ.
- Khi chắc chắn số luôn không âm, chúng ta có thể biểu diễn mà không cần dấu.

Các số Signed được lưu trữ bằng phương pháp biểu diễn số bù hai (Two's Complement).

Với một kiểu số nguyên Signed có kích thước \\(n\\) bit, phạm vi giá trị có thể biểu diễn là:

\\[ -2^{n-1} \text{ đến } 2^{n-1}-1 \\]

Ví dụ, `i8` có thể lưu trữ các giá trị từ:

\\[ -128 \text{ đến } 127 \\]

Trong khi đó, kiểu Unsigned có thể lưu trữ giá trị từ:

\\[ 0 \text{ đến } 2^n-1 \\]

Ví dụ, `u8` có thể lưu trữ các giá trị từ:

\\[ 0 \text{ đến } 255 \\]

Ngoài ra, hai kiểu `isize` và `usize` phụ thuộc vào kiến trúc của máy tính mà chương trình đang chạy:

- Trên kiến trúc 64 bit: Sử dụng 64 bit.
- Trên kiến trúc 32 bit: Sử dụng 32 bit.

Thông thường, `usize` được sử dụng khi truy cập phần tử trong một Collection (Tập hợp dữ liệu), chẳng hạn như chỉ số của một phần tử trong mảng.

### **Các cách viết số nguyên (Integer Literals)**

Rust cho phép viết số nguyên theo nhiều hệ cơ số khác nhau.

**Bảng 3-2: Các cách biểu diễn số nguyên trong Rust**

| Hệ biểu diễn                | Ví dụ         |
| --------------------------- | ------------- |
| Thập phân (Decimal)         | `98_222`      |
| Thập lục phân (Hexadecimal) | `0xff`        |
| Bát phân (Octal)            | `0o77`        |
| Nhị phân (Binary)           | `0b1111_0000` |
| Byte (chỉ `u8`)             | `b'A'`        |

Đối với những số có thể thuộc nhiều kiểu dữ liệu khác nhau, bạn có thể thêm hậu tố kiểu dữ liệu (Type Suffix) để chỉ định kiểu mong muốn.

Ví dụ:

```
let x = 57u8;
```

Ở đây, hậu tố `u8` cho biết giá trị `57` thuộc kiểu số nguyên không dấu 8 bit.

Ngoài ra, bạn có thể sử dụng dấu gạch dưới `_` để phân tách các chữ số, giúp số dễ đọc hơn.

Ví dụ:

```
let x = 1_000;
```

Giá trị này hoàn toàn giống với:

```
let x = 1000;
```

### **Nên sử dụng kiểu số nguyên nào?**

Nếu chưa chắc chắn nên sử dụng kiểu nào, bạn có thể bắt đầu với những giá trị mặc định của Rust.

Theo mặc định, Rust sử dụng `i32` cho các số nguyên.

Trường hợp phổ biến nhất cần sử dụng `isize` hoặc `usize` là khi truy cập một phần tử trong Collection.

### **Tràn số nguyên (Integer Overflow)**

Giả sử bạn có một biến thuộc kiểu `u8`, có thể lưu trữ giá trị từ `0` đến `255`.

Nếu bạn cố gắng thay đổi giá trị của biến thành một số nằm ngoài phạm vi này, chẳng hạn `256`, hiện tượng **Integer Overflow (Tràn số nguyên)** sẽ xảy ra.

Tùy thuộc vào chế độ biên dịch, Rust có thể xử lý tình huống này theo hai cách khác nhau.

**Trong chế độ Debug:**

Khi biên dịch ở chế độ Debug, Rust thực hiện kiểm tra tràn số nguyên.

Nếu xảy ra Overflow, chương trình sẽ bị Panic trong thời gian chạy (Runtime).

Panic là thuật ngữ Rust sử dụng khi chương trình kết thúc do gặp lỗi không thể tiếp tục xử lý theo cách thông thường.

Chúng ta sẽ tìm hiểu chi tiết hơn về Panic trong Chương 9, mục Unrecoverable Errors with `panic!`.

**Trong chế độ Release:**

Khi biên dịch với tùy chọn:

```
cargo build --release
```

Rust không thực hiện những kiểm tra Overflow gây Panic như chế độ Debug.

Thay vào đó, nếu xảy ra Overflow, Rust thực hiện phép cuộn vòng theo biểu diễn số bù hai (Two's Complement Wrapping).

Điều này có nghĩa là giá trị vượt quá giới hạn tối đa sẽ quay vòng về giá trị nhỏ nhất mà kiểu dữ liệu có thể lưu trữ.

Ví dụ với `u8`:

| Giá trị trước Overflow | Giá trị sau khi cuộn vòng |
| ---------------------- | ------------------------- |
| 256                    | 0                         |
| 257                    | 1                         |
| 258                    | 2                         |

Chương trình không bị Panic, nhưng biến sẽ chứa một giá trị có thể hoàn toàn khác với điều bạn mong đợi.

Việc dựa vào hành vi cuộn vòng mặc định của Integer Overflow được xem là một lỗi cần tránh.

Nếu muốn chủ động xử lý khả năng xảy ra Overflow, thư viện chuẩn Rust cung cấp bốn nhóm phương thức cho các kiểu số nguyên:

| Nhóm phương thức | Chức năng                                                                    |
| ---------------- | ---------------------------------------------------------------------------- |
| `wrapping_*`     | Thực hiện cuộn vòng trong mọi chế độ biên dịch. Ví dụ: `wrapping_add`.       |
| `checked_*`      | Trả về `None` nếu xảy ra Overflow.                                           |
| `overflowing_*`  | Trả về giá trị kết quả và một Boolean cho biết có xảy ra Overflow hay không. |
| `saturating_*`   | Giới hạn kết quả ở giá trị nhỏ nhất hoặc lớn nhất của kiểu dữ liệu.          |

Các phương thức này giúp bạn kiểm soát Overflow một cách tường minh, thay vì phụ thuộc vào hành vi mặc định.

### **Kiểu số thực dấu phẩy động (Floating-Point Types)**

Rust có hai kiểu dữ liệu nguyên thủy dành cho số thực dấu phẩy động:

- `f32`: Số thực sử dụng 32 bit.
- `f64`: Số thực sử dụng 64 bit.

Theo mặc định, Rust sử dụng `f64`.

Nguyên nhân là vì trên các CPU hiện đại, `f64` có tốc độ xử lý gần tương đương `f32`, nhưng lại cung cấp độ chính xác cao hơn.

Tất cả các kiểu số thực trong Rust đều là kiểu có dấu (Signed).

Ví dụ:

```
fn main() {
    let x = 2.0;       // f64

    let y: f32 = 3.0;  // f32
}
```

Các số thực dấu phẩy động trong Rust được biểu diễn theo tiêu chuẩn IEEE-754.

### **Các phép toán số học (Numeric Operations)**

Rust hỗ trợ những phép toán cơ bản dành cho các kiểu số, bao gồm:

- Cộng.
- Trừ.
- Nhân.
- Chia.
- Chia lấy phần dư.

Đối với phép chia số nguyên, Rust loại bỏ phần thập phân theo hướng tiến về 0 để thu được kết quả là số nguyên gần nhất.

Ví dụ:

Tệp: src/main.rs

```
fn main() {
    // Phép cộng
    let sum = 5 + 10;

    // Phép trừ
    let difference = 95.5 - 4.3;

    // Phép nhân
    let product = 4 * 30;

    // Phép chia
    let quotient = 56.7 / 32.2;
    let truncated = -5 / 3; // Kết quả là -1

    // Phép chia lấy phần dư
    let remainder = 43 % 5;
}
```

Mỗi biểu thức trong những câu lệnh trên sử dụng một toán tử số học và trả về một giá trị duy nhất. Giá trị đó sau đó được gán cho một biến.

Bạn có thể tìm thấy danh sách đầy đủ các toán tử mà Rust cung cấp trong Phụ lục B (Appendix B).

### **Kiểu Boolean (The Boolean Type)**

Tương tự như phần lớn các ngôn ngữ lập trình khác, kiểu Boolean trong Rust có hai giá trị:

- `true`: Đúng.
- `false`: Sai.

Một giá trị Boolean có kích thước 1 byte.

Kiểu dữ liệu Boolean trong Rust được khai báo bằng từ khóa `bool`.

Ví dụ:

```
fn main() {
    let t = true;

    let f: bool = false; // Khai báo kiểu dữ liệu tường minh
}
```

Cách sử dụng Boolean phổ biến nhất là trong các biểu thức điều kiện, chẳng hạn như biểu thức `if`.

Chúng ta sẽ tìm hiểu chi tiết về `if` trong mục Control Flow của chương này.

### **Kiểu ký tự (The Character Type)**

Kiểu `char` trong Rust là kiểu dữ liệu nguyên thủy dùng để biểu diễn một giá trị Unicode Scalar.

Ví dụ khai báo biến kiểu `char`:

```
fn main() {
    let c = 'z';
    let z: char = 'ℤ'; // Khai báo kiểu dữ liệu tường minh
    let heart_eyed_cat = '😻';
}
```

Hãy chú ý sự khác biệt giữa cách viết ký tự và chuỗi ký tự:

- Ký tự sử dụng dấu nháy đơn `' '`.
- Chuỗi ký tự sử dụng dấu nháy kép `" "`.

Kiểu `char` trong Rust có kích thước 4 byte và biểu diễn một giá trị Unicode Scalar.

Điều này có nghĩa là `char` có thể biểu diễn nhiều ký tự hơn rất nhiều so với bộ ký tự ASCII thông thường.

Các giá trị hợp lệ bao gồm:

- Các chữ cái có dấu.
- Ký tự tiếng Trung.
- Ký tự tiếng Nhật.
- Ký tự tiếng Hàn.
- Emoji.
- Khoảng trắng có độ rộng bằng 0 (Zero-Width Space).

Phạm vi giá trị Unicode Scalar mà `char` có thể biểu diễn là:

- Từ `U+0000` đến `U+D7FF`.
- Từ `U+E000` đến `U+10FFFF`.

Tuy nhiên, cần lưu ý rằng trong Unicode, khái niệm một "ký tự" không đơn giản như cách chúng ta thường hình dung.

Vì vậy, cách con người nhận biết một ký tự có thể không hoàn toàn tương ứng với cách kiểu `char` trong Rust biểu diễn dữ liệu.

Chúng ta sẽ tìm hiểu chi tiết hơn về vấn đề này trong Chương 8, mục Storing UTF-8 Encoded Text with Strings.

## **3.2.2. Kiểu dữ liệu tổng hợp (Compound Types)**

Compound Types cho phép nhóm nhiều giá trị lại với nhau thành một kiểu dữ liệu duy nhất.

Rust có hai kiểu dữ liệu tổng hợp nguyên thủy:

1. Tuple (Bộ dữ liệu).
2. Array (Mảng).

### **Kiểu Tuple (The Tuple Type)**

Tuple là một cách tổng quát để nhóm nhiều giá trị có thể thuộc các kiểu dữ liệu khác nhau vào cùng một kiểu dữ liệu tổng hợp.

Tuple có độ dài cố định.

Điều này có nghĩa là sau khi được khai báo, Tuple không thể tăng hoặc giảm số lượng phần tử.

Chúng ta tạo Tuple bằng cách đặt một danh sách các giá trị, phân tách bằng dấu phẩy, bên trong cặp dấu ngoặc đơn `()`.

Mỗi vị trí trong Tuple có một kiểu dữ liệu riêng và các kiểu dữ liệu này không bắt buộc phải giống nhau.

Ví dụ:

```
fn main() {
    let tup: (i32, f64, u8) = (500, 6.4, 1);
}
```

Trong ví dụ trên, Tuple có ba phần tử:

| Vị trí | Giá trị | Kiểu dữ liệu |
| ------ | ------- | ------------ |
| 0      | 500     | `i32`        |
| 1      | 6.4     | `f64`        |
| 2      | 1       | `u8`         |

Biến `tup` liên kết với toàn bộ Tuple vì Tuple được xem là một phần tử tổng hợp duy nhất.

Để lấy các giá trị riêng lẻ bên trong Tuple, chúng ta có thể sử dụng Pattern Matching để phân rã Tuple (Destructuring).

Ví dụ:

```
fn main() {
    let tup = (500, 6.4, 1);

    let (x, y, z) = tup;

    println!("The value of y is: {y}");
}
```

Chương trình thực hiện các bước:

1. Tạo Tuple và gán cho biến `tup`.
2. Sử dụng Pattern trong câu lệnh `let` để phân rã Tuple thành ba biến riêng biệt: `x`, `y` và `z`.
3. In giá trị của biến `y` ra màn hình.

Đây được gọi là Destructuring vì chúng ta chia một Tuple duy nhất thành nhiều phần nhỏ.

Kết quả:

```
The value of y is: 6.4
```

Ngoài cách phân rã Tuple, bạn cũng có thể truy cập trực tiếp từng phần tử bằng cách sử dụng dấu chấm (`.`) theo sau là chỉ số của phần tử cần truy cập.

Ví dụ:

```
fn main() {
    let x: (i32, f64, u8) = (500, 6.4, 1);

    let five_hundred = x.0;

    let six_point_four = x.1;

    let one = x.2;
}
```

Chương trình tạo Tuple `x` và truy cập từng phần tử bằng chỉ số tương ứng.

Tương tự như phần lớn ngôn ngữ lập trình khác, chỉ số đầu tiên của Tuple trong Rust là `0`.

**Tuple rỗng (Unit)**

Tuple không chứa bất kỳ giá trị nào có một tên gọi đặc biệt là **Unit**.

Cả giá trị và kiểu dữ liệu tương ứng đều được biểu diễn bằng:

```
()
```

Unit đại diện cho một giá trị rỗng hoặc kiểu trả về rỗng.

Nếu một biểu thức không trả về giá trị nào khác, Rust sẽ ngầm trả về giá trị Unit.

### **Kiểu Array (The Array Type)**

Một cách khác để lưu trữ nhiều giá trị trong cùng một cấu trúc dữ liệu là sử dụng Array (Mảng).

Khác với Tuple, tất cả phần tử trong một Array bắt buộc phải có cùng kiểu dữ liệu.

Ngoài ra, khác với một số ngôn ngữ lập trình khác, Array trong Rust có độ dài cố định.

Chúng ta khai báo Array bằng cách đặt danh sách các giá trị, phân tách bằng dấu phẩy, bên trong cặp dấu ngoặc vuông `[]`.

Ví dụ:

```
fn main() {
    let a = [1, 2, 3, 4, 5];
}
```

Array hữu ích khi bạn muốn dữ liệu được cấp phát trên Stack, tương tự những kiểu dữ liệu đã tìm hiểu trước đó, thay vì Heap (chúng ta sẽ tìm hiểu Stack và Heap trong Chương 4).

Array cũng phù hợp khi bạn muốn đảm bảo rằng cấu trúc dữ liệu luôn chứa một số lượng phần tử cố định.

Tuy nhiên, Array không linh hoạt bằng kiểu dữ liệu Vector.

**Vector** là một kiểu Collection tương tự được cung cấp bởi thư viện chuẩn Rust.

Vector có thể tăng hoặc giảm kích thước vì nội dung của nó được lưu trữ trên Heap.

Nếu chưa chắc chắn nên sử dụng Array hay Vector, trong phần lớn trường hợp bạn nên cân nhắc sử dụng Vector.

Chúng ta sẽ tìm hiểu chi tiết về Vector trong Chương 8.

### **Khai báo kiểu dữ liệu của Array**

Bạn có thể khai báo kiểu dữ liệu của Array bằng cách sử dụng dấu ngoặc vuông, bên trong gồm:

1. Kiểu dữ liệu của từng phần tử.
2. Dấu chấm phẩy `;`.
3. Số lượng phần tử của Array.

Ví dụ:

```
let a: [i32; 5] = [1, 2, 3, 4, 5];
```

Trong đó:

- `i32`: Kiểu dữ liệu của mỗi phần tử.
- `5`: Số lượng phần tử trong Array.

Bạn cũng có thể khởi tạo Array với cùng một giá trị cho tất cả phần tử bằng cách chỉ định giá trị ban đầu, dấu chấm phẩy và số lượng phần tử.

Ví dụ:

```
let a = [3; 5];
```

Array `a` sẽ có 5 phần tử và tất cả đều được khởi tạo bằng giá trị `3`.

Cách viết này tương đương với:

```
let a = [3, 3, 3, 3, 3];
```

Nhưng ngắn gọn hơn.

### **Truy cập phần tử trong Array (Array Element Access)**

Array là một vùng bộ nhớ liên tục có kích thước cố định và đã được xác định trước. Vùng bộ nhớ này có thể được cấp phát trên Stack.

Bạn có thể truy cập từng phần tử trong Array bằng cách sử dụng chỉ số (Index).

Ví dụ:

```
fn main() {
    let a = [1, 2, 3, 4, 5];

    let first = a[0];
    let second = a[1];
}
```

Trong ví dụ này:

- Biến `first` nhận giá trị `1`, vì đây là giá trị nằm tại chỉ số `0`.
- Biến `second` nhận giá trị `2`, vì đây là giá trị nằm tại chỉ số `1`.

**Truy cập phần tử ngoài phạm vi (Invalid Array Element Access)**

Điều gì xảy ra nếu bạn cố gắng truy cập một phần tử nằm ngoài phạm vi của Array?

Ví dụ:

```
fn main() {
    let a = [1, 2, 3, 4, 5];

    let index = 10;

    let element = a[index];

    println!("The value of element is: {element}");
}
```

Hãy chạy chương trình:

```
cargo run
```

Bạn sẽ nhận được thông báo lỗi tương tự:

```
thread 'main' panicked at src/main.rs:
index out of bounds: the len is 5 but the index is 10
```

Lỗi này cho biết chương trình đã cố gắng truy cập chỉ số `10`, trong khi Array chỉ có 5 phần tử.

Rust kiểm tra chỉ số của Array tại thời điểm chạy chương trình (Runtime) và đảm bảo rằng chỉ số truy cập nằm trong phạm vi hợp lệ.

Nếu chỉ số nằm ngoài phạm vi, Rust sẽ gây Panic thay vì cho phép truy cập vào vùng bộ nhớ không hợp lệ.

Đây là một trong những đặc điểm quan trọng giúp Rust đảm bảo an toàn bộ nhớ (Memory Safety).

# **3.3. Hàm (Functions)**

Hàm xuất hiện rất phổ biến trong code Rust.

Bạn đã biết một trong những hàm quan trọng nhất của ngôn ngữ này: hàm `main`, là điểm bắt đầu thực thi của nhiều chương trình.

Bạn cũng đã làm quen với từ khóa `fn`, được sử dụng để khai báo hàm mới.

Rust sử dụng quy ước đặt tên **Snake Case** cho hàm và biến.

Theo quy ước này:

- Tất cả chữ cái đều viết thường.
- Các từ được phân tách bằng dấu gạch dưới (`_`).

Ví dụ:

```
fn main() {
    println!("Hello, world!");

    another_function();
}

fn another_function() {
    println!("Another function.");
}
```

Chúng ta khai báo một hàm trong Rust bằng cách viết từ khóa `fn`, theo sau là tên hàm và một cặp dấu ngoặc đơn `()`.

Cặp dấu ngoặc nhọn `{}` cho trình biên dịch biết vị trí bắt đầu và kết thúc phần thân hàm.

Để gọi một hàm đã khai báo, bạn chỉ cần viết tên hàm theo sau bởi cặp dấu ngoặc đơn.

Vì `another_function` đã được định nghĩa trong chương trình, chúng ta có thể gọi hàm này từ bên trong `main`.

Hãy chú ý rằng trong ví dụ trên, chúng ta khai báo `another_function` sau hàm `main`.

Tuy nhiên, bạn cũng có thể khai báo `another_function` trước `main`.

Rust không quan tâm thứ tự khai báo hàm trong mã nguồn. Điều quan trọng là hàm phải được định nghĩa trong một Scope mà nơi gọi hàm có thể truy cập được.

Hãy tạo một dự án Binary mới có tên `functions` để tìm hiểu sâu hơn về hàm.

Đặt ví dụ `another_function` vào tệp `src/main.rs` và chạy chương trình.

Kết quả:

```
Hello, world!
Another function.
```

Các dòng code được thực thi theo thứ tự xuất hiện bên trong hàm `main`.

Đầu tiên, chương trình in thông báo `Hello, world!`.

Sau đó, hàm `another_function` được gọi và in thông báo `Another function.`.

## **3.3.1. Tham số (Parameters)**

Chúng ta có thể khai báo hàm với các tham số.

Tham số là những biến đặc biệt thuộc phần khai báo của hàm (Function Signature).

Khi một hàm có tham số, bạn có thể truyền các giá trị cụ thể cho những tham số đó khi gọi hàm.

Về mặt kỹ thuật:

- Giá trị được khai báo trong định nghĩa hàm được gọi là Parameter (Tham số).
- Giá trị cụ thể được truyền vào khi gọi hàm được gọi là Argument (Đối số).

Tuy nhiên, trong giao tiếp thông thường, mọi người thường sử dụng hai thuật ngữ này thay thế cho nhau để nói về biến trong định nghĩa hàm hoặc giá trị được truyền vào khi gọi hàm.

Ví dụ, chúng ta thay đổi `another_function` bằng cách thêm một tham số:

```
fn main() {
    another_function(5);
}

fn another_function(x: i32) {
    println!("The value of x is: {x}");
}
```

Kết quả:

```
The value of x is: 5
```

Khai báo của `another_function` có một tham số tên là `x`.

Kiểu dữ liệu của `x` được xác định là `i32`.

Khi truyền giá trị `5` vào hàm `another_function`, Macro `println!` sẽ đặt giá trị `5` vào vị trí cặp dấu ngoặc nhọn `{x}` trong chuỗi định dạng.

**Quy tắc quan trọng:**

Trong Function Signature, bạn bắt buộc phải khai báo kiểu dữ liệu của từng tham số.

Đây là một quyết định có chủ ý trong thiết kế của Rust.

Việc yêu cầu khai báo kiểu dữ liệu trong định nghĩa hàm giúp trình biên dịch hầu như không cần bạn phải cung cấp thêm thông tin kiểu dữ liệu ở những vị trí khác trong code.

Ngoài ra, khi biết trước những kiểu dữ liệu mà hàm mong đợi, trình biên dịch cũng có thể đưa ra thông báo lỗi hữu ích và chính xác hơn.

### **Hàm có nhiều tham số**

Khi định nghĩa hàm có nhiều tham số, hãy phân tách các khai báo tham số bằng dấu phẩy.

Ví dụ:

```
fn main() {
    print_labeled_measurement(5, 'h');
}

fn print_labeled_measurement(value: i32, unit_label: char) {
    println!("The measurement is: {value}{unit_label}");
}
```

Ví dụ này tạo một hàm tên là `print_labeled_measurement` với hai tham số:

- `value`: Kiểu `i32`.
- `unit_label`: Kiểu `char`.

Hàm sau đó in ra nội dung chứa cả giá trị `value` và `unit_label`.

Hãy chạy chương trình bằng lệnh:

```
cargo run
```

Kết quả:

```
The measurement is: 5h
```

Vì chúng ta gọi hàm với giá trị `5` cho tham số `value` và ký tự `'h'` cho tham số `unit_label`, kết quả in ra chứa chính xác hai giá trị đó.

## **3.3.2. Câu lệnh và biểu thức (Statements and Expressions)**

Phần thân của hàm trong Rust được tạo thành từ một chuỗi các Statement (Câu lệnh), có thể kết thúc bằng một Expression (Biểu thức).

Cho đến thời điểm này, các hàm chúng ta đã tìm hiểu chưa có biểu thức ở cuối phần thân hàm. Tuy nhiên, bạn đã từng sử dụng biểu thức bên trong một câu lệnh.

Vì Rust là ngôn ngữ lập trình dựa trên biểu thức (Expression-Based Language), nên việc hiểu rõ sự khác biệt giữa Statement và Expression là rất quan trọng.

Một số ngôn ngữ khác không phân biệt hai khái niệm này giống Rust.

Vì vậy, hãy cùng tìm hiểu chúng và cách sự khác biệt này ảnh hưởng đến phần thân của hàm.

- **Statement:** Là chỉ thị thực hiện một hành động nhưng không trả về giá trị.
- **Expression:** Là biểu thức được đánh giá và tạo ra một giá trị kết quả.

Hãy xem một số ví dụ.

Thực tế, chúng ta đã sử dụng Statement và Expression trước đó.

Việc tạo một biến và gán giá trị cho biến bằng từ khóa `let` là một Statement.

Ví dụ:

```
fn main() {
    let y = 6;
}
```

Trong ví dụ này:

```
let y = 6;
```

Là một Statement.

Việc định nghĩa hàm cũng là một Statement. Toàn bộ ví dụ trên là một Statement.

Như chúng ta sẽ tìm hiểu ngay sau đây, việc gọi hàm không phải là Statement.

### **Statement không trả về giá trị**

Statement không trả về giá trị.

Do đó, bạn không thể gán một Statement `let` cho một biến khác.

Ví dụ sau sẽ gây lỗi:

```
fn main() {
    let x = (let y = 6);
}
```

Khi chạy chương trình, bạn sẽ nhận được lỗi tương tự:

```
error: expected expression, found `let` statement
 --> src/main.rs:2:14
  |
2 |     let x = (let y = 6);
  |              ^^^
```

Nguyên nhân là Statement:

```
let y = 6
```

Không trả về bất kỳ giá trị nào.

Vì vậy, không có giá trị để gán cho biến `x`.

Điều này khác với một số ngôn ngữ như C và Ruby, trong đó phép gán có thể trả về chính giá trị được gán.

Ở những ngôn ngữ đó, bạn có thể viết:

```
x = y = 6
```

Và cả `x` lẫn `y` đều nhận giá trị `6`.

Rust không hoạt động theo cách này.

### **Expression tạo ra giá trị**

Expression đánh giá và trả về một giá trị.

Phần lớn code mà bạn viết trong Rust sẽ là các Expression.

Ví dụ, phép toán:

```
5 + 6
```

Là một Expression tạo ra giá trị `11`.

Expression cũng có thể nằm bên trong Statement.

Trong ví dụ:

```
let y = 6;
```

Giá trị `6` là một Expression tạo ra kết quả `6`.

Ngoài ra:

- Gọi hàm là một Expression.
- Gọi Macro là một Expression.
- Một Block Scope được tạo bằng cặp dấu ngoặc nhọn `{}` cũng là một Expression.

Ví dụ:

```
fn main() {
    let y = {
        let x = 3;
        x + 1
    };

    println!("The value of y is: {y}");
}
```

Khối biểu thức sau:

```
{
    let x = 3;
    x + 1
}
```

Trong trường hợp này, tạo ra giá trị `4`.

Giá trị đó được gán cho biến `y` thông qua Statement `let`.

Hãy chú ý dòng:

```
x + 1
```

Không có dấu chấm phẩy ở cuối.

Điều này khác với phần lớn những dòng code mà chúng ta đã viết trước đó.

**Expression không kết thúc bằng dấu chấm phẩy.**

Nếu thêm dấu chấm phẩy vào cuối Expression, bạn sẽ biến nó thành Statement và nó sẽ không còn trả về giá trị nữa.

Hãy ghi nhớ điều này khi tìm hiểu về giá trị trả về của hàm trong phần tiếp theo.

## **3.3.3. Hàm có giá trị trả về (Functions with Return Values)**

Hàm có thể trả về giá trị cho đoạn code gọi nó.

Trong Rust, chúng ta không đặt tên riêng cho giá trị trả về, nhưng phải khai báo kiểu dữ liệu của giá trị đó sau dấu mũi tên `->`.

Giá trị trả về của hàm chính là giá trị của Expression cuối cùng trong Block thuộc phần thân hàm.

Bạn cũng có thể chủ động trả về giá trị sớm bằng cách sử dụng từ khóa `return` và chỉ định giá trị cần trả về.

Tuy nhiên, phần lớn hàm trong Rust trả về giá trị thông qua Expression cuối cùng một cách ngầm định.

Ví dụ:

```
fn five() -> i32 {
    5
}

fn main() {
    let x = five();

    println!("The value of x is: {x}");
}
```

Trong hàm `five`, chúng ta không gọi hàm nào khác, không gọi Macro và thậm chí không có Statement `let`.

Phần thân hàm chỉ chứa một giá trị số `5`.

Đây hoàn toàn là một hàm hợp lệ trong Rust.

Hãy chú ý kiểu trả về của hàm được khai báo bằng:

```
-> i32
```

Kết quả chương trình:

```
The value of x is: 5
```

Giá trị `5` trong hàm `five` chính là giá trị trả về, vì vậy kiểu trả về của hàm là `i32`.

Hãy phân tích kỹ hơn hai điểm quan trọng.

**Điểm thứ nhất:**

```
let x = five();
```

Dòng code này cho thấy chúng ta sử dụng giá trị trả về của một hàm để khởi tạo biến.

Vì hàm `five` trả về giá trị `5`, nên dòng code trên tương đương với:

```
let x = 5;
```

**Điểm thứ hai:**

Hàm `five` không có tham số và khai báo kiểu dữ liệu trả về.

Phần thân hàm chỉ chứa giá trị `5`, không có dấu chấm phẩy ở cuối.

Nguyên nhân là vì `5` là một Expression và chúng ta muốn trả về chính giá trị mà Expression này tạo ra.

Hãy xem thêm một ví dụ:

```
fn main() {
    let x = plus_one(5);

    println!("The value of x is: {x}");
}

fn plus_one(x: i32) -> i32 {
    x + 1
}
```

Chạy chương trình sẽ in:

```
The value of x is: 6
```

Điều gì xảy ra nếu chúng ta thêm dấu chấm phẩy vào cuối dòng `x + 1`, khiến Expression trở thành Statement?

Ví dụ:

```
fn main() {
    let x = plus_one(5);

    println!("The value of x is: {x}");
}

fn plus_one(x: i32) -> i32 {
    x + 1;
}
```

Khi biên dịch, chương trình sẽ phát sinh lỗi:

```
error[E0308]: mismatched types
 --> src/main.rs:7:24
  |
7 | fn plus_one(x: i32) -> i32 {
  |    --------            ^^^ expected `i32`, found `()`
  |    |
  |    implicitly returns `()` as its body has no tail or `return` expression
8 |     x + 1;
  |          - help: remove this semicolon to return this value
```

Nguyên nhân là vì dấu chấm phẩy đã biến Expression:

```
x + 1
```

Thành một Statement.

Khi đó, hàm không còn trả về giá trị `i32` như đã khai báo.

Thay vào đó, hàm trả về Unit `()`.

Do đó, kiểu dữ liệu trả về thực tế không khớp với kiểu dữ liệu được khai báo trong Function Signature.

**Quy tắc cần nhớ:** Nếu muốn hàm trả về kết quả của Expression cuối cùng, hãy không thêm dấu chấm phẩy vào Expression đó.

# **3.4. Chú thích (Comments)**

Tất cả lập trình viên đều muốn code của mình dễ hiểu.

Tuy nhiên, đôi khi chúng ta cần bổ sung những lời giải thích để giúp người khác hiểu rõ hơn về mục đích hoặc cách hoạt động của code.

Trong những trường hợp này, lập trình viên sử dụng **Comment (Chú thích)** trong mã nguồn.

Comment sẽ bị trình biên dịch bỏ qua, nhưng lại hữu ích đối với những người đọc và bảo trì mã nguồn.

Đây là một Comment đơn giản:

```
fn main() {
    // hello, world
}
```

Trong Rust, quy ước viết Comment thông thường là bắt đầu bằng hai dấu gạch chéo:

```
//
```

Comment sẽ tiếp tục cho đến hết dòng hiện tại.

Nếu Comment kéo dài trên nhiều dòng, bạn cần thêm `//` vào đầu mỗi dòng.

Ví dụ:

```
fn main() {
    // Chúng ta đang thực hiện một công việc khá phức tạp,
    // đủ dài để cần nhiều dòng chú thích nhằm giải thích.
    // Hy vọng những dòng chú thích này giúp người đọc
    // hiểu rõ điều gì đang diễn ra.
}
```

Bạn cũng có thể đặt Comment ở cuối dòng code.

Ví dụ:

```
fn main() {
    let lucky_number = 7; // Hôm nay tôi cảm thấy mình may mắn.
}
```

Tuy nhiên, bạn sẽ thường thấy Comment được viết trên một dòng riêng, nằm phía trên đoạn code mà nó giải thích.

Ví dụ:

```
fn main() {
    // Hôm nay tôi cảm thấy mình may mắn.
    let lucky_number = 7;
}
```

Rust còn hỗ trợ một loại Comment khác gọi là **Documentation Comments (Chú thích tài liệu)**.

Chúng ta sẽ tìm hiểu về loại Comment này trong Chương 14, mục Publishing a Crate to Crates.io.

# **3.5. Luồng điều khiển (Control Flow)**

Khả năng thực thi một đoạn code tùy thuộc vào việc một điều kiện có giá trị `true` hay không, cũng như khả năng lặp lại một đoạn code trong khi điều kiện vẫn là `true`, là những thành phần nền tảng của hầu hết các ngôn ngữ lập trình.

Những cấu trúc phổ biến nhất được Rust sử dụng để điều khiển luồng thực thi chương trình là:

- Biểu thức `if`.
- Các vòng lặp (Loops).

## **3.5.1. Biểu thức if (if Expressions)**

Biểu thức `if` cho phép chương trình phân nhánh dựa trên các điều kiện.

Bạn cung cấp một điều kiện và xác định:

- Nếu điều kiện được thỏa mãn, thực thi khối code tương ứng.
- Nếu điều kiện không được thỏa mãn, không thực thi khối code đó.

Để tìm hiểu về biểu thức `if`, hãy tạo một dự án mới có tên `branches` trong thư mục `projects`.

Sau đó, nhập đoạn code sau vào tệp `src/main.rs`.

```
fn main() {
    let number = 3;

    if number < 5 {
        println!("condition was true");
    } else {
        println!("condition was false");
    }
}
```

Tất cả biểu thức `if` đều bắt đầu bằng từ khóa `if`, theo sau là một điều kiện.

Trong ví dụ này, điều kiện kiểm tra xem biến `number` có giá trị nhỏ hơn `5` hay không.

Khối code cần thực thi khi điều kiện có giá trị `true` được đặt ngay sau điều kiện và nằm bên trong cặp dấu ngoặc nhọn `{}`.

Những khối code gắn với các điều kiện trong biểu thức `if` đôi khi cũng được gọi là Arm (Nhánh xử lý), tương tự các Arm trong biểu thức `match` mà chúng ta đã tìm hiểu ở Chương 2.

Bạn cũng có thể sử dụng biểu thức `else` để cung cấp một khối code thay thế, được thực thi khi điều kiện có giá trị `false`.

Nếu không cung cấp `else` và điều kiện có giá trị `false`, chương trình sẽ bỏ qua khối `if` và tiếp tục thực thi đoạn code tiếp theo.

Hãy chạy chương trình:

```
cargo run
```

Kết quả:

```
condition was true
```

Bây giờ, hãy thay đổi giá trị của `number` thành một giá trị khiến điều kiện có kết quả `false`.

Ví dụ:

```
fn main() {
    let number = 7;

    if number < 5 {
        println!("condition was true");
    } else {
        println!("condition was false");
    }
}
```

Chạy lại chương trình:

```
condition was false
```

### **Điều kiện của if bắt buộc phải là Boolean**

Một điểm quan trọng cần lưu ý là điều kiện trong biểu thức `if` bắt buộc phải có kiểu `bool`.

Nếu điều kiện không phải Boolean, Rust sẽ báo lỗi.

Ví dụ:

```
fn main() {
    let number = 3;

    if number {
        println!("number was three");
    }
}
```

Trong ví dụ này, biểu thức điều kiện `number` có giá trị `3`.

Do đó, Rust sẽ báo lỗi:

```
error[E0308]: mismatched types
 --> src/main.rs:4:8
  |
4 |     if number {
  |        ^^^^^^ expected `bool`, found integer
```

Thông báo lỗi cho biết Rust mong đợi một giá trị Boolean nhưng lại nhận được một số nguyên.

Khác với những ngôn ngữ như Ruby và JavaScript, Rust không tự động chuyển đổi các kiểu dữ liệu không phải Boolean thành Boolean.

Bạn phải cung cấp rõ ràng một giá trị Boolean cho điều kiện của `if`.

Ví dụ, nếu muốn khối code `if` chỉ được thực thi khi một số khác `0`, hãy viết:

```
fn main() {
    let number = 3;

    if number != 0 {
        println!("number was something other than zero");
    }
}
```

Kết quả:

```
number was something other than zero
```

## **3.5.2. Xử lý nhiều điều kiện bằng else if (Handling Multiple Conditions with else if)**

Bạn có thể xử lý nhiều điều kiện bằng cách kết hợp `if` và `else` thành cấu trúc `else if`.

Ví dụ:

```
fn main() {
    let number = 6;

    if number % 4 == 0 {
        println!("number is divisible by 4");
    } else if number % 3 == 0 {
        println!("number is divisible by 3");
    } else if number % 2 == 0 {
        println!("number is divisible by 2");
    } else {
        println!("number is not divisible by 4, 3, or 2");
    }
}
```

Chương trình này có bốn nhánh thực thi có thể xảy ra.

Chạy chương trình:

```
cargo run
```

Kết quả:

```
number is divisible by 3
```

Khi chương trình chạy, nó lần lượt kiểm tra từng biểu thức `if` và thực thi khối code đầu tiên có điều kiện trả về `true`.

Hãy chú ý rằng mặc dù `6` chia hết cho `2`, chương trình không in ra:

```
number is divisible by 2
```

Chương trình cũng không in nội dung trong khối `else`:

```
number is not divisible by 4, 3, or 2
```

Nguyên nhân là Rust chỉ thực thi khối code tương ứng với điều kiện `true` đầu tiên mà nó tìm thấy.

Sau khi tìm được điều kiện đúng, chương trình sẽ không kiểm tra những điều kiện còn lại.

Việc sử dụng quá nhiều biểu thức `else if` có thể khiến code trở nên khó đọc và phức tạp.

Nếu có nhiều hơn một nhánh `else if`, bạn nên cân nhắc tái cấu trúc code.

Trong Chương 6, chúng ta sẽ tìm hiểu một cấu trúc phân nhánh mạnh mẽ của Rust có tên là `match`, phù hợp với những trường hợp như vậy.

## **3.5.3. Sử dụng if trong câu lệnh let (Using if in a let Statement)**

Vì `if` là một Expression (Biểu thức), chúng ta có thể sử dụng nó ở phía bên phải của câu lệnh `let` để gán kết quả cho một biến.

Ví dụ trong Listing 3-2:

```
fn main() {
    let condition = true;
    let number = if condition { 5 } else { 6 };

    println!("The value of number is: {number}");
}
```

Listing 3-2: Gán kết quả của biểu thức if cho một biến.

Biến `number` sẽ nhận giá trị dựa trên kết quả của biểu thức `if`.

Hãy chạy chương trình:

```
cargo run
```

Kết quả:

```
The value of number is: 5
```

Hãy nhớ rằng một Block Code trả về giá trị của Expression cuối cùng bên trong nó.

Bản thân các giá trị số cũng là những Expression.

Trong ví dụ này, giá trị của toàn bộ biểu thức `if` phụ thuộc vào khối code nào được thực thi.

Điều này có nghĩa là các giá trị có khả năng trở thành kết quả của từng Arm trong biểu thức `if` bắt buộc phải có cùng kiểu dữ liệu.

Trong Listing 3-2:

- Nhánh `if` trả về số nguyên `i32`.
- Nhánh `else` cũng trả về số nguyên `i32`.

Vì vậy, chương trình hoạt động bình thường.

Nếu hai nhánh có kiểu dữ liệu không tương thích, chương trình sẽ phát sinh lỗi.

Ví dụ:

```
fn main() {
    let condition = true;

    let number = if condition { 5 } else { "six" };

    println!("The value of number is: {number}");
}
```

Khi biên dịch chương trình, bạn sẽ nhận được lỗi:

```
error[E0308]: `if` and `else` have incompatible types
 --> src/main.rs:4:44
  |
4 |     let number = if condition { 5 } else { "six" };
  |                                 -          ^^^^^ expected integer, found `&str`
  |                                 |
  |                                 expected because of this
```

Biểu thức trong nhánh `if` trả về một số nguyên, trong khi biểu thức trong nhánh `else` trả về một chuỗi.

Điều này không hợp lệ vì một biến phải có một kiểu dữ liệu duy nhất.

Rust cần xác định chính xác kiểu dữ liệu của biến `number` ngay tại thời điểm biên dịch.

Việc biết kiểu dữ liệu của `number` cho phép trình biên dịch xác minh rằng kiểu dữ liệu đó hợp lệ ở mọi vị trí sử dụng biến.

Nếu kiểu dữ liệu của `number` chỉ được xác định trong thời gian chạy (Runtime), trình biên dịch sẽ trở nên phức tạp hơn và không thể đưa ra nhiều đảm bảo như hiện tại, vì nó phải theo dõi nhiều kiểu dữ liệu giả định cho cùng một biến.

# **3.5.4. Lặp lại bằng vòng lặp (Repetition with Loops)**

Trong nhiều trường hợp, chúng ta cần thực thi một khối code nhiều lần.

Để thực hiện điều này, Rust cung cấp một số loại vòng lặp.

Mỗi vòng lặp sẽ thực thi code bên trong phần thân cho đến khi kết thúc, sau đó quay trở lại đầu vòng lặp để bắt đầu lần lặp tiếp theo.

Để thực hành, hãy tạo một dự án mới có tên `loops`.

Rust có ba loại vòng lặp:

1. `loop`
2. `while`
3. `for`

Chúng ta sẽ tìm hiểu lần lượt từng loại.

## **Lặp lại code bằng loop (Repeating Code with loop)**

Từ khóa `loop` yêu cầu Rust thực thi một khối code lặp đi lặp lại, có thể vô hạn hoặc cho đến khi bạn chủ động yêu cầu dừng lại.

Ví dụ, thay đổi nội dung tệp `src/main.rs` trong dự án `loops` như sau:

```
fn main() {
    loop {
        println!("again!");
    }
}
```

Khi chạy chương trình, bạn sẽ thấy dòng chữ `again!` được in ra liên tục cho đến khi bạn chủ động dừng chương trình.

Hầu hết Terminal đều hỗ trợ tổ hợp phím:

```
Ctrl + C
```

Để ngắt một chương trình đang bị mắc kẹt trong vòng lặp vô hạn.

Hãy thử chạy:

```
cargo run
```

Kết quả:

```
again!
again!
again!
again!
^C
```

Ký hiệu `^C` đại diện cho thời điểm bạn nhấn tổ hợp phím `Ctrl + C`.

Tùy thuộc vào vị trí thực thi của chương trình khi nhận tín hiệu ngắt, bạn có thể nhìn thấy hoặc không nhìn thấy thêm dòng `again!` sau ký hiệu `^C`.

Ngoài ra, Rust cung cấp một cách để thoát khỏi vòng lặp bằng code.

Bạn có thể đặt từ khóa `break` bên trong vòng lặp để thông báo cho chương trình biết khi nào cần dừng thực thi vòng lặp.

Hãy nhớ rằng chúng ta đã sử dụng `break` trong trò chơi đoán số ở Chương 2 để kết thúc chương trình khi người chơi đoán đúng số bí mật.

Chúng ta cũng đã sử dụng `continue` trong trò chơi đó.

Trong vòng lặp, `continue` yêu cầu chương trình bỏ qua phần code còn lại của lần lặp hiện tại và chuyển sang lần lặp tiếp theo.

## **Trả về giá trị từ vòng lặp (Returning Values from Loops)**

Một trong những ứng dụng của `loop` là thử lại một thao tác mà bạn biết có thể thất bại.

Ví dụ, kiểm tra xem một Thread đã hoàn thành công việc hay chưa.

Trong một số trường hợp, bạn cũng cần lấy kết quả của thao tác đó ra khỏi vòng lặp để sử dụng ở những phần khác trong chương trình.

Để thực hiện điều này, bạn có thể đặt giá trị muốn trả về ngay sau biểu thức `break` dùng để kết thúc vòng lặp.

Giá trị đó sẽ được trả ra khỏi vòng lặp để bạn có thể tiếp tục sử dụng.

Ví dụ:

```
fn main() {
    let mut counter = 0;

    let result = loop {
        counter += 1;

        if counter == 10 {
            break counter * 2;
        }
    };

    println!("The result is {result}");
}
```

Hãy phân tích chương trình:

**Trước vòng lặp:**

Chúng ta khai báo biến `counter` và khởi tạo giá trị bằng `0`.

Tiếp theo, khai báo biến `result` để lưu giá trị được trả về từ vòng lặp.

**Trong mỗi lần lặp:**

Chương trình tăng giá trị `counter` thêm `1`:

```
counter += 1;
```

Sau đó kiểm tra xem `counter` có bằng `10` hay không:

```
if counter == 10
```

Khi điều kiện đúng, chương trình sử dụng `break` kèm theo giá trị:

```
break counter * 2;
```

Điều này vừa kết thúc vòng lặp vừa trả về giá trị của biểu thức `counter * 2`.

Sau khi vòng lặp kết thúc, dấu chấm phẩy được sử dụng để kết thúc Statement gán giá trị cho biến `result`.

Cuối cùng, chương trình in giá trị của `result`.

Kết quả:

```
The result is 20
```

Bạn cũng có thể sử dụng `return` bên trong một vòng lặp.

Tuy nhiên, cần phân biệt:

- `break`: Chỉ thoát khỏi vòng lặp hiện tại.
- `return`: Luôn thoát khỏi hàm hiện tại.

## **Xác định vòng lặp bằng nhãn (Disambiguating with Loop Labels)**

Nếu bạn có nhiều vòng lặp lồng nhau (Nested Loops), các từ khóa `break` và `continue` sẽ áp dụng cho vòng lặp nằm gần nhất tại vị trí sử dụng.

Tuy nhiên, Rust cho phép bạn gắn một nhãn (Loop Label) cho vòng lặp.

Sau đó, bạn có thể sử dụng nhãn đó với `break` hoặc `continue` để chỉ định chính xác vòng lặp mà mình muốn tác động, thay vì mặc định sử dụng vòng lặp gần nhất.

Nhãn của vòng lặp phải bắt đầu bằng một dấu nháy đơn `'`.

Ví dụ với hai vòng lặp lồng nhau:

```
fn main() {
    let mut count = 0;

    'counting_up: loop {
        println!("count = {count}");

        let mut remaining = 10;

        loop {
            println!("remaining = {remaining}");

            if remaining == 9 {
                break;
            }

            if count == 2 {
                break 'counting_up;
            }

            remaining -= 1;
        }

        count += 1;
    }

    println!("End count = {count}");
}
```

Trong ví dụ này:

- Vòng lặp bên ngoài có nhãn `'counting_up` và tăng giá trị `count` từ `0` đến `2`.
- Vòng lặp bên trong không có nhãn và giảm giá trị `remaining` từ `10` xuống `9`.

Hãy chú ý hai câu lệnh `break`.

**Câu lệnh thứ nhất:**

```
break;
```

Không chỉ định nhãn, vì vậy nó chỉ thoát khỏi vòng lặp bên trong.

**Câu lệnh thứ hai:**

```
break 'counting_up;
```

Chỉ định nhãn `'counting_up`, vì vậy nó thoát khỏi vòng lặp bên ngoài.

Kết quả chương trình:

```
count = 0
remaining = 10
remaining = 9
count = 1
remaining = 10
remaining = 9
count = 2
remaining = 10
End count = 2
```

## **3.5.5. Đơn giản hóa vòng lặp có điều kiện bằng while (Streamlining Conditional Loops with while)**

Một chương trình thường cần kiểm tra một điều kiện bên trong vòng lặp.

Khi điều kiện có giá trị `true`, vòng lặp tiếp tục thực thi.

Khi điều kiện không còn là `true`, chương trình sử dụng `break` để kết thúc vòng lặp.

Bạn hoàn toàn có thể xây dựng hành vi này bằng cách kết hợp:

- `loop`
- `if`
- `else`
- `break`

Tuy nhiên, đây là một mẫu xử lý rất phổ biến, vì vậy Rust cung cấp sẵn một cấu trúc ngôn ngữ dành riêng cho nó: vòng lặp `while`.

Trong Listing 3-3, chúng ta sử dụng `while` để thực hiện vòng lặp ba lần, mỗi lần giảm giá trị đếm xuống một đơn vị.

Sau khi vòng lặp kết thúc, chương trình in một thông báo rồi thoát.

```
fn main() {
    let mut number = 3;

    while number != 0 {
        println!("{number}!");

        number -= 1;
    }

    println!("LIFTOFF!!!");
}
```

Listing 3-3: Sử dụng vòng lặp while để thực thi code khi điều kiện có giá trị true.

Cấu trúc này loại bỏ rất nhiều cấp lồng nhau không cần thiết nếu sử dụng kết hợp `loop`, `if`, `else` và `break`.

Đồng thời, code cũng dễ đọc hơn.

Quy tắc hoạt động:

- Khi điều kiện `while` là `true`, code bên trong vòng lặp được thực thi.
- Khi điều kiện trở thành `false`, vòng lặp kết thúc.

## **3.5.6. Duyệt Collection bằng for (Looping Through a Collection with for)**

Bạn có thể sử dụng `while` để duyệt qua từng phần tử của một Collection, chẳng hạn như Array.

Ví dụ, vòng lặp trong Listing 3-4 sẽ in từng phần tử của Array `a`.

```
fn main() {
    let a = [10, 20, 30, 40, 50];

    let mut index = 0;

    while index < 5 {
        println!("the value is: {}", a[index]);

        index += 1;
    }
}
```

Listing 3-4: Duyệt qua từng phần tử của Collection bằng vòng lặp while.

Trong ví dụ này, chương trình tăng dần chỉ số để truy cập các phần tử trong Array.

Ban đầu, `index` bằng `0`.

Sau đó, vòng lặp tiếp tục cho đến khi điều kiện:

```
index < 5
```

Không còn đúng.

Khi chạy chương trình, bạn sẽ nhận được kết quả:

```
the value is: 10
the value is: 20
the value is: 30
the value is: 40
the value is: 50
```

Cả năm phần tử của Array đều được in ra Terminal như mong đợi.

Mặc dù `index` cuối cùng sẽ đạt giá trị `5`, vòng lặp đã kết thúc trước khi chương trình cố gắng truy cập phần tử thứ sáu của Array.

Tuy nhiên, cách tiếp cận này vẫn tiềm ẩn lỗi.

Ví dụ, nếu bạn thay đổi Array `a` thành bốn phần tử nhưng quên cập nhật điều kiện:

```
while index < 4
```

Chương trình có thể bị Panic do truy cập phần tử ngoài phạm vi.

Ngoài ra, cách này còn chậm hơn vì trình biên dịch phải bổ sung code Runtime để kiểm tra chỉ số có nằm trong phạm vi Array hay không ở mỗi lần lặp.

### **Sử dụng for để duyệt Collection**

Một giải pháp ngắn gọn và an toàn hơn là sử dụng vòng lặp `for` để thực thi code cho từng phần tử trong Collection.

Ví dụ trong Listing 3-5:

```
fn main() {
    let a = [10, 20, 30, 40, 50];

    for element in a {
        println!("the value is: {element}");
    }
}
```

Listing 3-5: Duyệt qua từng phần tử của Collection bằng vòng lặp for.

Khi chạy chương trình, bạn sẽ nhận được kết quả giống với Listing 3-4.

Tuy nhiên, điều quan trọng hơn là chúng ta đã tăng độ an toàn của code và loại bỏ khả năng xảy ra lỗi do:

- Truy cập vượt quá phần tử cuối cùng của Array.
- Không duyệt đủ số phần tử và bỏ sót dữ liệu.

Code máy được tạo ra từ vòng lặp `for` cũng có thể hiệu quả hơn vì không cần phải so sánh chỉ số với độ dài Array trong mỗi lần lặp.

Khi sử dụng `for`, bạn không cần phải nhớ cập nhật những đoạn code khác nếu thay đổi số lượng phần tử trong Array.

Điều này khác với cách triển khai trong Listing 3-4, nơi chúng ta phải tự điều chỉnh điều kiện của vòng lặp.

Nhờ tính an toàn và cú pháp ngắn gọn, `for` là cấu trúc vòng lặp được sử dụng phổ biến nhất trong Rust.

Ngay cả khi muốn thực thi code một số lần cố định, chẳng hạn ví dụ đếm ngược sử dụng `while` trong Listing 3-3, phần lớn lập trình viên Rust cũng sẽ ưu tiên `for`.

Để thực hiện điều này, chúng ta có thể sử dụng **Range (Phạm vi)** được cung cấp bởi thư viện chuẩn.

Range tạo ra một dãy số liên tiếp, bắt đầu từ một số và kết thúc trước một số khác.

Ví dụ, chúng ta có thể viết chương trình đếm ngược bằng `for` kết hợp với một phương thức khác mà chúng ta chưa tìm hiểu trước đó: `rev`.

Phương thức `rev` đảo ngược thứ tự của Range.

```
fn main() {
    for number in (1..4).rev() {
        println!("{number}!");
    }

    println!("LIFTOFF!!!");
}
```

Cách viết này ngắn gọn và dễ hiểu hơn, phải không?

# **3.6. Tổng kết chương (Summary)**

Bạn đã hoàn thành một chương có khá nhiều nội dung!

Trong chương này, chúng ta đã tìm hiểu:

- Biến (Variables).
- Khả năng thay đổi giá trị (Mutability).
- Kiểu dữ liệu đơn (Scalar Types).
- Kiểu dữ liệu tổng hợp (Compound Types).
- Hàm (Functions).
- Chú thích (Comments).
- Biểu thức điều kiện `if`.
- Các loại vòng lặp (Loops).

Để thực hành những kiến thức đã học trong chương này, hãy thử xây dựng các chương trình sau:

**Bài tập 1: Chuyển đổi nhiệt độ**

Viết chương trình chuyển đổi nhiệt độ giữa hai đơn vị:

- Fahrenheit sang Celsius.
- Celsius sang Fahrenheit.

**Bài tập 2: Tính số Fibonacci thứ n**

Viết chương trình tạo ra số Fibonacci thứ `n`.

Dãy Fibonacci là một dãy số mà mỗi số tiếp theo được tính bằng tổng của hai số đứng ngay trước nó.

**Bài tập 3: In lời bài hát Giáng sinh**

Viết chương trình in lời bài hát Giáng sinh *The Twelve Days of Christmas*.

Hãy tận dụng các cấu trúc lặp để tránh phải viết lại những đoạn code giống nhau nhiều lần trong bài hát.

Khi đã sẵn sàng chuyển sang chương tiếp theo, chúng ta sẽ tìm hiểu một khái niệm quan trọng của Rust mà không phổ biến trong nhiều ngôn ngữ lập trình khác:

**Ownership (Quyền sở hữu).**

Đây là một trong những nền tảng quan trọng nhất của Rust.

## **Tổng kết kiến thức quan trọng của Chương 3**

### **1. Biến và kiểu dữ liệu**

| Thành phần   | Ý nghĩa                                                     |
| ------------ | ----------------------------------------------------------- |
| `let`        | Khai báo biến Immutable.                                    |
| `let mut`    | Khai báo biến Mutable.                                      |
| `const`      | Khai báo hằng số.                                           |
| Shadowing    | Khai báo biến mới có cùng tên biến cũ.                      |
| `i32`, `u32` | Số nguyên có dấu và không dấu 32 bit.                       |
| `f32`, `f64` | Số thực dấu phẩy động.                                      |
| `bool`       | Kiểu Boolean.                                               |
| `char`       | Kiểu ký tự Unicode Scalar.                                  |
| Tuple        | Nhóm nhiều giá trị có thể khác kiểu dữ liệu.                |
| Array        | Nhóm nhiều giá trị cùng kiểu, có độ dài cố định.            |
| `usize`      | Kiểu số nguyên phụ thuộc kiến trúc, thường dùng cho chỉ số. |

### **2. Hàm và biểu thức**

| Thành phần | Ý nghĩa                                  |
| ---------- | ---------------------------------------- |
| `fn`       | Khai báo hàm.                            |
| Parameter  | Tham số trong định nghĩa hàm.            |
| Argument   | Đối số truyền vào khi gọi hàm.           |
| `->`       | Khai báo kiểu dữ liệu trả về.            |
| Statement  | Câu lệnh không trả về giá trị.           |
| Expression | Biểu thức tạo ra giá trị.                |
| `return`   | Chủ động trả về giá trị và kết thúc hàm. |

### **3. Luồng điều khiển**

| Thành phần | Ý nghĩa                                            |
| ---------- | -------------------------------------------------- |
| `if`       | Kiểm tra điều kiện.                                |
| `else`     | Xử lý trường hợp điều kiện sai.                    |
| `else if`  | Kiểm tra thêm điều kiện.                           |
| `loop`     | Vòng lặp vô hạn.                                   |
| `while`    | Lặp khi điều kiện đúng.                            |
| `for`      | Duyệt qua các phần tử trong Collection hoặc Range. |
| `break`    | Thoát khỏi vòng lặp.                               |
| `continue` | Chuyển sang lần lặp tiếp theo.                     |
| `rev()`    | Đảo ngược thứ tự của Iterator/Range.               |

## **Tiến độ học sách**

**Chapter 3 – Common Programming Concepts**

Hoàn thành

3.1 Variables and Mutability · 3.2 Data Types · 3.3 Functions · 3.4 Comments · 3.5 Control Flow · 3.6 Summary

**Chương tiếp theo: Chapter 4 – Understanding Ownership**

Nội dung chính:

- What Is Ownership? – Quyền sở hữu là gì?
- References and Borrowing – Tham chiếu và mượn dữ liệu.
- The Slice Type – Kiểu Slice.

Nguồn đối chiếu: [Chapter 3 – Common Programming Concepts](https://doc.rust-lang.org/stable/book/ch03-00-common-programming-concepts.html?utm_source=chatgpt.com) · [Variables and Mutability](https://doc.rust-lang.org/stable/book/ch03-01-variables-and-mutability.html?utm_source=chatgpt.com) · [Data Types](https://doc.rust-lang.org/stable/book/ch03-02-data-types.html?utm_source=chatgpt.com) · [Functions](https://doc.rust-lang.org/stable/book/ch03-03-how-functions-work.html?utm_source=chatgpt.com) · [Comments](https://doc.rust-lang.org/stable/book/ch03-04-comments.html?utm_source=chatgpt.com) · [Control Flow](https://doc.rust-lang.org/stable/book/ch03-05-control-flow.html?utm_source=chatgpt.com).
---
# **Chương 4: Tìm hiểu về quyền sở hữu (Understanding Ownership)**

**Nguồn:** The Rust Programming Language – Chapter 4, tài liệu chính thức của Rust.

[Chapter 4 – Understanding Ownership](https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html?utm_source=chatgpt.com)

## **Giới thiệu**

Quyền sở hữu (Ownership) là một trong những tính năng độc đáo nhất của Rust. Nó cho phép Rust đảm bảo an toàn bộ nhớ (Memory Safety) mà không cần sử dụng bộ thu gom rác (Garbage Collector).

Quyền sở hữu là một khái niệm mới đối với nhiều lập trình viên. Mặc dù vậy, khi hiểu được cách thức hoạt động của nó, bạn sẽ có thể viết những chương trình an toàn và hiệu quả hơn.

Trong chương này, chúng ta sẽ tìm hiểu:

- Quyền sở hữu là gì và cách Rust sử dụng nó.
- Cách mượn dữ liệu (Borrowing) và tham chiếu (References).
- Cách Rust sử dụng các quy tắc về quyền sở hữu để đảm bảo an toàn bộ nhớ trong thời gian biên dịch (Compile Time).

Trước tiên, chúng ta sẽ tìm hiểu quyền sở hữu thông qua một số ví dụ. Sau đó, chúng ta sẽ áp dụng các quy tắc này vào những đoạn code thực tế.

## **4.1. Quyền sở hữu là gì? (What Is Ownership?)**

Quyền sở hữu là một tập hợp các quy tắc chi phối cách một chương trình Rust quản lý bộ nhớ. Tất cả các chương trình đều phải quản lý cách sử dụng bộ nhớ máy tính trong quá trình chạy.

Một số ngôn ngữ sử dụng bộ thu gom rác (Garbage Collector), liên tục tìm kiếm bộ nhớ không còn được sử dụng và giải phóng nó.

Một số ngôn ngữ khác yêu cầu lập trình viên phải tự cấp phát và giải phóng bộ nhớ một cách rõ ràng.

Rust sử dụng một cách tiếp cận khác: bộ nhớ được quản lý thông qua một hệ thống các quy tắc quyền sở hữu, được kiểm tra bởi trình biên dịch (Compiler).

Nếu bất kỳ quy tắc nào bị vi phạm, chương trình sẽ không được biên dịch.

Quyền sở hữu không làm tăng thêm chi phí khi chương trình chạy (Runtime Overhead).

### **Stack và Heap**

Trong nhiều ngôn ngữ lập trình, bạn không cần phải quan tâm quá nhiều đến Stack và Heap. Tuy nhiên, trong Rust, việc hiểu rõ hai vùng bộ nhớ này sẽ giúp bạn hiểu cách thức hoạt động của quyền sở hữu.

Cả Stack và Heap đều là những vùng bộ nhớ mà chương trình có thể sử dụng trong thời gian chạy, nhưng chúng hoạt động theo những cách khác nhau.

**Stack (Ngăn xếp)** lưu trữ dữ liệu theo nguyên tắc vào sau ra trước (Last In, First Out – LIFO).

Hãy tưởng tượng một chồng đĩa: khi bạn đặt thêm một chiếc đĩa lên trên, chiếc đĩa đó sẽ là chiếc đầu tiên được lấy ra.

Việc lưu trữ dữ liệu trên Stack rất nhanh vì:

- Khi thêm dữ liệu, Stack không cần tìm kiếm vị trí trống.
- Khi lấy dữ liệu ra, chỉ cần loại bỏ phần tử trên cùng.
- Tất cả dữ liệu trên Stack phải có kích thước cố định và được xác định tại thời điểm biên dịch.

**Heap (Vùng nhớ động)** là nơi lưu trữ dữ liệu có kích thước không xác định tại thời điểm biên dịch hoặc có thể thay đổi trong quá trình chạy.

Khi lưu dữ liệu trên Heap, chương trình yêu cầu hệ điều hành cấp phát một vùng nhớ có kích thước phù hợp. Sau đó, chương trình nhận được một con trỏ (Pointer) trỏ đến địa chỉ vùng nhớ đó.

Việc truy cập dữ liệu trên Heap thường chậm hơn Stack vì phải truy cập thông qua con trỏ.

**Ví dụ:**

```
fn main() {
    let x = 5;
    let y = String::from("hello");
}
```

- `x` là một số nguyên có kích thước cố định. Giá trị của nó được lưu trên Stack.
- `y` là một biến kiểu `String`. Phần dữ liệu quản lý của nó được lưu trên Stack, còn nội dung chuỗi `"hello"` được lưu trên Heap.

Lưu ý: Cách bố trí bộ nhớ cụ thể có thể phụ thuộc vào kiểu dữ liệu và cách triển khai. Đây là mô hình đơn giản để hiểu nguyên lý.

### **Các quy tắc về quyền sở hữu (Ownership Rules)**

Rust có ba quy tắc chính về quyền sở hữu:

1. Mỗi giá trị trong Rust đều có một biến sở hữu (Owner).
2. Tại một thời điểm, mỗi giá trị chỉ có duy nhất một Owner.
3. Khi Owner vượt ra khỏi phạm vi hoạt động (Scope), giá trị đó sẽ bị hủy (Dropped).

Hãy ghi nhớ ba quy tắc này khi tìm hiểu các ví dụ tiếp theo.

### **Phạm vi hoạt động của biến (Variable Scope)**

Bây giờ, chúng ta đã vượt qua phần cú pháp Rust cơ bản. Trong các ví dụ tiếp theo, sách sẽ không đưa toàn bộ phần `fn main() {` vào mỗi đoạn code. Nếu muốn chạy thử, bạn cần tự đặt các ví dụ bên trong hàm `main`.

Điều này giúp các ví dụ ngắn gọn hơn và tập trung vào nội dung chính thay vì những đoạn code khuôn mẫu.

Để bắt đầu tìm hiểu quyền sở hữu, chúng ta hãy xem xét phạm vi hoạt động của một số biến.

Scope là khoảng phạm vi trong chương trình mà một phần tử có hiệu lực và có thể được sử dụng.

Xét biến sau:

```
let s = "hello";
```

Biến `s` tham chiếu đến một chuỗi ký tự (String Literal). Giá trị của chuỗi này được viết cố định trực tiếp trong mã nguồn chương trình.

Biến `s` có hiệu lực kể từ thời điểm nó được khai báo cho đến khi kết thúc Scope hiện tại.

**Ví dụ 4-1: Biến và phạm vi hoạt động của nó**

```
fn main() {
    {
        // s chưa có hiệu lực tại đây vì chưa được khai báo

        let s = "hello";

        // s bắt đầu có hiệu lực từ đây

        // thực hiện các thao tác với s

    } // Scope kết thúc, s không còn hiệu lực nữa
}
```

Nói cách khác, có hai thời điểm quan trọng:

- Khi `s` đi vào Scope, biến bắt đầu có hiệu lực.
- Biến tiếp tục có hiệu lực cho đến khi nó rời khỏi Scope.

Đến đây, mối quan hệ giữa Scope và thời điểm biến có hiệu lực tương tự như trong các ngôn ngữ lập trình khác.

Bây giờ, chúng ta sẽ tiếp tục bằng cách tìm hiểu kiểu dữ liệu `String`.

### **Kiểu dữ liệu&#x20;**`String`

Để minh họa các quy tắc về quyền sở hữu, chúng ta cần một kiểu dữ liệu phức tạp hơn những kiểu đã tìm hiểu trong phần *Data Types* của Chương 3.

Các kiểu dữ liệu đã học trước đó có những đặc điểm sau:

- Có kích thước được xác định trước.
- Có thể lưu trữ trên Stack.
- Khi Scope kết thúc, dữ liệu được loại bỏ khỏi Stack.
- Có thể sao chép nhanh chóng và đơn giản để tạo ra một bản độc lập khi phần khác của chương trình cần sử dụng cùng giá trị đó trong một Scope khác.

Tuy nhiên, chúng ta muốn tìm hiểu dữ liệu được lưu trên Heap và cách Rust xác định thời điểm cần dọn dẹp dữ liệu đó.

Kiểu `String` là một ví dụ rất phù hợp.

Chúng ta sẽ tập trung vào những đặc điểm của `String` có liên quan đến quyền sở hữu. Những đặc điểm này cũng áp dụng cho các kiểu dữ liệu phức tạp khác, dù chúng được cung cấp bởi thư viện chuẩn hay do chính bạn tạo ra.

Các khía cạnh khác của `String` sẽ được thảo luận trong Chương 8.

Trước đây, chúng ta đã tìm hiểu String Literal, tức chuỗi ký tự được viết cố định trong chương trình.

String Literal rất tiện lợi, nhưng không phù hợp với mọi tình huống cần xử lý văn bản.

Có hai lý do chính:

- String Literal là bất biến (Immutable), nghĩa là không thể thay đổi nội dung sau khi được khai báo.
- Không phải lúc nào chúng ta cũng biết trước giá trị chuỗi khi viết code. Ví dụ: nếu muốn nhận dữ liệu do người dùng nhập vào và lưu trữ nó thì sao?

Đối với những trường hợp này, Rust cung cấp kiểu dữ liệu `String`.

Kiểu dữ liệu này quản lý dữ liệu được cấp phát trên Heap. Vì vậy, nó có thể lưu trữ lượng văn bản mà chúng ta chưa biết trước kích thước tại thời điểm biên dịch.

Bạn có thể tạo một `String` từ String Literal bằng hàm `from`:

```
fn main() {
    let s = String::from("hello");
}
```

Toán tử hai dấu hai chấm `::` cho phép chúng ta đặt hàm `from` bên trong namespace của kiểu `String`, thay vì phải sử dụng một tên hàm riêng như `string_from`.

Chúng ta sẽ tìm hiểu thêm về cú pháp này trong phần *Methods* của Chương 5 và phần quản lý namespace bằng Module trong Chương 7.

Kiểu chuỗi này có thể thay đổi nội dung:

```
fn main() {
    let mut s = String::from("hello");

    s.push_str(", world!"); // Thêm chuỗi vào cuối String

    println!("{s}"); // In ra: hello, world!
}
```

Vậy sự khác biệt ở đây là gì? Tại sao `String` có thể thay đổi nội dung nhưng String Literal thì không?

Sự khác biệt nằm ở cách hai kiểu dữ liệu này quản lý bộ nhớ.

### **Bộ nhớ và việc cấp phát (Memory and Allocation)**

Đối với String Literal, chúng ta biết nội dung của chuỗi tại thời điểm biên dịch. Vì vậy, văn bản được ghi trực tiếp vào tệp thực thi cuối cùng của chương trình.

Đây là lý do String Literal có tốc độ nhanh và hiệu quả.

Tuy nhiên, những đặc tính này có được nhờ tính bất biến của String Literal.

Đáng tiếc là chúng ta không thể đưa sẵn vào tệp nhị phân một vùng nhớ cho mọi đoạn văn bản có kích thước chưa xác định tại thời điểm biên dịch và có thể thay đổi trong quá trình chương trình chạy.

Đối với kiểu `String`, để hỗ trợ một đoạn văn bản có thể thay đổi và tăng kích thước, chúng ta cần cấp phát một vùng nhớ trên Heap. Kích thước vùng nhớ này không cần phải được xác định tại thời điểm biên dịch.

Điều này có nghĩa là:

- Bộ nhớ phải được yêu cầu từ bộ cấp phát bộ nhớ (Memory Allocator) trong thời gian chạy.
- Chúng ta cần có cách trả lại vùng nhớ này cho bộ cấp phát khi không còn sử dụng `String`.

Phần đầu tiên do chúng ta thực hiện.

Khi gọi `String::from`, phần triển khai của hàm sẽ yêu cầu bộ nhớ cần thiết. Đây là cách hoạt động khá phổ biến trong các ngôn ngữ lập trình.

Tuy nhiên, phần thứ hai có sự khác biệt.

Trong các ngôn ngữ sử dụng Garbage Collector (GC), bộ thu gom rác sẽ theo dõi và dọn dẹp bộ nhớ không còn được sử dụng. Vì vậy, chúng ta không cần phải tự quản lý việc này.

Trong phần lớn các ngôn ngữ không có GC, lập trình viên phải tự xác định thời điểm bộ nhớ không còn được sử dụng và gọi lệnh giải phóng bộ nhớ một cách rõ ràng, tương tự như khi yêu cầu cấp phát bộ nhớ.

Thực hiện chính xác công việc này vốn là một vấn đề lập trình khó khăn trong lịch sử.

- Nếu quên giải phóng bộ nhớ, chương trình sẽ lãng phí bộ nhớ.
- Nếu giải phóng quá sớm, biến có thể trở thành không hợp lệ.
- Nếu giải phóng hai lần, chương trình cũng gặp lỗi.

Chúng ta cần đảm bảo mỗi thao tác `allocate` tương ứng chính xác với một thao tác `free`.

Rust sử dụng một cách tiếp cận khác:

**Bộ nhớ sẽ tự động được trả lại khi biến sở hữu nó vượt ra khỏi Scope.**

Hãy xem lại ví dụ về Scope, lần này sử dụng `String` thay vì String Literal:

```
fn main() {
    {
        let s = String::from("hello");
        // s bắt đầu có hiệu lực từ đây

        // thực hiện các thao tác với s

    } // Scope kết thúc, s không còn hiệu lực
}
```

Thời điểm giải phóng bộ nhớ mà `String` sử dụng đã được xác định một cách tự nhiên: khi biến `s` vượt ra khỏi Scope.

Khi một biến vượt ra khỏi Scope, Rust sẽ gọi một hàm đặc biệt thay chúng ta. Hàm này có tên là `drop`.

Tác giả của kiểu `String` có thể đặt code giải phóng bộ nhớ bên trong hàm `drop`.

Rust tự động gọi `drop` tại dấu ngoặc nhọn đóng `}`.

Ghi chú: Trong C++, cách giải phóng tài nguyên khi vòng đời của một đối tượng kết thúc đôi khi được gọi là RAII (Resource Acquisition Is Initialization). Nếu bạn đã từng sử dụng mô hình RAII, hàm `drop` trong Rust sẽ khá quen thuộc.

Cơ chế này có ảnh hưởng rất lớn đến cách viết code Rust.

Ở thời điểm hiện tại, cách hoạt động này có vẻ đơn giản. Tuy nhiên, trong những tình huống phức tạp hơn, khi nhiều biến cùng muốn sử dụng dữ liệu được cấp phát trên Heap, hành vi của chương trình có thể không giống như chúng ta mong đợi.

Hãy cùng tìm hiểu một số tình huống như vậy.

### **Biến và dữ liệu tương tác với nhau thông qua Move**

Trong Rust, nhiều biến có thể tương tác với cùng một dữ liệu theo những cách khác nhau.

**Ví dụ 4-2: Gán giá trị số nguyên từ biến&#x20;**`x`**&#x20;cho biến&#x20;**`y`

```
fn main() {
    let x = 5;
    let y = x;
}
```

Có thể chúng ta đã đoán được đoạn code này thực hiện điều gì:

- Gán giá trị `5` cho biến `x`.
- Sao chép giá trị của `x` và gán cho biến `y`.

Lúc này, chúng ta có hai biến `x` và `y`, cả hai đều có giá trị bằng `5`.

Đúng là như vậy, bởi vì số nguyên là những giá trị đơn giản, có kích thước cố định và đã biết trước. Hai giá trị `5` này được lưu trên Stack.

Bây giờ, hãy xem phiên bản sử dụng `String`:

```
fn main() {
    let s1 = String::from("hello");
    let s2 = s1;
}
```

Đoạn code này trông rất giống ví dụ trước. Vì vậy, chúng ta có thể nghĩ rằng cách hoạt động cũng tương tự:

Dòng thứ hai sẽ tạo một bản sao giá trị của `s1` rồi gán cho `s2`.

Tuy nhiên, thực tế không hoàn toàn như vậy.

Hãy xem cách `String` hoạt động bên trong.

Một giá trị `String` gồm ba thành phần:

1. Con trỏ (Pointer) đến vùng nhớ chứa nội dung chuỗi.
2. Độ dài (Length).
3. Dung lượng (Capacity).

Ba thành phần này được lưu trên Stack.

Phần nội dung thực tế của chuỗi được lưu trên Heap.

Hình 4-1. Cấu trúc bộ nhớ của một String chứa giá trị "hello" được gán cho s1.

Độ dài (Length) cho biết lượng bộ nhớ, tính bằng byte, mà nội dung hiện tại của `String` đang sử dụng.

Dung lượng (Capacity) cho biết tổng lượng bộ nhớ, tính bằng byte, mà `String` đã nhận được từ bộ cấp phát bộ nhớ.

Sự khác biệt giữa Length và Capacity rất quan trọng, nhưng trong phạm vi nội dung hiện tại, chúng ta có thể tạm thời bỏ qua Capacity.

Khi gán `s1` cho `s2`, dữ liệu cấu trúc của `String` được sao chép. Điều đó có nghĩa là chúng ta sao chép:

- Con trỏ.
- Độ dài.
- Dung lượng.

Những thành phần này nằm trên Stack.

**Chúng ta không sao chép dữ liệu trên Heap mà con trỏ đang trỏ đến.**

Nói cách khác, cả `s1` và `s2` đều trỏ đến cùng một vùng dữ liệu trên Heap.

Hình 4-2. Biến s2 chứa bản sao của con trỏ, Length và Capacity từ s1. Cả hai cùng trỏ đến một vùng dữ liệu trên Heap.

Cách biểu diễn này không giống với Hình 4-3, trong đó mỗi biến có một bản sao riêng của dữ liệu trên Heap.

Nếu Rust thực hiện sao chép cả dữ liệu trên Heap, thao tác `s2 = s1` có thể rất tốn kém về hiệu suất khi dữ liệu trên Heap có kích thước lớn.

Hình 4-3. Một khả năng khác của thao tác s2 = s1 nếu Rust sao chép cả dữ liệu trên Heap.

Trước đó, chúng ta đã nói rằng khi một biến vượt ra khỏi Scope, Rust sẽ tự động gọi hàm `drop` để dọn dẹp bộ nhớ Heap mà biến đó sử dụng.

Nhưng Hình 4-2 cho thấy cả hai con trỏ đều trỏ đến cùng một vị trí.

Điều này tạo ra một vấn đề:

Khi `s1` và `s2` cùng vượt ra khỏi Scope, cả hai đều sẽ cố gắng giải phóng cùng một vùng nhớ.

Lỗi này được gọi là **Double Free Error (Lỗi giải phóng bộ nhớ hai lần)**. Đây là một trong những lỗi an toàn bộ nhớ mà chúng ta đã đề cập trước đó.

Giải phóng bộ nhớ hai lần có thể dẫn đến hỏng dữ liệu bộ nhớ (Memory Corruption), thậm chí tạo ra các lỗ hổng bảo mật.

Để đảm bảo an toàn bộ nhớ, sau dòng lệnh:

```
let s2 = s1;
```

Rust xem `s1` không còn hợp lệ.

Do đó, khi `s1` vượt ra khỏi Scope, Rust không cần giải phóng vùng nhớ đó nữa.

Hãy thử sử dụng `s1` sau khi tạo `s2`:

```
fn main() {
    let s1 = String::from("hello");
    let s2 = s1;

    println!("{s1}, world!");
}
```

Bạn sẽ nhận được lỗi biên dịch tương tự như sau:

```
error[E0382]: borrow of moved value: `s1`

2 | let s1 = String::from("hello");
  |     -- move occurs because `s1` has type `String`,
  |        which does not implement the `Copy` trait

3 | let s2 = s1;
  |          -- value moved here

5 | println!("{s1}, world!");
  |            ^^ value borrowed here after move

help: consider cloning the value if the performance cost is acceptable
3 | let s2 = s1.clone();
  |            ++++++++
```

Nếu bạn đã từng nghe các thuật ngữ Shallow Copy (Sao chép nông) và Deep Copy (Sao chép sâu) trong quá trình làm việc với các ngôn ngữ khác, có thể bạn sẽ thấy việc sao chép con trỏ, Length và Capacity mà không sao chép dữ liệu khá giống Shallow Copy.

Tuy nhiên, vì Rust đồng thời vô hiệu hóa biến ban đầu nên thao tác này không được gọi là Shallow Copy.

Nó được gọi là **Move (Chuyển quyền sở hữu)**.

Trong ví dụ này, chúng ta nói rằng `s1` đã được chuyển (Moved) sang `s2`.

Hình 4-4. Biểu diễn bộ nhớ sau khi s1 bị vô hiệu hóa.

Như vậy, vấn đề đã được giải quyết!

Chỉ có `s2` còn hợp lệ. Khi `s2` vượt ra khỏi Scope, chỉ có nó giải phóng vùng nhớ. Không còn tình trạng giải phóng cùng một vùng nhớ hai lần.

Ngoài ra, điều này cũng thể hiện một lựa chọn thiết kế của Rust:

**Rust không tự động tạo bản sao sâu (Deep Copy) của dữ liệu.**

Vì vậy, chúng ta có thể giả định rằng mọi thao tác sao chép tự động đều có chi phí thấp về hiệu suất khi chương trình chạy.

### **Scope và phép gán (Scope and Assignment)**

Điều ngược lại cũng đúng đối với mối quan hệ giữa Scope, quyền sở hữu và việc giải phóng bộ nhớ thông qua hàm `drop`.

Khi bạn gán một giá trị hoàn toàn mới cho một biến đã tồn tại, Rust sẽ gọi `drop` để giải phóng bộ nhớ của giá trị ban đầu ngay lập tức.

Hãy xem ví dụ:

```
fn main() {
    let mut s = String::from("hello");

    s = String::from("ahoy");

    println!("{s}, world!");
}
```

Ban đầu, chúng ta khai báo biến `s` và gán cho nó một giá trị `String` là `"hello"`.

Sau đó, chúng ta lập tức tạo một `String` mới chứa `"ahoy"` và gán nó cho `s`.

Tại thời điểm này, không còn biến nào tham chiếu đến giá trị ban đầu trên Heap nữa.

Hình 4-5. Biểu diễn bộ nhớ sau khi giá trị ban đầu được thay thế hoàn toàn.

Vì vậy, chuỗi ban đầu lập tức không còn được sử dụng.

Rust sẽ chạy hàm `drop` để giải phóng bộ nhớ của chuỗi đó ngay lập tức.

Khi in giá trị ở cuối chương trình, kết quả sẽ là:

```
ahoy, world!
```

### **Biến và dữ liệu tương tác với nhau thông qua Clone**

Nếu muốn sao chép sâu dữ liệu trên Heap của `String`, thay vì chỉ sao chép dữ liệu trên Stack, chúng ta có thể sử dụng một phương thức phổ biến có tên là `clone`.

Chúng ta sẽ tìm hiểu cú pháp phương thức trong Chương 5. Tuy nhiên, vì phương thức là một tính năng phổ biến trong nhiều ngôn ngữ lập trình nên có thể bạn đã quen thuộc với chúng.

Ví dụ về phương thức `clone`:

```
fn main() {
    let s1 = String::from("hello");
    let s2 = s1.clone();

    println!("s1 = {s1}, s2 = {s2}");
}
```

Đoạn code này hoạt động bình thường.

Nó thực hiện đúng hành vi được minh họa trong Hình 4-3: dữ liệu trên Heap cũng được sao chép.

Khi nhìn thấy một lời gọi `clone`, bạn biết rằng một số đoạn code có thể đang được thực thi bên trong phương thức đó và thao tác này có thể tốn kém.

Vì vậy, `clone` là một dấu hiệu trực quan cho thấy đang có một thao tác sao chép khác biệt được thực hiện.

### **Dữ liệu chỉ nằm trên Stack: Copy**

Có một điểm khác mà chúng ta chưa đề cập đến.

Đoạn code sử dụng số nguyên dưới đây vẫn hoạt động bình thường:

```
fn main() {
    let x = 5;
    let y = x;

    println!("x = {x}, y = {y}");
}
```

Điều này có vẻ mâu thuẫn với những gì chúng ta vừa tìm hiểu:

Chúng ta không gọi `clone`, nhưng `x` vẫn hợp lệ và không bị Move sang `y`.

Lý do là các kiểu dữ liệu như số nguyên có kích thước được xác định tại thời điểm biên dịch và được lưu trữ hoàn toàn trên Stack.

Vì vậy, việc sao chép trực tiếp giá trị của chúng rất nhanh.

Không có lý do gì để ngăn `x` tiếp tục hợp lệ sau khi chúng ta tạo biến `y`.

Nói cách khác, trong trường hợp này, không có sự khác biệt giữa sao chép sâu và sao chép nông. Việc gọi `clone` cũng không tạo ra hành vi khác biệt so với thao tác sao chép thông thường. Vì vậy, chúng ta có thể bỏ qua nó.

Rust có một cơ chế đặc biệt gọi là Trait `Copy`, có thể được triển khai cho những kiểu dữ liệu được lưu trên Stack, chẳng hạn như số nguyên.

Chúng ta sẽ tìm hiểu kỹ hơn về Trait trong Chương 10.

Nếu một kiểu dữ liệu triển khai Trait `Copy`, các biến sử dụng kiểu dữ liệu đó sẽ không bị Move. Thay vào đó, giá trị được sao chép một cách đơn giản và biến ban đầu vẫn tiếp tục hợp lệ sau khi gán cho biến khác.

Rust không cho phép chúng ta đánh dấu một kiểu dữ liệu là `Copy` nếu kiểu đó hoặc bất kỳ thành phần nào của nó đã triển khai Trait `Drop`.

Nếu kiểu dữ liệu cần thực hiện một thao tác đặc biệt khi giá trị vượt ra khỏi Scope mà chúng ta lại thêm thuộc tính `Copy`, trình biên dịch sẽ báo lỗi.

Để tìm hiểu cách thêm thuộc tính `Copy` vào kiểu dữ liệu của bạn nhằm triển khai Trait này, hãy xem phần *Derivable Traits* trong Phụ lục C.

Vậy những kiểu dữ liệu nào triển khai Trait `Copy`?

Bạn có thể kiểm tra tài liệu của từng kiểu dữ liệu để xác nhận. Tuy nhiên, theo quy tắc chung, những nhóm giá trị vô hướng đơn giản có thể triển khai `Copy`, còn những kiểu dữ liệu yêu cầu cấp phát bộ nhớ hoặc đại diện cho một loại tài nguyên thì không thể triển khai `Copy`.

Một số kiểu dữ liệu triển khai Trait `Copy`:

- Tất cả các kiểu số nguyên, chẳng hạn như `u32`.
- Kiểu Boolean `bool`, với hai giá trị `true` và `false`.
- Tất cả các kiểu số thực dấu phẩy động, chẳng hạn như `f64`.
- Kiểu ký tự `char`.
- Tuple, nếu tất cả các phần tử bên trong đều triển khai `Copy`.

Ví dụ:

```
(i32, i32)
```

Triển khai `Copy`.

Trong khi đó:

```
(i32, String)
```

Không triển khai `Copy`, vì `String` không triển khai Trait `Copy`.

### **Quyền sở hữu và hàm (Ownership and Functions)**

Cơ chế truyền một giá trị vào hàm tương tự như cơ chế gán giá trị cho biến.

Khi truyền một biến vào hàm, giá trị của nó sẽ được Move hoặc Copy, tương tự như khi thực hiện phép gán.

**Ví dụ 4-3: Hàm với quyền sở hữu và Scope được chú thích**

Tên tệp: `src/main.rs`

```
fn main() {
    let s = String::from("hello"); // s bắt đầu có hiệu lực

    takes_ownership(s); // Giá trị của s được Move vào hàm
                        // Vì vậy, s không còn hợp lệ tại đây

    let x = 5; // x bắt đầu có hiệu lực

    makes_copy(x); // Vì i32 triển khai Trait Copy,
                   // x KHÔNG bị Move vào hàm
                   // Do đó, có thể tiếp tục sử dụng x

} // Tại đây, x vượt ra khỏi Scope, sau đó đến s.
  // Tuy nhiên, vì giá trị của s đã được Move,
  // nên không có thao tác đặc biệt nào xảy ra.

fn takes_ownership(some_string: String) {
    // some_string bắt đầu có hiệu lực

    println!("{some_string}");

} // some_string vượt ra khỏi Scope và drop được gọi.
  // Vùng nhớ chứa dữ liệu của nó được giải phóng.

fn makes_copy(some_integer: i32) {
    // some_integer bắt đầu có hiệu lực

    println!("{some_integer}");

} // some_integer vượt ra khỏi Scope.
  // Không có thao tác đặc biệt nào xảy ra.
```

Nếu chúng ta thử sử dụng `s` sau khi gọi `takes_ownership`, Rust sẽ báo lỗi tại thời điểm biên dịch.

Những kiểm tra tĩnh (Static Checks) này giúp bảo vệ chúng ta khỏi các lỗi lập trình.

Bạn có thể thử thêm code vào hàm `main` để sử dụng `s` và `x`, từ đó quan sát vị trí nào có thể sử dụng chúng và vị trí nào bị các quy tắc quyền sở hữu của Rust ngăn cản.

### **Giá trị trả về và Scope (Return Values and Scope)**

Việc trả về giá trị cũng có thể chuyển quyền sở hữu.

**Ví dụ 4-4: Chuyển quyền sở hữu thông qua giá trị trả về**

Tên tệp: `src/main.rs`

```
fn main() {
    let s1 = gives_ownership();
    // gives_ownership chuyển giá trị trả về
    // sang s1

    let s2 = String::from("hello");
    // s2 bắt đầu có hiệu lực

    let s3 = takes_and_gives_back(s2);
    // s2 được Move vào takes_and_gives_back
    // Sau đó, giá trị trả về của hàm được Move sang s3

} // Tại đây, s3 vượt ra khỏi Scope và được giải phóng.
  // s2 đã bị Move nên không có thao tác nào xảy ra.
  // s1 vượt ra khỏi Scope và được giải phóng.

fn gives_ownership() -> String {
    // gives_ownership sẽ chuyển giá trị trả về
    // cho hàm gọi nó

    let some_string = String::from("yours");
    // some_string bắt đầu có hiệu lực

    some_string
    // some_string được trả về và chuyển quyền sở hữu
    // cho hàm gọi
}

// Hàm này nhận một String và trả về một String.
fn takes_and_gives_back(a_string: String) -> String {
    // a_string bắt đầu có hiệu lực

    a_string
    // a_string được trả về và chuyển quyền sở hữu
    // cho hàm gọi
}
```

Quyền sở hữu của một biến luôn tuân theo cùng một quy tắc:

- Khi gán giá trị cho một biến khác, quyền sở hữu được chuyển sang biến đó.
- Khi một biến chứa dữ liệu trên Heap vượt ra khỏi Scope, giá trị sẽ được dọn dẹp bằng `drop`, trừ khi quyền sở hữu của dữ liệu đã được chuyển sang một biến khác.

Cách hoạt động này tuy đúng nhưng việc nhận quyền sở hữu rồi trả lại quyền sở hữu trong mỗi lần gọi hàm khá rườm rà.

Điều gì sẽ xảy ra nếu chúng ta chỉ muốn một hàm sử dụng giá trị mà không cần nhận quyền sở hữu nó?

Sẽ khá bất tiện nếu mỗi khi truyền một giá trị vào hàm, chúng ta lại phải truyền ngược giá trị đó trở lại nếu muốn tiếp tục sử dụng nó.

Chưa kể, chúng ta còn có thể cần trả về những dữ liệu khác được tạo ra trong quá trình thực thi hàm.

Rust cho phép trả về nhiều giá trị bằng cách sử dụng Tuple.

**Ví dụ 4-5: Trả lại quyền sở hữu của tham số**

Tên tệp: `src/main.rs`

```
fn main() {
    let s1 = String::from("hello");

    let (s2, len) = calculate_length(s1);

    println!("The length of '{s2}' is {len}.");
}

fn calculate_length(s: String) -> (String, usize) {
    let length = s.len();

    (s, length)
}
```

Trong ví dụ này:

- Hàm `calculate_length` nhận quyền sở hữu chuỗi `s1`.
- Hàm tính độ dài chuỗi bằng `s.len()`.
- Hàm trả về một Tuple gồm chuỗi ban đầu và độ dài của nó.
- Quyền sở hữu chuỗi được chuyển trở lại cho biến `s2`.
- Biến `len` nhận giá trị độ dài.

Tuy nhiên, đây là quá nhiều thao tác và khá rườm rà đối với một nhu cầu phổ biến.

May mắn thay, Rust có một tính năng cho phép chúng ta sử dụng giá trị mà không cần chuyển quyền sở hữu: **References (Tham chiếu)**.

## **4.2. Tham chiếu và Mượn dữ liệu (References and Borrowing)**

Vấn đề của cách sử dụng Tuple trong Ví dụ 4-5 là chúng ta phải trả lại `String` cho hàm gọi để có thể tiếp tục sử dụng nó sau khi gọi `calculate_length`.

Nguyên nhân là vì quyền sở hữu của `String` đã được chuyển vào hàm `calculate_length`.

Thay vì làm như vậy, chúng ta có thể cung cấp một tham chiếu (Reference) đến giá trị `String`.

Tham chiếu tương tự như một con trỏ (Pointer): nó chứa địa chỉ mà chúng ta có thể truy cập để lấy dữ liệu được lưu tại địa chỉ đó.

Dữ liệu mà tham chiếu trỏ đến thuộc quyền sở hữu của một biến khác.

Không giống như con trỏ thông thường, một tham chiếu trong Rust được đảm bảo luôn trỏ đến một giá trị hợp lệ thuộc một kiểu dữ liệu cụ thể trong suốt vòng đời của tham chiếu đó.

Hãy xem cách định nghĩa và sử dụng hàm `calculate_length` với tham chiếu làm tham số, thay vì nhận quyền sở hữu giá trị.

Tên tệp: `src/main.rs`

```
fn main() {
    let s1 = String::from("hello");

    let len = calculate_length(&s1);

    println!("The length of '{s1}' is {len}.");
}

fn calculate_length(s: &String) -> usize {
    s.len()
}
```

Trước tiên, hãy chú ý rằng toàn bộ phần Tuple trong khai báo biến và giá trị trả về của hàm đã biến mất.

Thứ hai, chúng ta truyền `&s1` vào hàm `calculate_length`. Trong phần định nghĩa hàm, tham số được khai báo là `&String` thay vì `String`.

Các ký hiệu `&` này biểu thị tham chiếu. Chúng cho phép bạn tham chiếu đến một giá trị mà không cần nhận quyền sở hữu giá trị đó.

Hình 4-6. Tham chiếu &String của biến s trỏ đến String s1.

**Ghi chú:** Thao tác ngược lại với việc tạo tham chiếu bằng `&` được gọi là giải tham chiếu (Dereferencing), thực hiện bằng toán tử `*`.

Chúng ta sẽ thấy một số cách sử dụng toán tử giải tham chiếu trong Chương 8 và tìm hiểu chi tiết hơn về nó trong Chương 15.

Hãy xem xét kỹ hơn lời gọi hàm:

```
fn main() {
    let s1 = String::from("hello");

    let len = calculate_length(&s1);

    println!("The length of '{s1}' is {len}.");
}

fn calculate_length(s: &String) -> usize {
    s.len()
}
```

Cú pháp `&s1` cho phép chúng ta tạo một tham chiếu đến giá trị của `s1` mà không sở hữu giá trị đó.

Vì tham chiếu không sở hữu dữ liệu nên giá trị mà nó trỏ đến sẽ không bị hủy khi tham chiếu ngừng được sử dụng.

Tương tự, chữ ký hàm (Function Signature) sử dụng `&` để biểu thị rằng kiểu dữ liệu của tham số `s` là một tham chiếu.

Hãy thêm chú thích để làm rõ:

```
fn main() {
    let s1 = String::from("hello");

    let len = calculate_length(&s1);

    println!("The length of '{s1}' is {len}.");
}

fn calculate_length(s: &String) -> usize {
    // s là một tham chiếu đến String
    s.len()
}
// Tại đây, s vượt ra khỏi Scope.
// Nhưng vì s không sở hữu dữ liệu mà nó tham chiếu đến,
// nên String không bị hủy.
```

Scope mà biến `s` có hiệu lực cũng giống như Scope của bất kỳ tham số hàm nào khác.

Tuy nhiên, giá trị mà tham chiếu trỏ đến không bị hủy khi `s` ngừng được sử dụng, bởi vì `s` không sở hữu giá trị đó.

Khi hàm nhận tham chiếu làm tham số thay vì nhận trực tiếp giá trị, chúng ta không cần trả lại giá trị để chuyển quyền sở hữu về cho hàm gọi, bởi vì ngay từ đầu chúng ta chưa từng sở hữu nó.

Chúng ta gọi hành động tạo một tham chiếu là **Borrowing (Mượn dữ liệu)**.

Tương tự như trong đời sống thực, nếu một người sở hữu một vật gì đó, bạn có thể mượn vật đó từ họ.

Khi sử dụng xong, bạn phải trả lại. Bạn không sở hữu vật đó.

Vậy điều gì xảy ra nếu chúng ta cố gắng thay đổi dữ liệu đang được mượn?

Hãy thử code trong Ví dụ 4-6.

Kết quả: Code không hoạt động!

**Ví dụ 4-6: Cố gắng thay đổi một giá trị đang được mượn**

Tên tệp: `src/main.rs`

```
fn main() {
    let s = String::from("hello");

    change(&s);
}

fn change(some_string: &String) {
    some_string.push_str(", world");
}
```

Bạn sẽ nhận được lỗi:

```
error[E0596]: cannot borrow `*some_string` as mutable,
as it is behind a `&` reference

some_string.push_str(", world");
^^^^^^^^^^^ `some_string` is a `&` reference,
so it cannot be borrowed as mutable

help: consider changing this to be a mutable reference

fn change(some_string: &mut String) {
                         +++
```

Cũng giống như biến mặc định là bất biến, tham chiếu cũng mặc định là bất biến.

Chúng ta không được phép thay đổi dữ liệu thông qua một tham chiếu bất biến.

### **Tham chiếu có thể thay đổi (Mutable References)**

Chúng ta có thể sửa code trong Ví dụ 4-6 để cho phép thay đổi dữ liệu đang được mượn bằng một vài điều chỉnh nhỏ.

Lần này, chúng ta sẽ sử dụng tham chiếu có thể thay đổi (Mutable Reference).

Tên tệp: `src/main.rs`

```
fn main() {
    let mut s = String::from("hello");

    change(&mut s);
}

fn change(some_string: &mut String) {
    some_string.push_str(", world");
}
```

Trước tiên, chúng ta thay đổi khai báo `s` thành `mut`.

Tiếp theo, khi gọi hàm `change`, chúng ta tạo tham chiếu có thể thay đổi bằng `&mut s`.

Cuối cùng, chúng ta cập nhật chữ ký của hàm để nhận tham chiếu có thể thay đổi:

```
some_string: &mut String
```

Nhờ vậy, chúng ta thể hiện rất rõ rằng hàm `change` sẽ thay đổi giá trị mà nó mượn.

Tuy nhiên, tham chiếu có thể thay đổi có một hạn chế quan trọng:

**Nếu bạn đang có một tham chiếu có thể thay đổi đến một giá trị, bạn không thể đồng thời có bất kỳ tham chiếu nào khác đến cùng giá trị đó.**

Đoạn code cố gắng tạo hai tham chiếu có thể thay đổi đến `s` dưới đây sẽ không biên dịch được:

```
fn main() {
    let mut s = String::from("hello");

    let r1 = &mut s;
    let r2 = &mut s;

    println!("{r1}, {r2}");
}
```

Lỗi nhận được:

```
error[E0499]: cannot borrow `s` as mutable
more than once at a time

let r1 = &mut s;
         ------ first mutable borrow occurs here

let r2 = &mut s;
         ^^^^^^ second mutable borrow occurs here

println!("{r1}, {r2}");
          -- first borrow later used here
```

Lỗi này cho biết code không hợp lệ vì chúng ta không thể mượn `s` dưới dạng có thể thay đổi nhiều hơn một lần tại cùng một thời điểm.

Lần mượn có thể thay đổi đầu tiên nằm trong `r1` và phải tiếp tục tồn tại cho đến khi được sử dụng trong `println!`.

Tuy nhiên, giữa thời điểm tạo tham chiếu có thể thay đổi đầu tiên và thời điểm sử dụng nó, chúng ta lại cố gắng tạo thêm một tham chiếu có thể thay đổi khác trong `r2`, cùng mượn dữ liệu mà `r1` đang tham chiếu đến.

Quy tắc ngăn chặn nhiều tham chiếu có thể thay đổi đến cùng một dữ liệu tại cùng một thời điểm cho phép Rust hỗ trợ việc thay đổi dữ liệu theo một cách được kiểm soát chặt chẽ.

Đây là điều mà những người mới học Rust thường gặp khó khăn, bởi vì hầu hết các ngôn ngữ khác cho phép bạn thay đổi dữ liệu bất cứ khi nào muốn.

Lợi ích của hạn chế này là Rust có thể ngăn chặn **Data Race (Tranh chấp dữ liệu)** ngay tại thời điểm biên dịch.

Data Race tương tự như Race Condition (Điều kiện tranh chấp) và xảy ra khi đồng thời có đủ ba điều kiện sau:

1. Hai hoặc nhiều con trỏ truy cập cùng một dữ liệu tại cùng một thời điểm.
2. Ít nhất một trong các con trỏ đang được sử dụng để ghi dữ liệu.
3. Không có cơ chế nào được sử dụng để đồng bộ hóa việc truy cập dữ liệu.

Data Race gây ra hành vi không xác định (Undefined Behavior). Loại lỗi này có thể rất khó phát hiện và sửa chữa khi chúng ta phải tìm kiếm nguyên nhân trong thời gian chạy.

Rust ngăn chặn vấn đề này bằng cách từ chối biên dịch những đoạn code có Data Race!

Như thường lệ, chúng ta có thể sử dụng dấu ngoặc nhọn để tạo một Scope mới. Điều này cho phép có nhiều tham chiếu có thể thay đổi, miễn là chúng không tồn tại đồng thời.

```
fn main() {
    let mut s = String::from("hello");

    {
        let r1 = &mut s;
    } // r1 vượt ra khỏi Scope tại đây.
      // Vì vậy, chúng ta có thể tạo tham chiếu mới.

    let r2 = &mut s;
}
```

Rust cũng áp dụng một quy tắc tương tự đối với việc kết hợp tham chiếu có thể thay đổi và tham chiếu bất biến.

Đoạn code sau sẽ gây ra lỗi:

```
fn main() {
    let mut s = String::from("hello");

    let r1 = &s;     // Không có vấn đề
    let r2 = &s;     // Không có vấn đề
    let r3 = &mut s; // VẤN ĐỀ LỚN!

    println!("{r1}, {r2}, and {r3}");
}
```

Lỗi nhận được:

```
error[E0502]: cannot borrow `s` as mutable
because it is also borrowed as immutable

let r1 = &s; // immutable borrow occurs here
let r2 = &s; // immutable borrow occurs here
let r3 = &mut s; // mutable borrow occurs here

println!("{r1}, {r2}, and {r3}");
         -- immutable borrow later used here
```

Chúng ta không thể có một tham chiếu có thể thay đổi trong khi vẫn đang có một tham chiếu bất biến đến cùng một giá trị.

Người sử dụng tham chiếu bất biến không mong đợi giá trị đột nhiên thay đổi ngay trước mắt họ!

Tuy nhiên, nhiều tham chiếu bất biến vẫn được cho phép, bởi vì những người chỉ đọc dữ liệu không thể làm ảnh hưởng đến việc đọc dữ liệu của người khác.

Hãy lưu ý rằng Scope của một tham chiếu bắt đầu từ vị trí nó được tạo và kéo dài đến lần cuối cùng tham chiếu đó được sử dụng.

Ví dụ, đoạn code sau sẽ biên dịch thành công vì lần sử dụng cuối cùng của các tham chiếu bất biến nằm trong `println!`, trước khi tham chiếu có thể thay đổi được tạo ra:

```
fn main() {
    let mut s = String::from("hello");

    let r1 = &s; // Không có vấn đề
    let r2 = &s; // Không có vấn đề

    println!("{r1} and {r2}");

    // Các biến r1 và r2 sẽ không được sử dụng sau thời điểm này.

    let r3 = &mut s; // Không có vấn đề

    println!("{r3}");
}
```

Scope của các tham chiếu bất biến `r1` và `r2` kết thúc sau câu lệnh `println!` cuối cùng sử dụng chúng.

Thời điểm đó nằm trước khi tham chiếu có thể thay đổi `r3` được tạo ra.

Hai Scope này không chồng lấn lên nhau nên code được cho phép.

Trình biên dịch có thể xác định rằng tham chiếu không còn được sử dụng tại một thời điểm trước khi kết thúc Scope.

Mặc dù lỗi liên quan đến Borrowing đôi khi có thể khiến bạn cảm thấy khó chịu, hãy nhớ rằng trình biên dịch Rust đang chỉ ra một lỗi tiềm ẩn từ rất sớm:

- Tại thời điểm biên dịch thay vì đợi đến thời gian chạy.
- Chỉ rõ chính xác vị trí xảy ra vấn đề.

Nhờ vậy, bạn không cần phải mất thời gian truy tìm lý do tại sao dữ liệu không còn có giá trị như bạn mong đợi.

### **Tham chiếu treo (Dangling References)**

Trong các ngôn ngữ sử dụng con trỏ, chúng ta rất dễ vô tình tạo ra một Dangling Pointer (Con trỏ treo).

Đây là một con trỏ tham chiếu đến vị trí bộ nhớ mà có thể đã được giải phóng hoặc được sử dụng cho mục đích khác.

Tình huống này xảy ra khi chúng ta giải phóng một vùng nhớ nhưng vẫn giữ lại một con trỏ trỏ đến vùng nhớ đó.

Ngược lại, trong Rust, trình biên dịch đảm bảo rằng các tham chiếu sẽ không bao giờ trở thành Dangling References.

Nếu bạn có một tham chiếu đến dữ liệu, trình biên dịch sẽ đảm bảo rằng dữ liệu đó không bị đưa ra khỏi Scope trước khi chính tham chiếu đến dữ liệu đó kết thúc vòng đời.

Hãy thử tạo một tham chiếu treo để xem cách Rust ngăn chặn vấn đề này bằng lỗi biên dịch.

Tên tệp: `src/main.rs`

```
fn main() {
    let reference_to_nothing = dangle();
}

fn dangle() -> &String {
    let s = String::from("hello");

    &s
}
```

Lỗi nhận được:

```
error[E0106]: missing lifetime specifier

fn dangle() -> &String {
               ^ expected named lifetime parameter

= help: this function's return type contains a borrowed value,
but there is no value for it to be borrowed from

help: instead, you are more likely to want to return
an owned value

fn dangle() -> String {
```

Thông báo lỗi này đề cập đến một tính năng mà chúng ta chưa tìm hiểu: **Lifetimes (Vòng đời)**.

Chúng ta sẽ thảo luận chi tiết về Lifetimes trong Chương 10.

Tuy nhiên, nếu bỏ qua những phần liên quan đến Lifetimes, thông báo lỗi vẫn chứa lời giải thích quan trọng cho vấn đề:

```
this function's return type contains a borrowed value,
but there is no value for it to be borrowed from
```

Nghĩa là:

Kiểu trả về của hàm chứa một giá trị được mượn, nhưng không có giá trị nào phù hợp để tham chiếu đến.

Hãy xem xét kỹ hơn những gì xảy ra trong từng bước của code `dangle`.

Tên tệp: `src/main.rs`

```
fn main() {
    let reference_to_nothing = dangle();
}

fn dangle() -> &String {
    // dangle trả về một tham chiếu đến String

    let s = String::from("hello");
    // s là một String mới

    &s
    // Trả về một tham chiếu đến String s
} // Tại đây, s vượt ra khỏi Scope và bị hủy.
  // Vùng nhớ của nó được giải phóng.
  // NGUY HIỂM!
```

Vì `s` được tạo bên trong hàm `dangle`, nên khi quá trình thực thi hàm `dangle` kết thúc, `s` sẽ bị giải phóng.

Nhưng chúng ta lại cố gắng trả về một tham chiếu đến nó.

Điều đó có nghĩa là tham chiếu này sẽ trỏ đến một `String` không còn hợp lệ.

Đây là điều không được phép xảy ra!

Rust sẽ không cho phép chúng ta thực hiện việc này.

Giải pháp là trả về trực tiếp `String`:

```
fn main() {
    let string = no_dangle();
}

fn no_dangle() -> String {
    let s = String::from("hello");

    s
}
```

Code này hoạt động mà không gặp vấn đề nào.

Quyền sở hữu được chuyển ra khỏi hàm và không có vùng nhớ nào bị giải phóng tại thời điểm đó.

### **Các quy tắc của References (The Rules of References)**

Hãy tổng kết lại những gì chúng ta đã tìm hiểu về References:

1. Tại một thời điểm, bạn chỉ có thể có một tham chiếu có thể thay đổi hoặc có bất kỳ số lượng tham chiếu bất biến nào.
2. Các tham chiếu luôn phải hợp lệ.

Tiếp theo, chúng ta sẽ tìm hiểu một loại tham chiếu khác: Slices.

## **4.3. Kiểu Slice (The Slice Type)**

Slice cho phép bạn tham chiếu đến một chuỗi phần tử liên tiếp (Contiguous Sequence of Elements) trong một Collection.

Slice là một dạng tham chiếu, vì vậy nó không sở hữu dữ liệu.

Hãy xem xét một bài toán lập trình nhỏ:

Viết một hàm nhận vào một chuỗi gồm nhiều từ được phân cách bằng dấu cách và trả về từ đầu tiên tìm thấy trong chuỗi đó.

Nếu hàm không tìm thấy dấu cách nào, điều đó có nghĩa toàn bộ chuỗi chỉ chứa một từ. Vì vậy, hàm cần trả về toàn bộ chuỗi.

**Ghi chú:** Để đơn giản hóa việc giới thiệu Slice, phần này giả định chỉ sử dụng ASCII. Nội dung chi tiết hơn về cách xử lý UTF-8 sẽ được trình bày trong phần *Storing UTF-8 Encoded Text with Strings* của Chương 8.

### **Vấn đề khi không sử dụng Slice**

Hãy thử xây dựng chữ ký hàm (Function Signature) mà không sử dụng Slice để hiểu vấn đề mà Slice sẽ giải quyết.

```
fn first_word(s: &String) -> ?
```

Hàm `first_word` nhận một tham số kiểu `&String`.

Chúng ta không cần nhận quyền sở hữu dữ liệu, vì vậy cách khai báo này hoàn toàn phù hợp.

Trong Rust, theo phong cách lập trình thông dụng (Idiomatic Rust), các hàm không nhận quyền sở hữu đối với tham số trừ khi chúng thực sự cần điều đó. Lý do sẽ trở nên rõ ràng hơn khi chúng ta tiếp tục tìm hiểu.

Nhưng hàm nên trả về giá trị gì?

Chúng ta không có cách trực tiếp để biểu diễn một phần của chuỗi.

Tuy nhiên, chúng ta có thể trả về chỉ số kết thúc của từ, được xác định bằng vị trí dấu cách.

Hãy thử cách này.

**Ví dụ 4-7: Hàm&#x20;**`first_word`**&#x20;trả về chỉ số byte trong tham số&#x20;**`String`

Tên tệp: `src/main.rs`

```
fn first_word(s: &String) -> usize {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return i;
        }
    }

    s.len()
}

fn main() {}
```

Vì cần duyệt qua từng phần tử của `String` để kiểm tra xem giá trị đó có phải dấu cách hay không, chúng ta chuyển `String` thành một mảng byte bằng phương thức `as_bytes()`.

Tiếp theo, chúng ta tạo một Iterator trên mảng byte bằng phương thức `iter()`.

Chúng ta sẽ tìm hiểu chi tiết hơn về Iterator trong Chương 13.

Ở thời điểm hiện tại, bạn chỉ cần biết:

- `iter()` là một phương thức trả về lần lượt từng phần tử trong Collection.
- `enumerate()` bao bọc kết quả của `iter()` và trả về mỗi phần tử dưới dạng một Tuple.

Phần tử đầu tiên trong Tuple do `enumerate()` trả về là chỉ số (Index), phần tử thứ hai là một tham chiếu đến phần tử tương ứng.

Cách này thuận tiện hơn so với việc tự tính toán chỉ số.

Vì phương thức `enumerate()` trả về một Tuple nên chúng ta có thể sử dụng Pattern (Mẫu) để phân rã Tuple đó.

Chúng ta sẽ tìm hiểu kỹ hơn về Pattern trong Chương 6.

Trong vòng lặp `for`, chúng ta khai báo Pattern gồm:

- `i`: Chỉ số của phần tử trong Tuple.
- `&item`: Byte đơn lẻ trong Tuple.

Vì chúng ta nhận được một tham chiếu đến phần tử từ `.iter().enumerate()`, nên cần sử dụng `&` trong Pattern.

Bên trong vòng lặp `for`, chúng ta tìm byte biểu diễn dấu cách bằng cú pháp Byte Literal:

```
b' '
```

Nếu tìm thấy dấu cách, hàm trả về vị trí của nó.

Nếu không tìm thấy, hàm trả về độ dài chuỗi bằng cách sử dụng `s.len()`.

Như vậy, chúng ta đã có cách tìm chỉ số kết thúc của từ đầu tiên trong chuỗi.

Tuy nhiên, có một vấn đề.

Chúng ta đang trả về một giá trị `usize` độc lập. Giá trị này chỉ có ý nghĩa khi được đặt trong ngữ cảnh của `&String`.

Nói cách khác, vì chỉ số được lưu riêng biệt với `String`, không có gì đảm bảo rằng nó vẫn còn hợp lệ trong tương lai.

Hãy xem chương trình trong Ví dụ 4-8 sử dụng hàm `first_word` từ Ví dụ 4-7.

**Ví dụ 4-8: Lưu kết quả trả về từ&#x20;**`first_word`**, sau đó thay đổi nội dung String**

Tên tệp: `src/main.rs`

```
fn first_word(s: &String) -> usize {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return i;
        }
    }

    s.len()
}

fn main() {
    let mut s = String::from("hello world");

    let word = first_word(&s);
    // word nhận giá trị 5

    s.clear();
    // Xóa toàn bộ nội dung String, khiến nó trở thành ""

    // word vẫn có giá trị 5 tại đây.
    // Nhưng s không còn nội dung nào để sử dụng chỉ số 5.
    // Vì vậy, word hoàn toàn không còn hợp lệ!
}
```

Chương trình này vẫn biên dịch thành công và cũng sẽ không gặp lỗi nếu chúng ta sử dụng `word` sau khi gọi `s.clear()`.

Bởi vì `word` hoàn toàn không liên kết với trạng thái của `s`, nên nó vẫn giữ nguyên giá trị `5`.

Chúng ta có thể sử dụng giá trị `5` đó cùng với biến `s` để cố gắng lấy từ đầu tiên.

Tuy nhiên, đây sẽ là một lỗi vì nội dung của `s` đã thay đổi kể từ khi chúng ta lưu giá trị `5` vào `word`.

Việc phải lo lắng rằng chỉ số trong `word` có thể không còn đồng bộ với dữ liệu trong `s` là điều rất phiền phức và dễ gây lỗi!

Việc quản lý những chỉ số này thậm chí còn dễ gặp lỗi hơn nếu chúng ta viết thêm hàm `second_word`.

Chữ ký hàm có thể phải được khai báo như sau:

```
fn second_word(s: &String) -> (usize, usize) {
```

Lúc này, chúng ta phải theo dõi cả chỉ số bắt đầu và chỉ số kết thúc.

Chúng ta có thêm nhiều giá trị được tính toán dựa trên một trạng thái dữ liệu cụ thể nhưng lại không liên kết trực tiếp với trạng thái đó.

Kết quả là có ba biến độc lập cần được duy trì đồng bộ với nhau.

May mắn thay, Rust có giải pháp cho vấn đề này: **String Slices (Slice chuỗi)**.

### **String Slices (Slice chuỗi)**

String Slice là một tham chiếu đến một chuỗi phần tử liên tiếp của một `String`.

Nó có dạng như sau:

```
fn main() {
    let s = String::from("hello world");

    let hello = &s[0..5];
    let world = &s[6..11];
}
```

Thay vì tham chiếu đến toàn bộ `String`, biến `hello` chỉ tham chiếu đến một phần của `String`.

Phần `[0..5]` xác định phạm vi dữ liệu mà chúng ta muốn tham chiếu đến.

Chúng ta tạo Slice bằng cách sử dụng một phạm vi bên trong dấu ngoặc vuông:

```
[starting_index..ending_index]
```

Trong đó:

- `starting_index`: Vị trí bắt đầu của Slice.
- `ending_index`: Vị trí ngay sau phần tử cuối cùng của Slice.

Bên trong, cấu trúc dữ liệu Slice lưu trữ vị trí bắt đầu và độ dài của Slice.

Độ dài này tương ứng với:

```
ending_index - starting_index
```

Ví dụ:

```
let world = &s[6..11];
```

`world` là một Slice chứa:

- Một con trỏ đến byte tại vị trí 6 của `s`.
- Một giá trị Length bằng 5.

Hình 4-7. String Slice tham chiếu đến một phần của String.

Với cú pháp Range `..` của Rust, nếu muốn bắt đầu từ chỉ số 0, bạn có thể bỏ giá trị phía trước hai dấu chấm.

Hai cách viết sau tương đương:

```
fn main() {
    let s = String::from("hello");

    let slice = &s[0..2];
    let slice = &s[..2];
}
```

Tương tự, nếu Slice bao gồm byte cuối cùng của `String`, bạn có thể bỏ số ở phía sau.

Hai cách viết sau tương đương:

```
fn main() {
    let s = String::from("hello");

    let len = s.len();

    let slice = &s[3..len];
    let slice = &s[3..];
}
```

Bạn cũng có thể bỏ cả hai giá trị để lấy Slice của toàn bộ chuỗi.

Hai cách viết sau tương đương:

```
fn main() {
    let s = String::from("hello");

    let len = s.len();

    let slice = &s[0..len];
    let slice = &s[..];
}
```

**Ghi chú:** Các chỉ số Range của String Slice phải nằm tại những ranh giới ký tự UTF-8 hợp lệ.

Nếu cố gắng tạo String Slice ở giữa một ký tự có nhiều byte, chương trình sẽ gặp lỗi khi thực hiện thao tác này.

Với tất cả thông tin trên, hãy viết lại hàm `first_word` để trả về một Slice.

Kiểu dữ liệu biểu thị String Slice được viết là `&str`.

Tên tệp: `src/main.rs`

```
fn first_word(s: &String) -> &str {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }

    &s[..]
}

fn main() {}
```

Chúng ta vẫn tìm chỉ số kết thúc của từ theo cách tương tự Ví dụ 4-7: tìm vị trí xuất hiện đầu tiên của dấu cách.

Khi tìm thấy dấu cách, chúng ta trả về một String Slice bằng cách sử dụng vị trí bắt đầu của chuỗi và chỉ số của dấu cách làm chỉ số bắt đầu và kết thúc.

Bây giờ, khi gọi `first_word`, chúng ta nhận được một giá trị duy nhất được liên kết với dữ liệu gốc.

Giá trị này bao gồm:

- Một tham chiếu đến vị trí bắt đầu của Slice.
- Số lượng phần tử trong Slice.

Cách trả về Slice cũng có thể được sử dụng cho hàm `second_word`:

```
fn second_word(s: &String) -> &str {
```

Giờ đây, chúng ta có một API đơn giản và khó sử dụng sai hơn rất nhiều.

Điều này là do trình biên dịch sẽ đảm bảo rằng các tham chiếu đến `String` luôn hợp lệ.

Hãy nhớ lại lỗi trong chương trình ở Ví dụ 4-8: chúng ta lấy chỉ số kết thúc của từ đầu tiên, sau đó xóa chuỗi khiến chỉ số đó không còn hợp lệ.

Code đó sai về mặt logic nhưng không tạo ra lỗi ngay lập tức.

Vấn đề chỉ xuất hiện sau này nếu chúng ta tiếp tục sử dụng chỉ số của từ đầu tiên với một chuỗi đã bị xóa nội dung.

Slice khiến loại lỗi này không thể xảy ra theo cách đó và giúp chúng ta phát hiện vấn đề sớm hơn nhiều.

Nếu sử dụng phiên bản `first_word` trả về Slice, đoạn code sau sẽ gây ra lỗi biên dịch.

Tên tệp: `src/main.rs`

```
fn first_word(s: &String) -> &str {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }

    &s[..]
}

fn main() {
    let mut s = String::from("hello world");

    let word = first_word(&s);

    s.clear(); // Lỗi!

    println!("the first word is: {word}");
}
```

Lỗi từ trình biên dịch:

```
error[E0502]: cannot borrow `s` as mutable
because it is also borrowed as immutable

let word = first_word(&s);
                       -- immutable borrow occurs here

s.clear();
^^^^^^^^^ mutable borrow occurs here

println!("the first word is: {word}");
                             ---- immutable borrow later used here
```

Hãy nhớ lại các quy tắc Borrowing:

Nếu chúng ta có một tham chiếu bất biến đến một giá trị, chúng ta không thể đồng thời tạo một tham chiếu có thể thay đổi đến giá trị đó.

Vì phương thức `clear()` cần cắt ngắn nội dung của `String`, nó cần một tham chiếu có thể thay đổi.

Trong khi đó, câu lệnh `println!` sau lời gọi `clear()` lại sử dụng tham chiếu được lưu trong `word`.

Do đó, tham chiếu bất biến vẫn phải tồn tại tại thời điểm đó.

Rust không cho phép tham chiếu có thể thay đổi trong `clear()` và tham chiếu bất biến trong `word` tồn tại đồng thời.

Vì vậy, chương trình không thể biên dịch.

Như vậy, Rust không chỉ giúp API dễ sử dụng hơn mà còn loại bỏ hoàn toàn một nhóm lỗi ngay tại thời điểm biên dịch!

### **String Literal dưới dạng Slice (String Literals as Slices)**

Hãy nhớ rằng chúng ta đã tìm hiểu String Literal được lưu bên trong tệp nhị phân của chương trình.

Bây giờ, khi đã biết về Slice, chúng ta có thể hiểu rõ hơn về String Literal.

```
fn main() {
    let s = "Hello, world!";
}
```

Kiểu dữ liệu của `s` trong ví dụ này là `&str`.

Đây là một Slice tham chiếu đến một vị trí cụ thể bên trong tệp nhị phân của chương trình.

Đây cũng chính là lý do String Literal là bất biến: `&str` là một tham chiếu bất biến.

### **String Slices làm tham số (String Slices as Parameters)**

Việc biết rằng chúng ta có thể tạo Slice từ String Literal và giá trị `String` dẫn đến một cải tiến nữa cho hàm `first_word`.

Đó là chữ ký hàm:

```
fn first_word(s: &String) -> &str {
```

Một lập trình viên Rust có nhiều kinh nghiệm hơn sẽ viết chữ ký hàm như trong Ví dụ 4-9.

Lý do là cách viết này cho phép chúng ta sử dụng cùng một hàm với cả giá trị `&String` và `&str`.

**Ví dụ 4-9: Cải tiến hàm&#x20;**`first_word`**&#x20;bằng cách sử dụng String Slice làm kiểu dữ liệu của tham số&#x20;**`s`

Tên tệp: `src/main.rs`

```
fn first_word(s: &str) -> &str {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }

    &s[..]
}

fn main() {
    let my_string = String::from("hello world");

    // first_word hoạt động với Slice của String,
    // dù là một phần hay toàn bộ chuỗi.
    let word = first_word(&my_string[0..6]);
    let word = first_word(&my_string[..]);

    // first_word cũng hoạt động với tham chiếu đến String.
    // Chúng tương đương với Slice của toàn bộ String.
    let word = first_word(&my_string);

    let my_string_literal = "hello world";

    // first_word hoạt động với Slice của String Literal,
    // dù là một phần hay toàn bộ chuỗi.
    let word = first_word(&my_string_literal[0..6]);
    let word = first_word(&my_string_literal[..]);

    // Vì String Literal vốn đã là String Slice,
    // nên có thể sử dụng trực tiếp mà không cần cú pháp Slice.
    let word = first_word(my_string_literal);
}
```

Nếu có một String Slice, chúng ta có thể truyền trực tiếp nó vào hàm.

Nếu có một `String`, chúng ta có thể truyền một Slice của `String` hoặc một tham chiếu đến `String`.

Sự linh hoạt này tận dụng tính năng Deref Coercion (Tự động chuyển đổi giải tham chiếu).

Chúng ta sẽ tìm hiểu về tính năng này trong phần *Using Deref Coercions in Functions and Methods* của Chương 15.

Việc định nghĩa hàm nhận String Slice thay vì tham chiếu đến `String` giúp API tổng quát và hữu ích hơn mà không làm mất bất kỳ chức năng nào.

### **Các Slice khác (Other Slices)**

Như bạn có thể hình dung, String Slice chỉ dành riêng cho chuỗi.

Tuy nhiên, Rust còn có một kiểu Slice tổng quát hơn.

Hãy xem xét mảng sau:

```
fn main() {
    let a = [1, 2, 3, 4, 5];
}
```

Cũng giống như việc muốn tham chiếu đến một phần của chuỗi, đôi khi chúng ta cũng muốn tham chiếu đến một phần của mảng.

Chúng ta có thể thực hiện như sau:

```
fn main() {
    let a = [1, 2, 3, 4, 5];

    let slice = &a[1..3];

    assert_eq!(slice, &[2, 3]);
}
```

Slice này có kiểu dữ liệu:

```
&[i32]
```

Nó hoạt động giống như String Slice, bằng cách lưu trữ một tham chiếu đến phần tử đầu tiên và độ dài của Slice.

Bạn sẽ sử dụng loại Slice này cho nhiều loại Collection khác nhau.

Chúng ta sẽ tìm hiểu chi tiết hơn về những Collection này khi học về Vector trong Chương 8.

## **Tổng kết Chương 4 (Summary)**

Các khái niệm Ownership, Borrowing và Slices đảm bảo tính an toàn bộ nhớ (Memory Safety) trong các chương trình Rust ngay tại thời điểm biên dịch.

Ngôn ngữ Rust cung cấp cho bạn khả năng kiểm soát việc sử dụng bộ nhớ tương tự như các ngôn ngữ lập trình hệ thống khác.

Tuy nhiên, nhờ cơ chế tự động dọn dẹp dữ liệu khi biến sở hữu dữ liệu đó vượt ra khỏi Scope, bạn không cần phải tự viết và gỡ lỗi những đoạn code bổ sung để quản lý bộ nhớ.

Quyền sở hữu ảnh hưởng đến cách hoạt động của rất nhiều thành phần khác trong Rust.

Vì vậy, chúng ta sẽ tiếp tục tìm hiểu sâu hơn về những khái niệm này trong các chương tiếp theo.

Hãy chuyển sang Chương 5 để tìm hiểu cách nhóm các thành phần dữ liệu có liên quan với nhau bằng `struct`.

## **Kiến thức trọng tâm cần nắm sau Chương 4**

Đây là bảng tổng hợp để bạn hệ thống lại những khái niệm quan trọng vừa học.

| Khái niệm          | Ý nghĩa                                                    |
| ------------------ | ---------------------------------------------------------- |
| Ownership          | Mỗi giá trị có một Owner duy nhất tại một thời điểm.       |
| Scope              | Phạm vi tồn tại của biến.                                  |
| Move               | Chuyển quyền sở hữu từ biến này sang biến khác.            |
| Clone              | Sao chép độc lập dữ liệu, bao gồm dữ liệu trên Heap.       |
| Copy               | Sao chép giá trị đơn giản, biến ban đầu vẫn sử dụng được.  |
| Drop               | Tự động giải phóng tài nguyên khi Owner kết thúc vòng đời. |
| Reference          | Tham chiếu đến dữ liệu mà không sở hữu nó.                 |
| Borrowing          | Mượn dữ liệu thông qua Reference.                          |
| Mutable Reference  | Tham chiếu cho phép thay đổi dữ liệu.                      |
| Dangling Reference | Tham chiếu đến dữ liệu không còn hợp lệ.                   |
| Slice              | Tham chiếu đến một phần liên tiếp của Collection.          |
| Lifetime           | Vòng đời của tham chiếu, sẽ học sâu hơn ở Chương 10.       |

### **Ba quy tắc quan trọng nhất cần nhớ**

**1. Ownership**

Mỗi giá trị chỉ có một Owner tại một thời điểm.

**2. Borrowing**

- Có thể có nhiều tham chiếu bất biến (`&T`).
- Hoặc chỉ có một tham chiếu có thể thay đổi (`&mut T`).
- Không được đồng thời có tham chiếu bất biến và tham chiếu có thể thay đổi đang còn được sử dụng.

**3. Lifetime**

Tham chiếu không được tồn tại lâu hơn dữ liệu mà nó tham chiếu đến.

**Nguồn đối chiếu:** [The Rust Programming Language – Chapter 4](https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html?utm_source=chatgpt.com).

*Chương 4 đã được chia thành ba phần: Ownership, References and Borrowing, và Slices. Các ví dụ code được giữ nguyên theo tài liệu gốc; phần giải thích được dịch sang tiếng Việt.*
---

# **Chương 5 – Sử dụng Struct để tổ chức dữ liệu có liên quan (Using Structs to Structure Related Data)**

Nguồn: [The Rust Programming Language – Chapter 5](https://doc.rust-lang.org/stable/book/ch05-00-structs.html?utm_source=chatgpt.com)

## **Giới thiệu**

Một `struct` (viết tắt của *structure – cấu trúc*) là một kiểu dữ liệu tùy chỉnh, cho phép bạn đóng gói nhiều giá trị có liên quan với nhau thành một nhóm có ý nghĩa và đặt tên cho nhóm đó.

Nếu bạn đã quen thuộc với một ngôn ngữ lập trình hướng đối tượng, có thể hình dung `struct` tương tự như các thuộc tính dữ liệu (data attributes) của một đối tượng.

Trong chương này, chúng ta sẽ so sánh và phân biệt `tuple` với `struct`, dựa trên những kiến thức đã học, đồng thời tìm hiểu khi nào `struct` là cách tốt hơn để nhóm dữ liệu.

Chúng ta sẽ tìm hiểu cách:

- Định nghĩa một `struct`.
- Khởi tạo một thể hiện (instance) của `struct`.
- Định nghĩa các hàm liên kết (*associated functions*), đặc biệt là phương thức (*methods*), để xác định hành vi gắn với một kiểu `struct`.

`struct` và `enum` (sẽ được trình bày trong Chương 6) là những thành phần nền tảng để tạo ra các kiểu dữ liệu mới phù hợp với lĩnh vực nghiệp vụ của chương trình. Nhờ đó, chúng ta có thể tận dụng tối đa khả năng kiểm tra kiểu dữ liệu tại thời điểm biên dịch (*compile-time type checking*) của Rust.

## **5.1. Định nghĩa và khởi tạo Struct (Defining and Instantiating Structs)**

`struct` tương tự như `tuple` (kiểu bộ dữ liệu) mà chúng ta đã tìm hiểu ở chương trước, vì cả hai đều lưu trữ nhiều giá trị có liên quan với nhau.

Giống như `tuple`, các thành phần bên trong `struct` có thể thuộc những kiểu dữ liệu khác nhau.

Tuy nhiên, điểm khác biệt là `struct` cho phép đặt tên cho từng thành phần dữ liệu. Nhờ đó, chúng ta có thể hiểu rõ ý nghĩa của từng giá trị.

Việc đặt tên này giúp `struct` linh hoạt hơn `tuple`: bạn không cần phải ghi nhớ thứ tự của các phần tử để xác định hoặc truy cập giá trị của một instance.

### **Định nghĩa Struct**

Để định nghĩa một `struct`, chúng ta sử dụng từ khóa `struct`, theo sau là tên của struct.

Tên của struct nên thể hiện ý nghĩa của nhóm dữ liệu được kết hợp bên trong nó.

Tiếp theo, bên trong cặp dấu ngoặc nhọn `{}`, chúng ta định nghĩa tên và kiểu dữ liệu của từng thành phần. Những thành phần này được gọi là **field (trường dữ liệu)**.

Ví dụ 5-1: Định nghĩa một struct lưu trữ thông tin tài khoản người dùng.

```
struct User {
    active: bool,
    username: String,
    email: String,
    sign_in_count: u64,
}
```

Để sử dụng một struct sau khi định nghĩa, chúng ta cần tạo một **instance (thể hiện)** của struct đó bằng cách cung cấp các giá trị cụ thể cho từng field.

Cách tạo instance:

- Ghi tên của struct.
- Sử dụng cặp dấu ngoặc nhọn `{}`.
- Bên trong, khai báo các cặp `key: value`.
- `key` là tên field.
- `value` là dữ liệu muốn lưu trữ trong field đó.

Không bắt buộc phải khai báo các field theo đúng thứ tự đã định nghĩa trong struct.

Nói cách khác, định nghĩa struct giống như một khuôn mẫu tổng quát cho kiểu dữ liệu, còn instance sẽ điền những dữ liệu cụ thể vào khuôn mẫu đó để tạo ra một giá trị thuộc kiểu này.

Ví dụ 5-2: Tạo một instance của struct `User`.

```
fn main() {
    let user1 = User {
        active: true,
        username: String::from("someusername123"),
        email: String::from("someone@example.com"),
        sign_in_count: 1,
    };
}
```

### **Truy cập và thay đổi giá trị của Struct**

Để truy cập một giá trị cụ thể bên trong struct, chúng ta sử dụng **dot notation (cú pháp dấu chấm)**.

Ví dụ, để truy cập địa chỉ email của người dùng:

```
user1.email
```

Nếu instance được khai báo là mutable (có thể thay đổi), chúng ta có thể thay đổi giá trị của một field bằng cách sử dụng dấu chấm và phép gán.

Ví dụ 5-3:

```
fn main() {
    let mut user1 = User {
        active: true,
        username: String::from("someusername123"),
        email: String::from("someone@example.com"),
        sign_in_count: 1,
    };

    user1.email = String::from("anotheremail@example.com");
}
```

**Lưu ý:** Toàn bộ instance phải được khai báo là mutable. Rust không cho phép chỉ đánh dấu một vài field riêng lẻ là mutable.

Tương tự như các biểu thức khác, chúng ta có thể tạo một instance mới của struct làm biểu thức cuối cùng trong thân hàm để trả về instance đó một cách ngầm định (implicit return).

Ví dụ 5-4: Hàm `build_user` nhận email và username, sau đó trả về một instance của `User`.

```
fn build_user(email: String, username: String) -> User {
    User {
        active: true,
        username: username,
        email: email,
        sign_in_count: 1,
    }
}
```

Trong ví dụ này:

- `active` được gán giá trị `true`.
- `sign_in_count` được gán giá trị `1`.
- `email` và `username` được lấy từ tham số truyền vào hàm.

Việc đặt tên tham số hàm giống với tên field trong struct là hợp lý. Tuy nhiên, phải lặp lại tên `email` và `username` hai lần có thể hơi rườm rà.

Nếu struct có nhiều field hơn, việc lặp lại này sẽ càng gây khó chịu.

May mắn là Rust cung cấp một cú pháp viết tắt tiện lợi.

### **Sử dụng cú pháp viết tắt khởi tạo Field (Field Init Shorthand)**

Vì tên tham số và tên field của struct trong ví dụ 5-4 hoàn toàn giống nhau, chúng ta có thể sử dụng cú pháp **field init shorthand** để viết lại hàm `build_user`.

Hàm vẫn hoạt động chính xác như trước nhưng không cần lặp lại tên `username` và `email`.

Ví dụ 5-5:

```
fn build_user(email: String, username: String) -> User {
    User {
        active: true,
        username,
        email,
        sign_in_count: 1,
    }
}
```

Ở đây, chúng ta tạo một instance mới của struct `User`, trong đó có field tên là `email`.

Chúng ta muốn gán giá trị của tham số `email` cho field `email`.

Vì tên field và tên tham số giống nhau, chúng ta chỉ cần viết:

```
email
```

Thay vì phải viết:

```
email: email
```

Cú pháp viết tắt này giúp code ngắn gọn và dễ đọc hơn.

### **Tạo Instance từ Instance khác bằng Struct Update Syntax**

Trong nhiều trường hợp, chúng ta muốn tạo một instance mới của struct cùng kiểu với một instance đã tồn tại.

Instance mới sẽ sử dụng phần lớn giá trị từ instance cũ nhưng chỉ thay đổi một vài field.

Rust cung cấp **struct update syntax** để thực hiện việc này.

Đầu tiên, ví dụ 5-6 minh họa cách tạo instance `user2` theo cách thông thường, không sử dụng struct update syntax.

Chúng ta thay đổi giá trị `email` nhưng giữ nguyên các giá trị còn lại từ `user1`.

```
let user2 = User {
    active: user1.active,
    username: user1.username,
    email: String::from("another@example.com"),
    sign_in_count: user1.sign_in_count,
};
```

Sử dụng struct update syntax, chúng ta có thể đạt được kết quả tương tự với ít code hơn.

Ví dụ 5-7:

```
let user2 = User {
    email: String::from("another@example.com"),
    ..user1
};
```

Cú pháp `..` có nghĩa là các field còn lại chưa được khai báo giá trị sẽ sử dụng giá trị tương ứng từ instance được chỉ định.

Đoạn code trên tạo ra `user2` với:

- `email` có giá trị mới.
- `username` giữ giá trị từ `user1`.
- `active` giữ giá trị từ `user1`.
- `sign_in_count` giữ giá trị từ `user1`.

`..user1` phải được đặt ở cuối để chỉ định rằng tất cả field còn lại sẽ lấy giá trị từ các field tương ứng trong `user1`.

Tuy nhiên, chúng ta có thể tùy ý khai báo các field muốn thay đổi theo bất kỳ thứ tự nào, không phụ thuộc vào thứ tự khai báo field trong struct.

**Lưu ý quan trọng về Ownership:**

Cú pháp struct update sử dụng `=` giống như phép gán. Điều này là do dữ liệu có thể bị move (chuyển quyền sở hữu), tương tự như nội dung đã học trong phần *Variables and Data Interacting with Move* ở Chương 4.

Trong ví dụ trên, sau khi tạo `user2`, chúng ta không thể tiếp tục sử dụng `user1` như một instance hoàn chỉnh, bởi vì giá trị `String` trong field `username` của `user1` đã được chuyển sang `user2`.

Nếu chúng ta cung cấp giá trị `String` mới cho cả `email` và `username` của `user2`, đồng thời chỉ sử dụng các giá trị `active` và `sign_in_count` từ `user1`, thì `user1` vẫn hợp lệ sau khi tạo `user2`.

Lý do là cả `active` và `sign_in_count` đều là các kiểu dữ liệu triển khai trait `Copy`.

Do đó, hành vi đã học trong phần *Stack-Only Data: Copy* ở Chương 4 sẽ được áp dụng.

Ngoài ra, trong ví dụ trên, chúng ta vẫn có thể sử dụng `user1.email` vì giá trị của field này chưa bị move khỏi `user1`.

### **Tạo các kiểu dữ liệu khác nhau bằng Tuple Struct**

Rust cũng hỗ trợ một loại struct có hình thức tương tự `tuple`, được gọi là **tuple struct**.

Tuple struct có thêm ý nghĩa thông qua tên của struct, nhưng các field bên trong không có tên riêng. Thay vào đó, chúng chỉ được xác định bằng kiểu dữ liệu.

Tuple struct hữu ích khi:

- Bạn muốn đặt tên cho toàn bộ tuple để tạo ra một kiểu dữ liệu riêng biệt với các tuple khác.
- Việc đặt tên riêng cho từng field như struct thông thường là quá dài dòng hoặc không cần thiết.

Để định nghĩa tuple struct, chúng ta bắt đầu bằng từ khóa `struct`, tiếp theo là tên struct và các kiểu dữ liệu nằm trong tuple.

Ví dụ:

```
struct Color(i32, i32, i32);
struct Point(i32, i32, i32);

fn main() {
    let black = Color(0, 0, 0);
    let origin = Point(0, 0, 0);
}
```

Lưu ý rằng `black` và `origin` là hai kiểu dữ liệu khác nhau vì chúng là instance của hai tuple struct khác nhau.

Mỗi struct mà bạn định nghĩa đều là một kiểu dữ liệu riêng biệt, ngay cả khi các field bên trong struct có cùng kiểu dữ liệu.

Ví dụ, một hàm nhận tham số kiểu `Color` không thể nhận `Point` làm đối số, mặc dù cả hai đều được tạo thành từ ba giá trị `i32`.

Ngoài ra, tuple struct có một số đặc điểm tương tự tuple:

- Có thể destructure (phân rã) thành các thành phần riêng biệt.
- Có thể sử dụng dấu `.` kết hợp với chỉ số để truy cập từng giá trị.

Tuy nhiên, khác với tuple thông thường, khi destructure tuple struct, chúng ta phải ghi rõ tên kiểu struct.

Ví dụ:

```
let Point(x, y, z) = origin;
```

Câu lệnh này phân rã các giá trị của điểm `origin` thành ba biến `x`, `y` và `z`.

### **Định nghĩa Unit-like Struct**

Rust cũng cho phép định nghĩa struct không có bất kỳ field nào.

Loại struct này được gọi là **unit-like struct**, vì chúng hoạt động tương tự kiểu unit `()`, mà chúng ta đã đề cập trong phần *The Tuple Type*.

Unit-like struct có thể hữu ích khi bạn cần triển khai một trait cho một kiểu dữ liệu nào đó nhưng không có dữ liệu cần lưu trữ bên trong kiểu đó.

Chúng ta sẽ tìm hiểu về trait trong Chương 10.

Ví dụ, khai báo và khởi tạo một unit struct có tên `AlwaysEqual`:

```
struct AlwaysEqual;

fn main() {
    let subject = AlwaysEqual;
}
```

Để định nghĩa `AlwaysEqual`, chúng ta sử dụng từ khóa `struct`, tên struct và dấu chấm phẩy.

Không cần dấu ngoặc nhọn `{}` hoặc dấu ngoặc đơn `()`.

Sau đó, chúng ta có thể tạo một instance của `AlwaysEqual` và gán cho biến `subject` bằng cách sử dụng tên đã định nghĩa, không cần thêm dấu ngoặc nào.

Hãy tưởng tượng rằng trong tương lai, chúng ta sẽ triển khai hành vi cho kiểu dữ liệu này sao cho mọi instance của `AlwaysEqual` luôn được xem là bằng nhau với mọi instance khác.

Điều này có thể hữu ích khi chúng ta cần một kết quả xác định để phục vụ mục đích kiểm thử.

Chúng ta không cần lưu trữ bất kỳ dữ liệu nào để triển khai hành vi đó.

Trong Chương 10, bạn sẽ tìm hiểu cách định nghĩa trait và triển khai chúng cho bất kỳ kiểu dữ liệu nào, bao gồm cả unit-like struct.

### **Quyền sở hữu dữ liệu trong Struct (Ownership of Struct Data)**

Trong định nghĩa struct `User` ở ví dụ 5-1, chúng ta sử dụng kiểu `String` có quyền sở hữu dữ liệu thay vì kiểu string slice `&str`.

Đây là một lựa chọn có chủ đích, bởi vì chúng ta muốn mỗi instance của struct sở hữu toàn bộ dữ liệu của nó và dữ liệu đó phải hợp lệ trong suốt thời gian struct còn hợp lệ.

Tuy nhiên, cũng có thể lưu trữ các tham chiếu đến dữ liệu do một thành phần khác sở hữu bên trong struct.

Để làm được điều này, chúng ta cần sử dụng **lifetime (vòng đời)**, một tính năng của Rust sẽ được thảo luận trong Chương 10.

Lifetime đảm bảo rằng dữ liệu được tham chiếu bởi struct luôn hợp lệ trong suốt thời gian struct còn tồn tại.

Giả sử bạn cố gắng lưu trữ một tham chiếu bên trong struct mà không khai báo lifetime như sau:

```
struct User {
    active: bool,
    username: &str,
    email: &str,
    sign_in_count: u64,
}

fn main() {
    let user1 = User {
        active: true,
        username: "someusername123",
        email: "someone@example.com",
        sign_in_count: 1,
    };
}
```

Đoạn code này sẽ không biên dịch được.

Compiler sẽ thông báo rằng struct cần có các lifetime specifier (ký hiệu khai báo vòng đời).

Lỗi chính:

```
error[E0106]: missing lifetime specifier
```

Compiler cũng gợi ý cách khắc phục bằng việc khai báo lifetime `'a`:

```
struct User<'a> {
    active: bool,
    username: &'a str,
    email: &'a str,
    sign_in_count: u64,
}
```

Trong Chương 10, chúng ta sẽ tìm hiểu chi tiết cách sửa những lỗi này để có thể lưu trữ tham chiếu bên trong struct.

Còn hiện tại, chúng ta sẽ khắc phục những lỗi tương tự bằng cách sử dụng các kiểu dữ liệu có quyền sở hữu như `String` thay vì các kiểu tham chiếu như `&str`.

[image](https://www.google.com/s2/favicons?domain=https://raw.githubusercontent.com\&sz=32)

GitHub+1

## **5.2. Chương trình ví dụ sử dụng Struct (An Example Program Using Structs)**

Để hiểu khi nào chúng ta nên sử dụng struct, hãy cùng viết một chương trình tính diện tích hình chữ nhật.

Chúng ta sẽ bắt đầu bằng cách sử dụng các biến riêng lẻ, sau đó từng bước cải tiến (refactor) chương trình cho đến khi sử dụng struct.

### **Bắt đầu với chương trình tính diện tích hình chữ nhật**

Hãy tạo một dự án binary mới bằng Cargo, có tên `rectangles`.

Chương trình sẽ nhận chiều rộng và chiều cao của hình chữ nhật (được tính bằng pixel), sau đó tính diện tích của hình chữ nhật đó.

Ví dụ 5-8: Tính diện tích hình chữ nhật bằng hai biến riêng biệt.

```
fn main() {
    let width1 = 30;
    let height1 = 50;

    println!(
        "The area of the rectangle is {} square pixels.",
        area(width1, height1)
    );
}

fn area(width: u32, height: u32) -> u32 {
    width * height
}
```

Bây giờ, chạy chương trình bằng lệnh `cargo run`:

```
$ cargo run
   Compiling rectangles v0.1.0
    Finished `dev` profile
     Running `target/debug/rectangles`
The area of the rectangle is 1500 square pixels.
```

Chương trình hoạt động chính xác khi tính diện tích hình chữ nhật bằng cách truyền từng kích thước vào hàm `area`.

Tuy nhiên, chúng ta có thể cải thiện code để nó rõ ràng và dễ đọc hơn.

Vấn đề của đoạn code này thể hiện rõ nhất trong phần khai báo hàm `area`:

```
fn area(width: u32, height: u32) -> u32 {
    width * height
}
```

Hàm `area` được thiết kế để tính diện tích của một hình chữ nhật.

Tuy nhiên, hàm chúng ta viết có hai tham số và không có bất kỳ dấu hiệu nào trong chương trình cho thấy hai tham số này có liên quan với nhau.

Việc nhóm `width` và `height` lại với nhau sẽ giúp code dễ đọc và dễ quản lý hơn.

Chúng ta đã tìm hiểu một cách để thực hiện điều này trong phần *The Tuple Type* ở Chương 3: sử dụng tuple.

### **Refactor bằng Tuple (Refactoring with Tuples)**

Ví dụ 5-9 trình bày một phiên bản khác của chương trình sử dụng tuple.

```
fn main() {
    let rect1 = (30, 50);

    println!(
        "The area of the rectangle is {} square pixels.",
        area(rect1)
    );
}

fn area(dimensions: (u32, u32)) -> u32 {
    dimensions.0 * dimensions.1
}
```

Ở một khía cạnh, chương trình này tốt hơn phiên bản trước.

Tuple cho phép chúng ta bổ sung một chút cấu trúc cho dữ liệu và hiện tại chỉ cần truyền một đối số vào hàm.

Tuy nhiên, ở một khía cạnh khác, phiên bản này lại kém rõ ràng hơn.

Tuple không đặt tên cho các phần tử bên trong. Vì vậy, chúng ta phải truy cập chúng bằng chỉ số (index), khiến phép tính trở nên khó hiểu hơn.

Việc nhầm lẫn giữa chiều rộng và chiều cao không ảnh hưởng đến phép tính diện tích.

Tuy nhiên, nếu chúng ta muốn vẽ hình chữ nhật lên màn hình thì điều này lại rất quan trọng!

Chúng ta phải ghi nhớ rằng:

- `width` tương ứng với chỉ số `0` của tuple.
- `height` tương ứng với chỉ số `1` của tuple.

Điều này sẽ càng khó hiểu hơn đối với người khác khi họ đọc và sử dụng code của chúng ta.

Bởi vì chúng ta chưa thể hiện ý nghĩa của dữ liệu ngay trong code, nên việc vô tình tạo ra lỗi cũng trở nên dễ dàng hơn.

### **Refactor bằng Struct: Bổ sung ý nghĩa cho dữ liệu (Refactoring with Structs: Adding More Meaning)**

Chúng ta sử dụng struct để bổ sung ý nghĩa cho dữ liệu bằng cách đặt tên cho từng thành phần.

Chúng ta có thể chuyển đổi tuple đang sử dụng thành một struct, trong đó có tên cho toàn bộ nhóm dữ liệu cũng như tên riêng cho từng thành phần.

Ví dụ 5-10: Định nghĩa struct `Rectangle`.

```
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    println!(
        "The area of the rectangle is {} square pixels.",
        area(&rect1)
    );
}

fn area(rectangle: &Rectangle) -> u32 {
    rectangle.width * rectangle.height
}
```

Ở đây, chúng ta định nghĩa một struct có tên `Rectangle`.

Bên trong cặp dấu ngoặc nhọn, chúng ta định nghĩa hai field:

- `width`: có kiểu `u32`.
- `height`: có kiểu `u32`.

Sau đó, trong hàm `main`, chúng ta tạo một instance cụ thể của `Rectangle` với:

- Chiều rộng bằng `30`.
- Chiều cao bằng `50`.

Bây giờ, hàm `area` chỉ cần một tham số có tên `rectangle`.

Kiểu của tham số này là một tham chiếu bất biến (immutable reference) đến một instance của struct `Rectangle`.

Như đã đề cập trong Chương 4, chúng ta muốn mượn (borrow) struct thay vì lấy quyền sở hữu (ownership) của nó.

Bằng cách này, hàm `main` vẫn giữ quyền sở hữu `rect1` và có thể tiếp tục sử dụng nó.

Đó là lý do chúng ta sử dụng dấu `&` trong phần khai báo hàm và tại vị trí gọi hàm.

Hàm `area` truy cập các field `width` và `height` của instance `Rectangle`.

Lưu ý rằng việc truy cập field của một instance struct được mượn không làm move giá trị của field đó.

Đây cũng là lý do tại sao chúng ta thường thấy các tham chiếu được sử dụng khi truyền struct vào hàm.

Bây giờ, phần khai báo hàm `area` đã thể hiện chính xác mục đích của chúng ta:

Tính diện tích của một `Rectangle` bằng cách sử dụng hai field `width` và `height`.

Điều này cho thấy chiều rộng và chiều cao có mối liên hệ với nhau, đồng thời cung cấp tên mô tả rõ ràng cho các giá trị thay vì sử dụng chỉ số `0` và `1` của tuple.

Đây là một cải tiến đáng kể về khả năng đọc hiểu code.

### **Bổ sung chức năng bằng Derived Traits (Adding Functionality with Derived Traits)**

Trong quá trình debug chương trình, sẽ rất hữu ích nếu chúng ta có thể in một instance của `Rectangle` và xem giá trị của tất cả các field bên trong nó.

Ví dụ 5-11 thử sử dụng macro `println!` như những chương trước.

Tuy nhiên, cách này sẽ không hoạt động.

```
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    println!("rect1 is {}", rect1);
}
```

Khi biên dịch đoạn code này, chúng ta sẽ nhận được một lỗi có nội dung chính:

```
error[E0277]: `Rectangle` doesn't implement `std::fmt::Display`
```

Macro `println!` hỗ trợ nhiều kiểu định dạng đầu ra khác nhau.

Theo mặc định, khi sử dụng dấu ngoặc nhọn `{}`, `println!` sẽ sử dụng kiểu định dạng `Display`.

`Display` được thiết kế để tạo ra đầu ra dành cho người dùng cuối trực tiếp đọc.

Các kiểu dữ liệu nguyên thủy mà chúng ta đã tìm hiểu đều triển khai `Display` theo mặc định.

Lý do là chỉ có một cách thông thường để hiển thị giá trị `1` hoặc một giá trị nguyên thủy khác cho người dùng.

Tuy nhiên, với struct, cách định dạng đầu ra không rõ ràng như vậy.

Có nhiều lựa chọn khác nhau:

- Có nên hiển thị dấu phẩy hay không?
- Có nên hiển thị dấu ngoặc nhọn hay không?
- Có nên hiển thị tất cả field hay không?

Do sự không rõ ràng này, Rust không tự suy đoán cách chúng ta muốn hiển thị struct.

Vì vậy, struct không được cung cấp sẵn implementation của `Display` để sử dụng với `println!` và placeholder `{}`.

Nếu tiếp tục đọc thông báo lỗi, chúng ta sẽ thấy compiler đưa ra một gợi ý hữu ích: sử dụng định dạng `Debug`.

Hãy thử thay đổi lời gọi macro thành:

```
println!("rect1 is {rect1:?}");
```

Việc đặt ký hiệu `:?` bên trong dấu ngoặc nhọn cho biết chúng ta muốn sử dụng kiểu định dạng đầu ra có tên `Debug`.

Trait `Debug` cho phép chúng ta in struct theo cách hữu ích đối với lập trình viên, giúp quan sát giá trị của nó trong quá trình debug code.

Tuy nhiên, khi biên dịch lại với thay đổi này, chúng ta vẫn nhận được lỗi.

Lý do là Rust có hỗ trợ chức năng in thông tin debug, nhưng chúng ta phải chủ động bật chức năng đó cho struct của mình.

Để thực hiện, hãy thêm attribute bên ngoài `#[derive(Debug)]` ngay trước định nghĩa struct.

Ví dụ 5-12:

```
#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    println!("rect1 is {rect1:?}");
}
```

Bây giờ, khi chạy chương trình, chúng ta sẽ không còn gặp lỗi và nhận được kết quả:

```
rect1 is Rectangle { width: 30, height: 50 }
```

Rất tốt!

Mặc dù kết quả chưa thực sự đẹp mắt, nhưng nó hiển thị giá trị của tất cả field trong instance. Điều này chắc chắn sẽ hữu ích trong quá trình debug.

Khi làm việc với các struct lớn hơn, chúng ta thường muốn kết quả dễ đọc hơn.

Trong trường hợp đó, có thể sử dụng `{:#?}` thay cho `{:?}` trong chuỗi của `println!`.

Ví dụ:

```
println!("rect1 is {rect1:#?}");
```

Kết quả sẽ được trình bày theo định dạng dễ đọc hơn:

```
rect1 is Rectangle {
    width: 30,
    height: 50,
}
```

Một cách khác để in giá trị bằng định dạng `Debug` là sử dụng macro `dbg!`.

Macro này có một số điểm khác biệt so với `println!`:

- `dbg!` nhận quyền sở hữu (ownership) của một biểu thức, trong khi `println!` nhận một tham chiếu.
- `dbg!` in ra tên file và số dòng nơi lời gọi macro xuất hiện.
- `dbg!` in giá trị kết quả của biểu thức.
- Sau khi in, `dbg!` trả lại quyền sở hữu giá trị đó.

**Lưu ý:** Macro `dbg!` in kết quả ra luồng đầu ra lỗi tiêu chuẩn (`stderr`), trong khi `println!` in ra luồng đầu ra tiêu chuẩn (`stdout`).

Chúng ta sẽ tìm hiểu thêm về `stderr` và `stdout` trong phần *Redirecting Errors to Standard Error* ở Chương 12.

Ví dụ, giả sử chúng ta muốn kiểm tra giá trị được gán cho field `width`, đồng thời kiểm tra giá trị của toàn bộ struct `rect1`.

```
#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let scale = 2;

    let rect1 = Rectangle {
        width: dbg!(30 * scale),
        height: 50,
    };

    dbg!(&rect1);
}
```

Chúng ta có thể đặt `dbg!` bao quanh biểu thức `30 * scale`.

Vì `dbg!` trả lại quyền sở hữu giá trị của biểu thức, nên field `width` sẽ nhận cùng giá trị như khi không sử dụng lời gọi `dbg!`.

Chúng ta không muốn `dbg!` lấy quyền sở hữu của `rect1`, vì vậy trong lần gọi tiếp theo, chúng ta truyền tham chiếu `&rect1`.

Kết quả đầu ra:

```
[src/main.rs:10:16] 30 * scale = 60
[src/main.rs:14:5] &rect1 = Rectangle {
    width: 60,
    height: 50,
}
```

Có thể thấy:

- Phần đầu tiên của kết quả xuất phát từ dòng 10 trong `src/main.rs`, nơi chúng ta debug biểu thức `30 * scale`. Giá trị kết quả là `60`.
- Định dạng `Debug` được triển khai cho kiểu số nguyên chỉ đơn giản là in ra giá trị của nó.
- Lời gọi `dbg!` ở dòng 14 in giá trị của `&rect1`, tức là struct `Rectangle`.
- Kết quả sử dụng định dạng `Debug` dễ đọc (`pretty Debug`) của kiểu `Rectangle`.

Macro `dbg!` thực sự rất hữu ích khi bạn muốn tìm hiểu chính xác chương trình đang thực hiện những gì!

Ngoài trait `Debug`, Rust còn cung cấp nhiều trait khác có thể sử dụng cùng attribute `derive` để bổ sung các hành vi hữu ích cho những kiểu dữ liệu tùy chỉnh.

Danh sách các trait này và hành vi tương ứng được trình bày trong Phụ lục C.

Chúng ta sẽ tìm hiểu cách tự triển khai các trait với hành vi tùy chỉnh, cũng như cách tạo trait của riêng mình trong Chương 10.

Ngoài `derive`, Rust còn có nhiều loại attribute khác. Bạn có thể tham khảo phần *Attributes* trong Rust Reference để biết thêm thông tin.

Cuối cùng, hàm `area` của chúng ta hiện tại rất cụ thể: nó chỉ tính diện tích hình chữ nhật.

Sẽ hợp lý hơn nếu gắn hành vi này trực tiếp với struct `Rectangle`, bởi vì hàm này không thể sử dụng cho bất kỳ kiểu dữ liệu nào khác.

Hãy tiếp tục refactor code bằng cách chuyển hàm `area` thành một phương thức (`method`) được định nghĩa trên kiểu `Rectangle`.

[image](https://www.google.com/s2/favicons?domain=https://raw.githubusercontent.com\&sz=32)

GitHub+1

## **5.3. Cú pháp Method (Method Syntax)**

Phương thức (method) tương tự như hàm (function):

- Được khai báo bằng từ khóa `fn` và một tên.
- Có thể nhận các tham số.
- Có thể trả về một giá trị.
- Chứa code được thực thi khi phương thức được gọi từ một vị trí khác.

Tuy nhiên, phương thức có điểm khác biệt so với hàm thông thường.

Phương thức được định nghĩa bên trong ngữ cảnh của một struct (hoặc enum, hoặc trait object; những nội dung này sẽ được đề cập trong Chương 6 và Chương 18).

Tham số đầu tiên của phương thức luôn là `self`, đại diện cho instance của struct mà phương thức đang được gọi trên đó.

### **Cú pháp Method (Method Syntax)**

Hãy thay đổi hàm `area`, vốn nhận một instance `Rectangle` làm tham số, thành một phương thức `area` được định nghĩa trực tiếp trên struct `Rectangle`.

Ví dụ 5-13:

```
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    println!(
        "The area of the rectangle is {} square pixels.",
        rect1.area()
    );
}
```

Để định nghĩa một hàm trong ngữ cảnh của `Rectangle`, chúng ta bắt đầu bằng một khối `impl` (implementation) dành cho `Rectangle`.

Tất cả nội dung nằm bên trong khối `impl` này đều được liên kết với kiểu `Rectangle`.

Sau đó:

1. Chuyển hàm `area` vào bên trong dấu ngoặc nhọn của khối `impl`.
2. Thay đổi tham số đầu tiên (và trong ví dụ này cũng là tham số duy nhất) thành `self`.
3. Thay đổi cách truy cập dữ liệu bên trong thân hàm để sử dụng `self`.

Trong hàm `main`, trước đây chúng ta gọi hàm `area` và truyền `rect1` làm đối số.

Bây giờ, thay vào đó, chúng ta có thể sử dụng **method syntax** để gọi phương thức `area` trên instance `Rectangle`.

Cú pháp gọi phương thức được đặt sau instance:

- Thêm dấu chấm `.`
- Tiếp theo là tên phương thức.
- Dấu ngoặc đơn `()`.
- Các đối số nếu phương thức có tham số bổ sung.

Trong phần khai báo phương thức `area`, chúng ta sử dụng `&self` thay vì `rectangle: &Rectangle`.

Thực tế, `&self` là cách viết rút gọn của:

```
self: &Self
```

Bên trong một khối `impl`, kiểu `Self` là bí danh (alias) của kiểu dữ liệu mà khối `impl` đang triển khai.

Các phương thức phải có một tham số tên `self` với kiểu `Self` làm tham số đầu tiên. Vì vậy, Rust cho phép chúng ta viết tắt bằng cách chỉ cần sử dụng tên `self` tại vị trí tham số đầu tiên.

Lưu ý rằng chúng ta vẫn cần sử dụng dấu `&` trước `self` để biểu thị rằng phương thức đang mượn instance kiểu `Self`, tương tự như cách chúng ta đã sử dụng `rectangle: &Rectangle` trước đó.

Phương thức có thể:

- Lấy quyền sở hữu của `self`.
- Mượn `self` dưới dạng bất biến.
- Mượn `self` dưới dạng khả biến.

Điều này tương tự như cách các tham số khác hoạt động.

Trong ví dụ này, chúng ta chọn `&self` vì cùng lý do đã sử dụng `&Rectangle` trong phiên bản hàm trước đó.

Chúng ta không muốn lấy quyền sở hữu của instance mà chỉ muốn đọc dữ liệu bên trong struct, không thay đổi chúng.

Nếu muốn thay đổi instance mà phương thức được gọi trên đó, chúng ta sẽ sử dụng `&mut self` làm tham số đầu tiên.

Việc tạo một phương thức lấy quyền sở hữu instance bằng cách chỉ sử dụng `self` làm tham số đầu tiên là khá hiếm.

Kỹ thuật này thường được sử dụng khi phương thức chuyển đổi `self` thành một thứ khác và chúng ta muốn ngăn người gọi tiếp tục sử dụng instance ban đầu sau khi quá trình chuyển đổi hoàn tất.

Lý do chính để sử dụng phương thức thay vì hàm, ngoài việc cung cấp cú pháp gọi phương thức và không cần lặp lại kiểu dữ liệu của `self` trong phần khai báo mỗi phương thức, chính là khả năng tổ chức code.

Chúng ta có thể đặt tất cả những hành động có thể thực hiện với một instance của một kiểu dữ liệu vào cùng một khối `impl`.

Điều này tốt hơn việc buộc những người sử dụng code của chúng ta phải tìm kiếm các chức năng của `Rectangle` ở nhiều vị trí khác nhau trong thư viện.

### **Phương thức có cùng tên với Field**

Rust cho phép chúng ta đặt tên phương thức giống với tên một field của struct.

Ví dụ, chúng ta có thể định nghĩa một phương thức tên `width` trên struct `Rectangle`:

```
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn width(&self) -> bool {
        self.width > 0
    }
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    if rect1.width() {
        println!("The rectangle has a nonzero width");
    }
}
```

Trong ví dụ này, chúng ta lựa chọn để phương thức `width` trả về:

- `true` nếu giá trị trong field `width` của instance lớn hơn `0`.
- `false` nếu giá trị đó bằng `0`.

Chúng ta có thể sử dụng field bên trong một phương thức cùng tên cho bất kỳ mục đích nào.

Trong hàm `main`, khi chúng ta viết `rect1.width` kèm theo dấu ngoặc đơn `()`, Rust hiểu rằng chúng ta đang gọi phương thức `width`.

Khi không sử dụng dấu ngoặc đơn, Rust hiểu rằng chúng ta đang truy cập field `width`.

Thông thường, nhưng không phải lúc nào cũng vậy, khi đặt tên phương thức giống với tên field, chúng ta muốn phương thức chỉ trả về giá trị của field và không thực hiện thêm bất kỳ thao tác nào khác.

Những phương thức như vậy được gọi là **getter**.

Rust không tự động triển khai getter cho các field của struct như một số ngôn ngữ lập trình khác.

Getter rất hữu ích vì chúng ta có thể:

- Đặt field ở chế độ private.
- Đặt phương thức getter ở chế độ public.
- Cho phép truy cập chỉ đọc (read-only) vào field đó thông qua public API của kiểu dữ liệu.

Chúng ta sẽ tìm hiểu về public và private, cũng như cách xác định một field hoặc phương thức là public hay private trong Chương 7.

### **Tại sao Rust không có toán tử&#x20;**`->`**? (Where's the&#x20;**`->`**&#x20;Operator?)**

Trong C và C++, có hai toán tử khác nhau được sử dụng khi gọi phương thức:

- Sử dụng `.` nếu gọi phương thức trực tiếp trên đối tượng.
- Sử dụng `->` nếu gọi phương thức thông qua con trỏ đến đối tượng và cần giải tham chiếu (dereference) con trỏ trước.

Nói cách khác, nếu `object` là một con trỏ thì:

```
object->something()
```

có ý nghĩa tương tự:

```
(*object).something()
```

Rust không có toán tử tương đương với `->`.

Thay vào đó, Rust có một tính năng được gọi là **automatic referencing and dereferencing (tự động tham chiếu và giải tham chiếu)**.

Gọi phương thức là một trong số ít trường hợp trong Rust có hành vi này.

Cách hoạt động như sau:

Khi bạn gọi một phương thức bằng cú pháp:

```
object.something()
```

Rust sẽ tự động thêm `&`, `&mut` hoặc `*` để làm cho `object` phù hợp với phần khai báo của phương thức.

Nói cách khác, hai cách viết sau là tương đương:

```
p1.distance(&p2);

(&p1).distance(&p2);
```

Cách viết đầu tiên rõ ràng và gọn gàng hơn nhiều.

Cơ chế tự động tham chiếu này hoạt động vì phương thức có một receiver (đối tượng nhận lời gọi phương thức) rõ ràng, chính là kiểu dữ liệu của `self`.

Dựa vào receiver và tên phương thức, Rust có thể xác định chính xác phương thức đang:

- Đọc dữ liệu (`&self`).
- Thay đổi dữ liệu (`&mut self`).
- Tiêu thụ quyền sở hữu dữ liệu (`self`).

Việc Rust tự động xử lý borrowing đối với receiver của phương thức là một yếu tố quan trọng giúp cơ chế ownership trở nên thuận tiện khi sử dụng trong thực tế.

### **Phương thức có nhiều tham số (Methods with More Parameters)**

Hãy thực hành sử dụng phương thức bằng cách triển khai phương thức thứ hai trên struct `Rectangle`.

Lần này, chúng ta muốn một instance của `Rectangle` nhận thêm một instance `Rectangle` khác và trả về:

- `true` nếu hình chữ nhật thứ hai có thể nằm hoàn toàn bên trong hình chữ nhật thứ nhất (`self`).
- `false` nếu không thể.

Sau khi định nghĩa phương thức `can_hold`, chúng ta muốn có thể viết chương trình như sau:

```
fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    let rect2 = Rectangle {
        width: 10,
        height: 40,
    };

    let rect3 = Rectangle {
        width: 60,
        height: 45,
    };

    println!("Can rect1 hold rect2? {}", rect1.can_hold(&rect2));
    println!("Can rect1 hold rect3? {}", rect1.can_hold(&rect3));
}
```

Kết quả mong đợi:

```
Can rect1 hold rect2? true
Can rect1 hold rect3? false
```

Lý do:

- Cả chiều rộng và chiều cao của `rect2` đều nhỏ hơn `rect1`, nên `rect2` có thể nằm hoàn toàn bên trong `rect1`.
- Chiều rộng của `rect3` lớn hơn `rect1`, nên `rect3` không thể nằm hoàn toàn bên trong `rect1`.

Chúng ta đã biết cần định nghĩa một phương thức, vì vậy phương thức này sẽ nằm bên trong khối `impl Rectangle`.

Tên phương thức là `can_hold`.

Phương thức sẽ nhận một tham chiếu bất biến đến một `Rectangle` khác làm tham số.

Chúng ta có thể xác định kiểu dữ liệu của tham số bằng cách quan sát đoạn code gọi phương thức:

```
rect1.can_hold(&rect2)
```

Ở đây, `&rect2` là một tham chiếu bất biến đến `rect2`, một instance của `Rectangle`.

Điều này hợp lý vì:

- Chúng ta chỉ cần đọc dữ liệu của `rect2`, không cần thay đổi nó.
- Nếu muốn thay đổi `rect2`, chúng ta sẽ cần một mutable borrow.
- Chúng ta muốn hàm `main` tiếp tục giữ quyền sở hữu `rect2` để có thể sử dụng nó sau khi gọi phương thức `can_hold`.

Giá trị trả về của `can_hold` sẽ có kiểu Boolean.

Phần triển khai sẽ kiểm tra xem chiều rộng và chiều cao của `self` có lần lượt lớn hơn chiều rộng và chiều cao của `Rectangle` còn lại hay không.

Hãy thêm phương thức `can_hold` vào khối `impl` từ ví dụ 5-13.

Ví dụ 5-15:

```
impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width
            && self.height > other.height
    }
}
```

Khi chạy đoạn code này với hàm `main` ở ví dụ 5-14, chúng ta sẽ nhận được kết quả mong muốn.

Phương thức có thể nhận nhiều tham số. Các tham số bổ sung được khai báo sau tham số `self` và hoạt động tương tự như tham số trong các hàm thông thường.

### **Associated Functions (Các hàm liên kết)**

Tất cả các hàm được định nghĩa bên trong một khối `impl` đều được gọi là **associated functions (hàm liên kết)** vì chúng được liên kết với kiểu dữ liệu được đặt tên sau từ khóa `impl`.

Chúng ta có thể định nghĩa các hàm liên kết không có `self` làm tham số đầu tiên.

Những hàm này không phải là phương thức, bởi vì chúng không cần một instance của kiểu dữ liệu để hoạt động.

Chúng ta đã từng sử dụng một hàm như vậy:

```
String::from("hello")
```

Đây là hàm `from` được định nghĩa trên kiểu `String`.

Các associated function không phải phương thức thường được sử dụng làm constructor (hàm khởi tạo), trả về một instance mới của struct.

Những hàm này thường được đặt tên là `new`, nhưng `new` không phải tên đặc biệt và cũng không được tích hợp sẵn trong ngôn ngữ Rust.

Ví dụ, chúng ta có thể cung cấp một associated function tên `square`.

Hàm này nhận một tham số kích thước và sử dụng giá trị đó cho cả chiều rộng lẫn chiều cao, giúp việc tạo một hình vuông `Rectangle` trở nên dễ dàng hơn.

Thay vì phải khai báo cùng một giá trị hai lần.

Ví dụ:

```
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn square(size: u32) -> Self {
        Self {
            width: size,
            height: size,
        }
    }
}

fn main() {
    let sq = Rectangle::square(3);
}
```

Từ khóa `Self` trong kiểu trả về và trong thân hàm là bí danh của kiểu dữ liệu xuất hiện sau từ khóa `impl`.

Trong ví dụ này, `Self` chính là `Rectangle`.

Để gọi associated function này, chúng ta sử dụng cú pháp `::` với tên struct.

Ví dụ:

```
let sq = Rectangle::square(3);
```

Hàm này được đặt trong namespace của struct.

Cú pháp `::` được sử dụng cho cả associated function và các namespace được tạo bởi module.

Chúng ta sẽ tìm hiểu về module trong Chương 7.

### **Nhiều khối Impl (Multiple Impl Blocks)**

Mỗi struct được phép có nhiều khối `impl`.

Ví dụ, đoạn code trong ví dụ 5-15 có thể được viết lại thành đoạn code trong ví dụ 5-16, trong đó mỗi phương thức nằm trong một khối `impl` riêng.

```
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }
}

impl Rectangle {
    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width
            && self.height > other.height
    }
}
```

Trong trường hợp này, không có lý do cụ thể nào khiến chúng ta phải tách các phương thức thành nhiều khối `impl`.

Tuy nhiên, đây vẫn là cú pháp hợp lệ.

Chúng ta sẽ thấy một trường hợp mà việc sử dụng nhiều khối `impl` trở nên hữu ích trong Chương 10, khi tìm hiểu về kiểu dữ liệu generic và trait.

[image](https://www.google.com/s2/favicons?domain=https://raw.githubusercontent.com\&sz=32)

GitHub+1

## **5.4. Tổng kết chương (Summary)**

Struct cho phép chúng ta tạo ra các kiểu dữ liệu tùy chỉnh có ý nghĩa đối với lĩnh vực mà chương trình đang xử lý.

Bằng cách sử dụng struct, chúng ta có thể:

- Kết nối các thành phần dữ liệu có liên quan với nhau.
- Đặt tên cho từng thành phần để code rõ ràng và dễ hiểu hơn.
- Định nghĩa các hành vi gắn với kiểu dữ liệu thông qua các khối `impl`.
- Sử dụng phương thức để xác định những hành vi mà các instance của struct có thể thực hiện.

Tuy nhiên, struct không phải là cách duy nhất để tạo kiểu dữ liệu tùy chỉnh.

Tiếp theo, chúng ta sẽ tìm hiểu tính năng `enum` của Rust để bổ sung thêm một công cụ hữu ích vào bộ công cụ lập trình của mình.

## **Kiến thức quan trọng cần nắm sau Chương 5**

| Khái niệm             | Ý nghĩa                                             |
| --------------------- | --------------------------------------------------- |
| `struct`              | Tạo kiểu dữ liệu gồm nhiều field có tên.            |
| `instance`            | Một giá trị cụ thể được tạo từ struct.              |
| `field`               | Thành phần dữ liệu bên trong struct.                |
| `tuple struct`        | Struct có các field không có tên riêng.             |
| `unit-like struct`    | Struct không chứa field nào.                        |
| `impl`                | Khối định nghĩa các hàm liên kết với kiểu dữ liệu.  |
| `method`              | Hàm liên kết có `self` làm tham số đầu tiên.        |
| `associated function` | Hàm liên kết không cần instance.                    |
| `&self`               | Mượn instance bất biến.                             |
| `&mut self`           | Mượn instance có thể thay đổi.                      |
| `Self`                | Bí danh cho kiểu đang được triển khai trong `impl`. |
| `#[derive(Debug)]`    | Tự động triển khai trait `Debug`.                   |
| `dbg!`                | In thông tin debug của biểu thức.                   |

**Một số điểm đặc biệt quan trọng nên ghi nhớ:**

1. `let mut user` làm cho toàn bộ instance có thể thay đổi, không thể chỉ đánh dấu một field là mutable.
2. Struct update syntax (`..user1`) có thể gây ra move, cần chú ý ownership.
3. `String` sở hữu dữ liệu, trong khi `&str` là tham chiếu; muốn lưu tham chiếu trong struct cần quan tâm đến lifetime.
4. `&self` và `&mut self` là hai cách khai báo receiver rất thường gặp trong method.
5. `Rectangle::square(3)` là cách gọi associated function, khác với `rect1.area()` là cách gọi method.

**Nguồn đối chiếu:** [The Rust Programming Language – Chapter 5](https://doc.rust-lang.org/stable/book/ch05-00-structs.html?utm_source=chatgpt.com).

*Lưu ý về phạm vi:* Bản dịch trên bao gồm toàn bộ nội dung và các chủ đề của Chương 5, với các ví dụ code được trình bày trực tiếp để dễ học. Một số output và ví dụ minh họa đã được viết lại tương đương thay vì sao chép nguyên văn từng listing của sách.

Tiếp theo là **Chương 6 – Enums and Pattern Matching (Enum và đối sánh mẫu)**.
---

# **Chương 6: Enum và đối sánh mẫu (Enums and Pattern Matching)**

Trong chương này, chúng ta sẽ tìm hiểu về kiểu liệt kê (enumerations), thường được gọi ngắn gọn là **enum**.

Enum cho phép bạn định nghĩa một kiểu dữ liệu bằng cách liệt kê các biến thể (variants) có thể có của kiểu dữ liệu đó.

Đầu tiên, chúng ta sẽ định nghĩa và sử dụng enum để thấy được cách enum có thể biểu diễn ý nghĩa cùng với dữ liệu đi kèm.

Tiếp theo, chúng ta sẽ tìm hiểu một enum đặc biệt hữu ích có tên là `Option`. Enum này biểu thị rằng một giá trị có thể là một thứ gì đó (`something`) hoặc không có giá trị nào (`nothing`).

Sau đó, chúng ta sẽ tìm hiểu cách đối sánh mẫu (pattern matching) trong biểu thức `match` giúp việc thực thi các đoạn code khác nhau tương ứng với những giá trị khác nhau của enum trở nên dễ dàng.

Cuối cùng, chúng ta sẽ tìm hiểu cấu trúc `if let` – một cách viết thuận tiện và ngắn gọn khác mà Rust cung cấp để xử lý enum trong chương trình.

**Các thuật ngữ quan trọng**

| Thuật ngữ            | Ý nghĩa                                          |
| -------------------- | ------------------------------------------------ |
| Enumeration (`enum`) | Kiểu liệt kê                                     |
| Variant              | Biến thể của enum                                |
| Pattern Matching     | Đối sánh mẫu                                     |
| `Option`             | Kiểu biểu diễn giá trị có thể tồn tại hoặc không |
| `match`              | Biểu thức đối sánh và xử lý các trường hợp       |
| `if let`             | Cấu trúc kiểm tra và xử lý một mẫu cụ thể        |

**Lưu ý:** Đây là toàn bộ nội dung của trang `ch06-00-enums.html`. Trang này chỉ là phần giới thiệu chương, chưa có các ví dụ lập trình.

Tiếp theo là mục **6.1 – Defining an Enum (Định nghĩa Enum)**.
# **6.1. Định nghĩa Enum (Defining an Enum)**

Trong khi `struct` cung cấp cho chúng ta cách nhóm các trường (fields) và dữ liệu có liên quan với nhau, chẳng hạn như một hình chữ nhật (`Rectangle`) với hai thuộc tính `width` (chiều rộng) và `height` (chiều cao), thì `enum` cung cấp cách biểu diễn một giá trị thuộc một trong số những khả năng đã được xác định trước.

Ví dụ, chúng ta có thể muốn biểu diễn rằng `Rectangle` là một trong những hình dạng có thể có, bên cạnh `Circle` (hình tròn) và `Triangle` (hình tam giác). Để thực hiện điều này, Rust cho phép chúng ta mã hóa những khả năng đó dưới dạng một `enum`.

Hãy xem xét một tình huống mà chúng ta muốn biểu diễn trong code để hiểu tại sao `enum` hữu ích và phù hợp hơn `struct` trong trường hợp này.

Giả sử chúng ta cần làm việc với địa chỉ IP. Hiện nay, có hai tiêu chuẩn chính được sử dụng cho địa chỉ IP: phiên bản 4 (IPv4) và phiên bản 6 (IPv6).

Vì đây là hai khả năng duy nhất mà chương trình của chúng ta có thể gặp khi xử lý địa chỉ IP, chúng ta có thể liệt kê tất cả các biến thể có thể có. Đây cũng chính là nguồn gốc tên gọi *enumeration* (kiểu liệt kê).

Một địa chỉ IP có thể là địa chỉ phiên bản 4 hoặc phiên bản 6, nhưng không thể đồng thời là cả hai. Đặc điểm này khiến cấu trúc dữ liệu `enum` trở nên phù hợp, bởi vì một giá trị `enum` chỉ có thể thuộc về một trong các biến thể của nó.

Cả địa chỉ IPv4 và IPv6 về bản chất đều là địa chỉ IP. Vì vậy, khi code xử lý những tình huống áp dụng chung cho mọi loại địa chỉ IP, chúng nên được xem là cùng một kiểu dữ liệu.

Chúng ta có thể biểu diễn khái niệm này trong code bằng cách định nghĩa một kiểu liệt kê có tên `IpAddrKind`, trong đó liệt kê các loại địa chỉ IP có thể có là `V4` và `V6`. Đây chính là các biến thể (variants) của enum:

**Ví dụ 6-1: Định nghĩa enum&#x20;**`IpAddrKind`

```
enum IpAddrKind {
    V4,
    V6,
}

fn main() {
    let four = IpAddrKind::V4;
    let six = IpAddrKind::V6;

    route(IpAddrKind::V4);
    route(IpAddrKind::V6);
}

fn route(ip_kind: IpAddrKind) {}
```

`IpAddrKind` hiện là một kiểu dữ liệu do người dùng tự định nghĩa (custom data type), và chúng ta có thể sử dụng nó ở những vị trí khác trong chương trình.

## **6.1.1. Giá trị Enum (Enum Values)**

Chúng ta có thể tạo các giá trị (instances) thuộc hai biến thể của `IpAddrKind` như sau:

```
enum IpAddrKind {
    V4,
    V6,
}

fn main() {
    let four = IpAddrKind::V4;
    let six = IpAddrKind::V6;

    route(IpAddrKind::V4);
    route(IpAddrKind::V6);
}

fn route(ip_kind: IpAddrKind) {}
```

Hãy lưu ý rằng các biến thể của enum được đặt trong phạm vi tên (namespace) của định danh enum. Chúng ta sử dụng hai dấu hai chấm `::` để phân tách tên enum và tên biến thể.

Điều này rất hữu ích vì cả hai giá trị `IpAddrKind::V4` và `IpAddrKind::V6` đều có cùng kiểu dữ liệu là `IpAddrKind`.

Nhờ vậy, chúng ta có thể định nghĩa một hàm nhận bất kỳ giá trị nào thuộc kiểu `IpAddrKind`:

```
fn route(ip_kind: IpAddrKind) {}
```

Sau đó, chúng ta có thể gọi hàm này với một trong hai biến thể:

```
route(IpAddrKind::V4);
route(IpAddrKind::V6);
```

Việc sử dụng enum còn mang lại nhiều lợi ích hơn nữa.

Xét lại kiểu dữ liệu địa chỉ IP, hiện tại chúng ta vẫn chưa có cách lưu trữ dữ liệu thực tế của địa chỉ IP; chúng ta mới chỉ biết địa chỉ đó thuộc loại nào.

Vì bạn vừa tìm hiểu về `struct` trong Chương 5, có thể bạn sẽ nghĩ đến việc giải quyết vấn đề này bằng cách sử dụng `struct`, như trong Ví dụ 6-2.

**Ví dụ 6-2: Sử dụng struct để lưu dữ liệu và biến thể&#x20;**`IpAddrKind`**&#x20;của một địa chỉ IP**

```
fn main() {
    enum IpAddrKind {
        V4,
        V6,
    }

    struct IpAddr {
        kind: IpAddrKind,
        address: String,
    }

    let home = IpAddr {
        kind: IpAddrKind::V4,
        address: String::from("127.0.0.1"),
    };

    let loopback = IpAddr {
        kind: IpAddrKind::V6,
        address: String::from("::1"),
    };
}
```

Ở đây, chúng ta định nghĩa một `struct` có tên `IpAddr`, gồm hai trường:

- `kind`: Có kiểu dữ liệu `IpAddrKind` (enum mà chúng ta đã định nghĩa trước đó).
- `address`: Có kiểu dữ liệu `String`.

Chúng ta tạo hai instance của struct này:

- `home`: Có giá trị `IpAddrKind::V4` ở trường `kind`, đi kèm với dữ liệu địa chỉ `127.0.0.1`.
- `loopback`: Có giá trị `IpAddrKind::V6` ở trường `kind`, đi kèm với địa chỉ `::1`.

Chúng ta đã sử dụng `struct` để nhóm hai giá trị `kind` và `address` lại với nhau. Nhờ đó, biến thể của địa chỉ IP được liên kết với dữ liệu địa chỉ tương ứng.

Tuy nhiên, biểu diễn cùng một khái niệm chỉ bằng `enum` sẽ ngắn gọn hơn.

Thay vì đặt một enum bên trong struct, chúng ta có thể đưa dữ liệu trực tiếp vào từng biến thể của enum.

Định nghĩa mới của enum `IpAddr` cho biết cả hai biến thể `V4` và `V6` đều sẽ có một giá trị `String` đi kèm:

**Ví dụ 6-3: Lưu dữ liệu trực tiếp trong các biến thể của enum**

```
fn main() {
    enum IpAddr {
        V4(String),
        V6(String),
    }

    let home = IpAddr::V4(String::from("127.0.0.1"));

    let loopback = IpAddr::V6(String::from("::1"));
}
```

Chúng ta gắn dữ liệu trực tiếp vào từng biến thể của enum, vì vậy không cần thêm một struct riêng biệt.

Ở đây, chúng ta cũng có thể nhận thấy một đặc điểm khác trong cách enum hoạt động:

Tên của mỗi biến thể enum mà chúng ta định nghĩa cũng trở thành một hàm dùng để tạo instance của enum đó.

Nói cách khác, `IpAddr::V4()` là một lời gọi hàm nhận một đối số kiểu `String` và trả về một instance thuộc kiểu `IpAddr`.

Rust tự động cung cấp hàm khởi tạo (constructor function) này khi chúng ta định nghĩa enum.

Một lợi ích khác của việc sử dụng enum thay vì struct là: mỗi biến thể có thể chứa các kiểu dữ liệu và số lượng dữ liệu khác nhau.

Địa chỉ IPv4 luôn có bốn thành phần số, mỗi thành phần có giá trị nằm trong khoảng từ 0 đến 255.

Nếu chúng ta muốn lưu địa chỉ `V4` dưới dạng bốn giá trị `u8`, nhưng vẫn lưu địa chỉ `V6` dưới dạng một giá trị `String`, thì struct không thể biểu diễn trường hợp này một cách thuận tiện.

Ngược lại, enum xử lý trường hợp này rất dễ dàng:

**Ví dụ 6-4: Các biến thể enum có thể chứa những kiểu dữ liệu khác nhau**

```
fn main() {
    enum IpAddr {
        V4(u8, u8, u8, u8),
        V6(String),
    }

    let home = IpAddr::V4(127, 0, 0, 1);

    let loopback = IpAddr::V6(String::from("::1"));
}
```

Chúng ta đã trình bày một số cách khác nhau để định nghĩa cấu trúc dữ liệu lưu trữ địa chỉ IPv4 và IPv6, đồng thời mã hóa loại địa chỉ tương ứng.

Tuy nhiên, việc lưu trữ địa chỉ IP và biểu diễn loại địa chỉ của chúng phổ biến đến mức thư viện chuẩn (standard library) của Rust đã có sẵn một định nghĩa để chúng ta sử dụng.

Hãy cùng xem thư viện chuẩn định nghĩa `IpAddr` như thế nào.

Thư viện chuẩn có enum và các biến thể giống hệt những gì chúng ta đã định nghĩa và sử dụng. Tuy nhiên, dữ liệu địa chỉ được đặt bên trong các biến thể dưới dạng hai struct khác nhau, mỗi struct được định nghĩa riêng:

```
#![allow(unused)]

fn main() {
    struct Ipv4Addr {
        // --snip--
    }

    struct Ipv6Addr {
        // --snip--
    }

    enum IpAddr {
        V4(Ipv4Addr),
        V6(Ipv6Addr),
    }
}
```

Đoạn code này minh họa rằng bạn có thể đặt bất kỳ loại dữ liệu nào bên trong một biến thể enum, chẳng hạn như:

- Chuỗi (`String`).
- Các kiểu số.
- Struct.
- Thậm chí cả một enum khác.

Ngoài ra, các kiểu dữ liệu trong thư viện chuẩn thường không phức tạp hơn nhiều so với những gì bạn có thể tự định nghĩa.

Hãy lưu ý rằng mặc dù thư viện chuẩn đã có định nghĩa `IpAddr`, chúng ta vẫn có thể tự tạo và sử dụng định nghĩa riêng mà không gây xung đột, vì chúng ta chưa đưa định nghĩa từ thư viện chuẩn vào phạm vi hiện tại (scope).

Chúng ta sẽ tìm hiểu kỹ hơn về việc đưa các kiểu dữ liệu vào scope trong Chương 7.

Hãy xem một ví dụ enum khác trong Ví dụ 6-5. Enum này có nhiều loại dữ liệu khác nhau được lưu trữ trong các biến thể.

**Ví dụ 6-5: Enum&#x20;**`Message`**&#x20;với các biến thể chứa số lượng và kiểu dữ liệu khác nhau**

```
enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(i32, i32, i32),
}

fn main() {}
```

Enum này có bốn biến thể với các kiểu dữ liệu khác nhau:

- `Quit`: Hoàn toàn không chứa dữ liệu đi kèm.
- `Move`: Chứa các trường được đặt tên, tương tự như một struct.
- `Write`: Chứa một giá trị `String`.
- `ChangeColor`: Chứa ba giá trị `i32`.

Việc định nghĩa một enum có các biến thể như trong Ví dụ 6-5 tương tự như việc định nghĩa nhiều loại struct khác nhau.

Điểm khác biệt là enum không sử dụng từ khóa `struct`, và tất cả các biến thể được nhóm lại dưới cùng một kiểu dữ liệu `Message`.

Các struct sau đây có thể lưu trữ cùng loại dữ liệu mà các biến thể của enum ở trên đang lưu trữ:

```
struct QuitMessage; // unit struct

struct MoveMessage {
    x: i32,
    y: i32,
}

struct WriteMessage(String); // tuple struct

struct ChangeColorMessage(i32, i32, i32); // tuple struct

fn main() {}
```

Tuy nhiên, nếu sử dụng các struct khác nhau, mỗi struct sẽ có kiểu dữ liệu riêng. Khi đó, chúng ta không thể định nghĩa một hàm nhận tất cả các loại thông điệp này một cách dễ dàng như khi sử dụng enum `Message` trong Ví dụ 6-5, bởi vì `Message` chỉ là một kiểu dữ liệu duy nhất.

Còn một điểm tương đồng nữa giữa enum và struct:

Tương tự như cách chúng ta có thể định nghĩa các phương thức (methods) cho struct bằng `impl`, chúng ta cũng có thể định nghĩa các phương thức cho enum.

Dưới đây là một phương thức có tên `call` mà chúng ta có thể định nghĩa cho enum `Message`:

```
fn main() {
    enum Message {
        Quit,
        Move { x: i32, y: i32 },
        Write(String),
        ChangeColor(i32, i32, i32),
    }

    impl Message {
        fn call(&self) {
            // Phần thân phương thức sẽ được định nghĩa ở đây
        }
    }

    let m = Message::Write(String::from("hello"));
    m.call();
}
```

Phần thân của phương thức sẽ sử dụng `self` để truy cập giá trị mà chúng ta gọi phương thức trên đó.

Trong ví dụ này, chúng ta tạo một biến `m` có giá trị:

```
Message::Write(String::from("hello"))
```

Khi chương trình thực thi `m.call()`, giá trị mà `self` đại diện bên trong phương thức `call` chính là giá trị được lưu trong biến `m`.

Tiếp theo, chúng ta sẽ tìm hiểu một enum khác trong thư viện chuẩn, rất phổ biến và hữu ích: `Option`.

## **6.1.2. Enum&#x20;**`Option`

Phần này sẽ tìm hiểu một trường hợp sử dụng thực tế của `Option`, một enum khác được định nghĩa trong thư viện chuẩn của Rust.

Kiểu `Option` biểu diễn một tình huống rất phổ biến: một giá trị có thể tồn tại (có giá trị) hoặc không tồn tại (không có giá trị).

Ví dụ:

- Nếu bạn yêu cầu phần tử đầu tiên của một danh sách không rỗng, bạn sẽ nhận được một giá trị.
- Nếu bạn yêu cầu phần tử đầu tiên của một danh sách rỗng, bạn sẽ không nhận được giá trị nào.

Việc biểu diễn khái niệm này thông qua hệ thống kiểu dữ liệu (type system) cho phép trình biên dịch kiểm tra xem bạn đã xử lý đầy đủ tất cả các trường hợp cần thiết hay chưa. Tính năng này có thể ngăn chặn những lỗi rất phổ biến trong các ngôn ngữ lập trình khác.

### **Vì sao Rust không sử dụng Null?**

Khi thiết kế một ngôn ngữ lập trình, người ta thường chú ý đến những tính năng được đưa vào. Tuy nhiên, những tính năng bị loại bỏ cũng quan trọng không kém.

Rust không có tính năng `null` như nhiều ngôn ngữ lập trình khác.

`Null` là một giá trị biểu thị rằng không có giá trị nào tồn tại tại vị trí đó.

Trong những ngôn ngữ có `null`, một biến thường có thể ở một trong hai trạng thái:

- `null`: Không chứa giá trị.
- `not-null`: Có chứa giá trị.

Trong bài thuyết trình năm 2009 có tên *Null References: The Billion Dollar Mistake* (Tham chiếu Null: Sai lầm trị giá một tỷ đô la), Tony Hoare, người phát minh ra khái niệm `null`, đã chia sẻ như sau:

> Tôi gọi đó là sai lầm trị giá một tỷ đô la của mình. Vào thời điểm đó, tôi đang thiết kế hệ thống kiểu dữ liệu toàn diện đầu tiên dành cho các tham chiếu trong một ngôn ngữ lập trình hướng đối tượng.
>
> Mục tiêu của tôi là đảm bảo rằng mọi thao tác sử dụng tham chiếu đều tuyệt đối an toàn, với việc kiểm tra được thực hiện tự động bởi trình biên dịch.
>
> Tuy nhiên, tôi đã không thể cưỡng lại sự hấp dẫn của việc đưa tham chiếu null vào ngôn ngữ, đơn giản vì nó quá dễ triển khai.
>
> Điều này đã dẫn đến vô số lỗi, lỗ hổng bảo mật và sự cố hệ thống. Trong 40 năm qua, những vấn đề đó có lẽ đã gây ra thiệt hại và tổn thất lên tới một tỷ đô la.

Vấn đề với giá trị `null` là nếu bạn cố gắng sử dụng một giá trị `null` như thể nó là một giá trị hợp lệ (not-null), bạn sẽ gặp một loại lỗi nào đó.

Vì thuộc tính null hoặc not-null xuất hiện ở rất nhiều nơi trong chương trình, nên việc mắc phải loại lỗi này rất dễ xảy ra.

Tuy nhiên, khái niệm mà `null` muốn biểu đạt vẫn rất hữu ích:

Một giá trị `null` biểu thị rằng giá trị hiện tại không hợp lệ hoặc không tồn tại vì một lý do nào đó.

Vấn đề không thực sự nằm ở bản thân khái niệm này, mà nằm ở cách triển khai nó.

Do đó, Rust không có giá trị `null`, nhưng có một enum có thể biểu diễn khái niệm một giá trị đang tồn tại hoặc không tồn tại.

Enum này có tên là `Option<T>`, được định nghĩa trong thư viện chuẩn như sau:

**Định nghĩa enum&#x20;**`Option<T>`

```
enum Option<T> {
    None,
    Some(T),
}
```

Enum `Option<T>` hữu ích đến mức nó được đưa sẵn vào *prelude* của Rust. Vì vậy, bạn không cần phải chủ động đưa nó vào scope.

Các biến thể của nó cũng được đưa vào prelude. Bạn có thể sử dụng trực tiếp `Some` và `None` mà không cần thêm tiền tố `Option::`.

Enum `Option<T>` vẫn chỉ là một enum thông thường, và `Some(T)` cùng `None` vẫn là các biến thể thuộc kiểu `Option<T>`.

### **Ý nghĩa của cú pháp&#x20;**`<T>`

Cú pháp `<T>` là một tính năng của Rust mà chúng ta chưa tìm hiểu ở những chương trước.

Đây là tham số kiểu tổng quát (generic type parameter). Chúng ta sẽ tìm hiểu chi tiết hơn về generics trong Chương 10.

Hiện tại, bạn chỉ cần hiểu rằng `<T>` có nghĩa là biến thể `Some` của enum `Option` có thể chứa một giá trị thuộc bất kỳ kiểu dữ liệu nào.

Mỗi kiểu dữ liệu cụ thể được sử dụng thay thế cho `T` sẽ tạo thành một kiểu `Option<T>` khác nhau.

Dưới đây là một số ví dụ sử dụng `Option` để lưu trữ các giá trị kiểu số và kiểu ký tự:

```
fn main() {
    let some_number = Some(5);
    let some_char = Some('e');

    let absent_number: Option<i32> = None;
}
```

Kiểu dữ liệu của `some_number` là:

```
Option<i32>
```

Kiểu dữ liệu của `some_char` là:

```
Option<char>
```

Hai kiểu dữ liệu này khác nhau.

Rust có thể tự suy luận các kiểu dữ liệu này vì chúng ta đã chỉ định giá trị bên trong biến thể `Some`.

Đối với `absent_number`, Rust yêu cầu chúng ta phải khai báo kiểu dữ liệu tổng thể của `Option`.

Lý do là trình biên dịch không thể suy luận kiểu dữ liệu mà biến thể `Some` tương ứng sẽ chứa chỉ dựa trên giá trị `None`.

Vì vậy, trong ví dụ trên, chúng ta thông báo rõ cho Rust rằng `absent_number` có kiểu dữ liệu:

```
Option<i32>
```

Khi có một giá trị `Some`, chúng ta biết rằng một giá trị đang tồn tại và giá trị đó được lưu bên trong `Some`.

Khi có một giá trị `None`, về một khía cạnh nào đó, nó mang ý nghĩa tương tự như `null`: chúng ta không có một giá trị hợp lệ.

Vậy tại sao sử dụng `Option<T>` lại tốt hơn so với `null`?

### **Vì sao&#x20;**`Option<T>`**&#x20;an toàn hơn Null?**

Câu trả lời ngắn gọn là:

Vì `Option<T>` và `T` (trong đó `T` có thể là bất kỳ kiểu dữ liệu nào) là hai kiểu dữ liệu khác nhau, trình biên dịch sẽ không cho phép chúng ta sử dụng một giá trị `Option<T>` như thể nó chắc chắn là một giá trị hợp lệ thuộc kiểu `T`.

Ví dụ, đoạn code sau sẽ không thể biên dịch vì nó đang cố gắng cộng một giá trị `i8` với một giá trị `Option<i8>`:

```
fn main() {
    let x: i8 = 5;
    let y: Option<i8> = Some(5);

    let sum = x + y;
}
```

Nếu chạy chương trình, chúng ta sẽ nhận được thông báo lỗi tương tự như sau:

```
$ cargo run
   Compiling enums v0.1.0 (file:///projects/enums)
error[E0277]: cannot add `Option<i8>` to `i8`
 --> src/main.rs:5:17
  |
5 |     let sum = x + y;
  |                 ^ no implementation for `i8 + Option<i8>`
  |
  = help: the trait `Add<Option<i8>>` is not implemented for `i8`
help: the following other types implement trait `Add<Rhs>`
  --> ...
  |
  = note: `i8` implements `Add`
  = note: this error originates in the macro `add_impl`
error: could not compile `enums` (bin "enums") due to 1 previous error
```

Khá nhiều thông tin phải không?

Về bản chất, thông báo lỗi này có nghĩa là Rust không hiểu cách cộng một giá trị `i8` với một giá trị `Option<i8>`, bởi vì chúng là hai kiểu dữ liệu khác nhau.

Khi chúng ta có một giá trị thuộc kiểu như `i8` trong Rust, trình biên dịch đảm bảo rằng chúng ta luôn có một giá trị hợp lệ.

Do đó, chúng ta có thể tự tin sử dụng giá trị này mà không cần kiểm tra xem nó có phải là `null` hay không.

Chỉ khi chúng ta có một giá trị thuộc kiểu `Option<i8>` (hoặc bất kỳ kiểu dữ liệu nào khác được bọc trong `Option`), chúng ta mới cần quan tâm đến khả năng giá trị đó không tồn tại.

Trình biên dịch sẽ đảm bảo rằng chúng ta xử lý trường hợp này trước khi sử dụng giá trị.

Nói cách khác, bạn phải chuyển đổi một giá trị `Option<T>` thành `T` trước khi có thể thực hiện các thao tác dành cho kiểu `T`.

Nhìn chung, cách thiết kế này giúp phát hiện một trong những vấn đề phổ biến nhất liên quan đến `null`: giả định rằng một giá trị không phải `null` trong khi thực tế nó lại là `null`.

Việc loại bỏ nguy cơ giả định sai rằng một giá trị chắc chắn tồn tại giúp bạn tự tin hơn vào code của mình.

Để một giá trị có khả năng không tồn tại, bạn phải chủ động khai báo kiểu dữ liệu của nó là `Option<T>`.

Sau đó, khi sử dụng giá trị đó, bạn bắt buộc phải xử lý rõ ràng trường hợp giá trị không tồn tại.

Ở mọi nơi mà một giá trị có kiểu dữ liệu không phải `Option<T>`, bạn có thể an tâm giả định rằng giá trị đó không phải `null`.

Đây là một quyết định thiết kế có chủ đích của Rust nhằm hạn chế sự xuất hiện tràn lan của `null` và tăng cường tính an toàn cho code Rust.

Vậy làm thế nào để lấy giá trị kiểu `T` bên trong biến thể `Some` khi chúng ta có một giá trị thuộc kiểu `Option<T>`, để có thể sử dụng giá trị đó?

Enum `Option<T>` có rất nhiều phương thức hữu ích cho nhiều tình huống khác nhau. Bạn có thể tham khảo chúng trong tài liệu chính thức về `Option`.

Việc làm quen với các phương thức của `Option<T>` sẽ rất hữu ích trong quá trình học Rust.

Nhìn chung, để sử dụng một giá trị `Option<T>`, bạn nên viết code xử lý từng biến thể của nó:

- Khi có giá trị `Some(T)`, chương trình sẽ thực thi một đoạn code chỉ dành cho trường hợp này. Đoạn code đó được phép sử dụng giá trị `T` bên trong.
- Khi có giá trị `None`, chương trình sẽ thực thi một đoạn code khác. Trong trường hợp này, chúng ta không có giá trị `T` để sử dụng.

## **Kết thúc mục 6.1 – Chuyển sang biểu thức&#x20;**`match`

Biểu thức `match` là một cấu trúc điều khiển luồng (control flow construct) thực hiện chính xác công việc mà chúng ta vừa mô tả khi sử dụng với enum:

- Nó thực thi những đoạn code khác nhau tùy thuộc vào biến thể của enum.
- Đoạn code được thực thi có thể sử dụng dữ liệu được chứa bên trong biến thể tương ứng.

Đây là cơ sở để chúng ta tìm hiểu mục tiếp theo: **6.2 – The&#x20;**`match`**&#x20;Control Flow Construct**.

## **Tổng kết kiến thức mục 6.1**

| Khái niệm         | Nội dung cần nhớ                                            |
| ----------------- | ----------------------------------------------------------- |
| `enum`            | Định nghĩa một kiểu dữ liệu có nhiều biến thể               |
| `variant`         | Một khả năng cụ thể của enum                                |
| `Enum::Variant`   | Cách truy cập biến thể enum                                 |
| Enum chứa dữ liệu | Mỗi biến thể có thể chứa kiểu và số lượng dữ liệu khác nhau |
| `impl Enum`       | Có thể định nghĩa phương thức cho enum                      |
| `Option<T>`       | Biểu diễn giá trị có thể tồn tại hoặc không                 |
| `Some(T)`         | Có chứa một giá trị kiểu `T`                                |
| `None`            | Không chứa giá trị                                          |
| Generic `<T>`     | Cho phép `Option` chứa nhiều kiểu dữ liệu khác nhau         |

**Điểm quan trọng nhất cần hiểu:**

Rust sử dụng `Option<T>` thay cho `null` để buộc lập trình viên xử lý rõ ràng khả năng một giá trị không tồn tại. Đây là một trong những cơ chế giúp Rust đảm bảo an toàn khi xử lý dữ liệu.

Nguồn: [6.1 – Defining an Enum (Rust Book)](https://doc.rust-lang.org/stable/book/ch06-01-defining-an-enum.html?utm_source=chatgpt.com).

**Tiếp theo:** 6.2 – The `match` Control Flow Construct (Cấu trúc điều khiển luồng `match`).

Mục này sẽ giúp bạn hiểu cách lấy dữ liệu từ `enum`, xử lý từng biến thể và đảm bảo không bỏ sót trường hợp nào.
# **6.2. Cấu trúc điều khiển luồng&#x20;**`match`**&#x20;(The&#x20;**`match`**&#x20;Control Flow Construct)**

Rust có một cấu trúc điều khiển luồng cực kỳ mạnh mẽ được gọi là `match`. Cấu trúc này cho phép bạn so sánh một giá trị với một loạt mẫu (patterns), sau đó thực thi đoạn code tương ứng với mẫu khớp với giá trị đó.

Các mẫu có thể được tạo thành từ:

- Các giá trị literal (giá trị cố định).
- Tên biến.
- Ký tự đại diện (wildcards).
- Và nhiều thành phần khác.

Chương 19 sẽ trình bày đầy đủ các loại mẫu khác nhau và chức năng của chúng.

Sức mạnh của `match` đến từ khả năng biểu đạt linh hoạt của các mẫu, đồng thời trình biên dịch có thể xác nhận rằng tất cả các trường hợp có thể xảy ra đều đã được xử lý.

Hãy hình dung biểu thức `match` giống như một chiếc máy phân loại tiền xu.

Các đồng xu trượt trên một đường ray có nhiều lỗ với kích thước khác nhau. Mỗi đồng xu sẽ rơi qua lỗ đầu tiên mà nó vừa với kích thước của lỗ đó.

Tương tự, các giá trị sẽ lần lượt được kiểm tra với từng mẫu trong `match`. Khi gặp mẫu đầu tiên phù hợp, giá trị đó sẽ được xử lý bởi đoạn code tương ứng với mẫu đó.

### **Sử dụng&#x20;**`match`**&#x20;để phân loại tiền xu**

Nhân tiện đang nói về tiền xu, chúng ta hãy sử dụng chúng làm ví dụ cho `match`.

Chúng ta có thể viết một hàm nhận vào một đồng xu Mỹ chưa xác định, sau đó xác định đó là loại đồng xu nào và trả về giá trị của nó tính bằng cent, như trong Ví dụ 6-3.

**Ví dụ 6-3: Enum và biểu thức&#x20;**`match`**&#x20;sử dụng các biến thể của enum làm mẫu**

```
enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter,
}

fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter => 25,
    }
}

fn main() {}
```

Trong ví dụ này, chúng ta định nghĩa enum `Coin` với bốn biến thể:

- `Penny`: 1 cent.
- `Nickel`: 5 cent.
- `Dime`: 10 cent.
- `Quarter`: 25 cent.

Hãy phân tích biểu thức `match` bên trong hàm `value_in_cents`.

Đầu tiên, chúng ta viết từ khóa `match`, theo sau là một biểu thức. Trong trường hợp này, biểu thức đó là giá trị `coin`.

Điều này có vẻ khá giống với một biểu thức điều kiện sử dụng `if`, nhưng có một điểm khác biệt lớn:

- Với `if`, điều kiện phải trả về một giá trị Boolean (`true` hoặc `false`).
- Với `match`, biểu thức được kiểm tra có thể thuộc bất kỳ kiểu dữ liệu nào.

Trong ví dụ này, `coin` có kiểu dữ liệu là enum `Coin` mà chúng ta đã định nghĩa ở dòng đầu tiên.

Tiếp theo là các nhánh (arms) của `match`.

Mỗi nhánh có hai thành phần:

1. Một mẫu (pattern).
2. Một đoạn code sẽ được thực thi khi mẫu khớp.

Nhánh đầu tiên có mẫu là giá trị `Coin::Penny`, tiếp theo là toán tử `=>` dùng để phân tách mẫu và đoạn code cần thực thi.

Trong trường hợp này, đoạn code chỉ đơn giản là giá trị `1`.

Mỗi nhánh được phân tách với nhánh tiếp theo bằng dấu phẩy `,`.

Khi biểu thức `match` được thực thi, nó sẽ lần lượt so sánh giá trị đầu vào với mẫu của từng nhánh.

- Nếu một mẫu khớp với giá trị, đoạn code tương ứng với mẫu đó sẽ được thực thi.
- Nếu mẫu không khớp, chương trình tiếp tục kiểm tra nhánh tiếp theo.

Quá trình này tương tự như cách hoạt động của máy phân loại tiền xu.

Chúng ta có thể định nghĩa bao nhiêu nhánh tùy ý. Trong Ví dụ 6-3, biểu thức `match` có bốn nhánh.

Đoạn code tương ứng với mỗi nhánh là một biểu thức (expression). Giá trị mà biểu thức của nhánh khớp trả về cũng chính là giá trị được trả về bởi toàn bộ biểu thức `match`.

Thông thường, chúng ta không cần sử dụng dấu ngoặc nhọn `{}` nếu đoạn code trong nhánh `match` ngắn, giống như Ví dụ 6-3, nơi mỗi nhánh chỉ trả về một giá trị.

Nếu muốn thực thi nhiều dòng code trong một nhánh `match`, bạn phải sử dụng dấu ngoặc nhọn `{}`. Khi đó, dấu phẩy ở cuối nhánh là không bắt buộc.

Ví dụ sau sẽ in ra `"Lucky penny!"` mỗi khi phương thức được gọi với giá trị `Coin::Penny`, nhưng vẫn trả về giá trị cuối cùng của khối code là `1`.

**Ví dụ: Sử dụng nhiều câu lệnh trong một nhánh&#x20;**`match`

```
enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter,
}

fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => {
            println!("Lucky penny!");
            1
        }
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter => 25,
    }
}

fn main() {}
```

Hãy chú ý đoạn code:

```
Coin::Penny => {
    println!("Lucky penny!");
    1
}
```

Ở đây:

- `println!` thực hiện việc in thông báo.
- `1` là biểu thức cuối cùng trong khối code.
- Vì không có dấu chấm phẩy sau `1`, nên giá trị của khối code là `1`.

Do đó, hàm `value_in_cents` vẫn trả về kiểu `u8` như đã khai báo.

## **6.2.1. Các mẫu liên kết với giá trị (Patterns That Bind to Values)**

Một tính năng hữu ích khác của các nhánh `match` là chúng có thể liên kết với những thành phần bên trong giá trị khớp với mẫu.

Đây là cách chúng ta trích xuất (extract) dữ liệu từ các biến thể của enum.

Để minh họa, hãy thay đổi một biến thể enum để nó chứa dữ liệu bên trong.

Từ năm 1999 đến năm 2008, Hoa Kỳ đã phát hành các đồng xu Quarter với thiết kế khác nhau cho mỗi bang trong số 50 bang. Không có loại đồng xu nào khác có thiết kế theo bang, vì vậy chỉ riêng Quarter mới có thêm thông tin này.

Chúng ta có thể bổ sung thông tin đó vào enum bằng cách thay đổi biến thể `Quarter` để nó chứa một giá trị `UsState`, như trong Ví dụ 6-4.

**Ví dụ 6-4: Enum&#x20;**`Coin`**&#x20;trong đó biến thể&#x20;**`Quarter`**&#x20;chứa thêm giá trị&#x20;**`UsState`

```
#[derive(Debug)] // để có thể kiểm tra thông tin bang ở phần sau
enum UsState {
    Alabama,
    Alaska,
    // --snip--
}

enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}

fn main() {}
```

Giả sử một người bạn của chúng ta đang cố gắng sưu tập đủ 50 đồng Quarter đại diện cho 50 bang.

Trong khi phân loại những đồng tiền lẻ theo từng loại, chúng ta cũng sẽ thông báo tên bang tương ứng với mỗi đồng Quarter. Nhờ đó, nếu đó là đồng xu mà người bạn chưa có, họ có thể bổ sung nó vào bộ sưu tập.

Trong biểu thức `match` của chương trình này, chúng ta thêm một biến có tên `state` vào mẫu khớp với các giá trị thuộc biến thể `Coin::Quarter`.

Khi một giá trị `Coin::Quarter` khớp với mẫu, biến `state` sẽ liên kết với giá trị bang được lưu bên trong đồng Quarter đó.

Sau đó, chúng ta có thể sử dụng biến `state` trong đoạn code của nhánh tương ứng, như sau:

**Ví dụ: Trích xuất dữ liệu từ biến thể enum bằng&#x20;**`match`

```
#[derive(Debug)]
enum UsState {
    Alabama,
    Alaska,
    // --snip--
}

enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}

fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter(state) => {
            println!("State quarter from {state:?}!");
            25
        }
    }
}

fn main() {
    value_in_cents(Coin::Quarter(UsState::Alaska));
}
```

Nếu chúng ta gọi:

```
value_in_cents(Coin::Quarter(UsState::Alaska));
```

Thì biến `coin` bên trong hàm `value_in_cents` sẽ có giá trị:

```
Coin::Quarter(UsState::Alaska)
```

Khi so sánh giá trị này với từng nhánh của `match`:

- Nó không khớp với `Coin::Penny`.
- Nó không khớp với `Coin::Nickel`.
- Nó không khớp với `Coin::Dime`.
- Cuối cùng, nó khớp với `Coin::Quarter(state)`.

Tại thời điểm đó, biến `state` sẽ được liên kết với giá trị:

```
UsState::Alaska
```

Sau đó, chúng ta có thể sử dụng biến `state` trong biểu thức `println!`.

Như vậy, chúng ta đã lấy được giá trị bang được lưu bên trong biến thể `Quarter` của enum `Coin`.

Điều này cho thấy `match` không chỉ giúp xác định biến thể enum mà còn cho phép trích xuất dữ liệu được chứa bên trong biến thể đó.

## **6.2.2. Mẫu&#x20;**`match`**&#x20;với&#x20;**`Option<T>`**&#x20;(The&#x20;**`Option<T>`**&#x20;**`match`**&#x20;Pattern)**

Trong phần trước, chúng ta đã tìm hiểu cách lấy giá trị `T` bên trong biến thể `Some` khi sử dụng `Option<T>`.

Chúng ta cũng có thể xử lý `Option<T>` bằng `match`, tương tự như cách đã thực hiện với enum `Coin`.

Thay vì so sánh các loại tiền xu, lần này chúng ta sẽ so sánh các biến thể của `Option<T>`. Cách hoạt động của biểu thức `match` vẫn hoàn toàn giống nhau.

Giả sử chúng ta muốn viết một hàm nhận vào một giá trị `Option<i32>` và thực hiện các công việc sau:

- Nếu bên trong có giá trị, cộng thêm `1` vào giá trị đó.
- Nếu không có giá trị, trả về `None` và không thực hiện bất kỳ phép toán nào.

Nhờ `match`, chúng ta có thể viết hàm này khá dễ dàng, như trong Ví dụ 6-5.

**Ví dụ 6-5: Hàm sử dụng biểu thức&#x20;**`match`**&#x20;với&#x20;**`Option<i32>`

```
fn main() {
    fn plus_one(x: Option<i32>) -> Option<i32> {
        match x {
            None => None,
            Some(i) => Some(i + 1),
        }
    }

    let five = Some(5);
    let six = plus_one(five);
    let none = plus_one(None);
}
```

Hãy phân tích lần thực thi đầu tiên của hàm `plus_one` một cách chi tiết hơn.

Khi chúng ta gọi:

```
plus_one(five)
```

Biến `x` bên trong hàm `plus_one` sẽ nhận giá trị:

```
Some(5)
```

Tiếp theo, chương trình so sánh giá trị này với từng nhánh của `match`.

```
match x {
    None => None,
    Some(i) => Some(i + 1),
}
```

Giá trị `Some(5)` không khớp với mẫu `None`, vì vậy chương trình tiếp tục kiểm tra nhánh tiếp theo.

Liệu `Some(5)` có khớp với mẫu `Some(i)` không?

Có!

Cả hai đều thuộc cùng một biến thể là `Some`.

Biến `i` sẽ được liên kết với giá trị nằm bên trong `Some`, do đó:

```
i = 5
```

Sau đó, đoạn code tương ứng với nhánh này được thực thi:

```
Some(i + 1)
```

Chương trình cộng thêm `1` vào giá trị của `i`, sau đó tạo một giá trị `Some` mới chứa kết quả là `6`.

Kết quả:

```
Some(6)
```

Bây giờ, hãy xem xét lần gọi thứ hai của hàm `plus_one` trong Ví dụ 6-5, khi `x` có giá trị `None`.

```
let none = plus_one(None);
```

Chúng ta đi vào biểu thức `match` và so sánh giá trị với nhánh đầu tiên:

```
None => None,
```

Lần này, giá trị khớp ngay với mẫu `None`.

Vì không có giá trị nào để cộng thêm, chương trình trả về giá trị `None` ở bên phải toán tử `=>`.

Do nhánh đầu tiên đã khớp nên không có nhánh nào khác được kiểm tra.

### **Ý nghĩa của việc kết hợp&#x20;**`match`**&#x20;và enum**

Việc kết hợp `match` với enum rất hữu ích trong nhiều tình huống.

Bạn sẽ thường xuyên gặp cách viết này trong code Rust:

1. Sử dụng `match` để kiểm tra một enum.
2. Liên kết biến với dữ liệu bên trong biến thể tương ứng.
3. Thực thi đoạn code dựa trên biến thể và dữ liệu đã lấy được.

Ban đầu, cách viết này có thể hơi khó hiểu. Tuy nhiên, khi đã quen, bạn sẽ thấy nó rất hữu ích và có thể mong muốn những ngôn ngữ lập trình khác cũng hỗ trợ tính năng tương tự.

Đây cũng là một trong những tính năng được người dùng Rust yêu thích.

## **6.2.3.&#x20;**`match`**&#x20;phải xử lý đầy đủ mọi trường hợp (Matches Are Exhaustive)**

Có một khía cạnh quan trọng khác của `match` mà chúng ta cần tìm hiểu:

**Các mẫu trong những nhánh của&#x20;**`match`**&#x20;phải bao phủ tất cả những khả năng có thể xảy ra.**

Hãy xem phiên bản sau của hàm `plus_one`. Phiên bản này có lỗi và sẽ không thể biên dịch.

**Ví dụ: Hàm&#x20;**`plus_one`**&#x20;không xử lý đầy đủ các trường hợp**

```
fn main() {
    fn plus_one(x: Option<i32>) -> Option<i32> {
        match x {
            Some(i) => Some(i + 1),
        }
    }

    let five = Some(5);
    let six = plus_one(five);
    let none = plus_one(None);
}
```

Chúng ta đã không xử lý trường hợp `None`, vì vậy đoạn code này có thể gây ra lỗi.

May mắn là Rust có thể phát hiện được vấn đề này.

Nếu cố gắng biên dịch đoạn code trên, chúng ta sẽ nhận được thông báo lỗi tương tự như sau:

```
$ cargo run
   Compiling enums v0.1.0 (file:///projects/enums)
error[E0004]: non-exhaustive patterns: `None` not covered
 --> src/main.rs:3:15
  |
3 |         match x {
  |               ^ pattern `None` not covered
  |
  = note: the matched value is of type `Option<i32>`
help: ensure that all possible cases are being handled
```

Thông báo lỗi cho biết:

```
non-exhaustive patterns: `None` not covered
```

Có nghĩa là các mẫu chưa bao phủ đầy đủ các trường hợp có thể xảy ra: trường hợp `None` chưa được xử lý.

Rust không chỉ biết chúng ta chưa xử lý đầy đủ mọi trường hợp mà còn xác định được chính xác mẫu nào đã bị bỏ sót.

Các biểu thức `match` trong Rust phải có tính đầy đủ (exhaustive).

Điều này có nghĩa là chúng ta phải xử lý tất cả các khả năng có thể xảy ra thì code mới hợp lệ.

Đặc biệt, với `Option<T>`, việc Rust không cho phép chúng ta quên xử lý trường hợp `None` giúp bảo vệ chương trình khỏi giả định sai rằng một giá trị chắc chắn tồn tại trong khi thực tế nó có thể không tồn tại.

Nhờ đó, Rust giúp ngăn chặn loại lỗi nghiêm trọng liên quan đến `null` đã được đề cập trước đó.

Để sửa lỗi trên, chúng ta chỉ cần bổ sung nhánh xử lý `None`:

```
fn plus_one(x: Option<i32>) -> Option<i32> {
    match x {
        Some(i) => Some(i + 1),
        None => None,
    }
}
```

Bây giờ, cả hai biến thể của `Option<i32>` đều đã được xử lý:

- `Some(i)`: Cộng thêm `1`.
- `None`: Trả về `None`.

Do đó, biểu thức `match` đã đáp ứng yêu cầu xử lý đầy đủ các trường hợp.

## **6.2.4. Mẫu khớp tổng quát và ký tự đại diện&#x20;**`_`**&#x20;(Catch-All Patterns and the&#x20;**`_`**&#x20;Placeholder)**

Khi sử dụng enum hoặc `match`, chúng ta có thể thực hiện những hành động riêng biệt đối với một số giá trị cụ thể, đồng thời thực hiện một hành động mặc định đối với tất cả những giá trị còn lại.

Hãy tưởng tượng chúng ta đang triển khai một trò chơi:

- Nếu người chơi tung xúc xắc được `3`, người chơi không di chuyển mà nhận được một chiếc mũ đặc biệt.
- Nếu người chơi tung được `7`, người chơi mất chiếc mũ đặc biệt.
- Với tất cả các giá trị còn lại, người chơi di chuyển số ô tương ứng trên bàn cờ.

Chúng ta có thể triển khai logic này bằng `match`.

Trong ví dụ dưới đây, kết quả tung xúc xắc được cố định thay vì tạo ngẫu nhiên. Các hàm xử lý cũng chỉ được khai báo mà chưa triển khai phần thân, vì việc xây dựng đầy đủ trò chơi không nằm trong phạm vi ví dụ này.

**Ví dụ: Sử dụng mẫu khớp tổng quát**

```
fn main() {
    let dice_roll = 9;

    match dice_roll {
        3 => add_fancy_hat(),
        7 => remove_fancy_hat(),
        other => move_player(other),
    }

    fn add_fancy_hat() {}
    fn remove_fancy_hat() {}
    fn move_player(num_spaces: u8) {}
}
```

Đối với hai nhánh đầu tiên, các mẫu là những giá trị literal:

```
3 => add_fancy_hat(),
7 => remove_fancy_hat(),
```

Đối với nhánh cuối cùng, chúng ta sử dụng biến có tên `other` làm mẫu để xử lý tất cả những giá trị còn lại.

Đoạn code được thực thi trong nhánh `other` sử dụng biến này bằng cách truyền nó vào hàm `move_player`:

```
other => move_player(other),
```

Đoạn code này vẫn có thể biên dịch mặc dù chúng ta chưa liệt kê tất cả các giá trị mà kiểu `u8` có thể nhận.

Lý do là mẫu cuối cùng sẽ khớp với mọi giá trị chưa được liệt kê cụ thể ở những nhánh trước đó.

Mẫu này được gọi là **catch-all pattern (mẫu khớp tổng quát)** và đáp ứng yêu cầu xử lý đầy đủ các trường hợp của `match`.

Lưu ý rằng chúng ta phải đặt nhánh catch-all ở cuối cùng, vì các mẫu được kiểm tra theo thứ tự.

Nếu đặt nhánh catch-all ở vị trí sớm hơn, những nhánh phía sau sẽ không bao giờ được thực thi, bởi vì tất cả các giá trị đều đã khớp với nhánh catch-all.

Rust sẽ đưa ra cảnh báo nếu chúng ta thêm các nhánh phía sau một nhánh catch-all như vậy.

### **Sử dụng&#x20;**`_`**&#x20;khi không cần giá trị**

Rust cũng cung cấp một mẫu đặc biệt là `_`.

Đây là một mẫu có thể khớp với bất kỳ giá trị nào nhưng không liên kết giá trị đó với một biến.

Điều này rất hữu ích khi chúng ta muốn xử lý tất cả những trường hợp còn lại nhưng không cần sử dụng chính giá trị được khớp.

Việc sử dụng `_` cũng giúp Rust hiểu rằng chúng ta cố ý không sử dụng giá trị đó, do vậy trình biên dịch sẽ không cảnh báo về một biến không được sử dụng.

Hãy thay đổi luật chơi:

Bây giờ, nếu người chơi tung bất kỳ giá trị nào khác ngoài `3` hoặc `7`, họ phải tung xúc xắc lại.

Chúng ta không còn cần sử dụng giá trị của nhánh catch-all nữa. Vì vậy, có thể thay biến `other` bằng `_`.

**Ví dụ: Sử dụng&#x20;**`_`**&#x20;để bỏ qua giá trị**

```
fn main() {
    let dice_roll = 9;

    match dice_roll {
        3 => add_fancy_hat(),
        7 => remove_fancy_hat(),
        _ => reroll(),
    }

    fn add_fancy_hat() {}
    fn remove_fancy_hat() {}
    fn reroll() {}
}
```

Ví dụ này cũng đáp ứng yêu cầu xử lý đầy đủ của `match`, vì chúng ta đã chủ động xử lý tất cả các giá trị còn lại bằng cách bỏ qua chúng và thực hiện hành động tung xúc xắc lại.

### **Sử dụng&#x20;**`()`**&#x20;khi không cần thực hiện hành động nào**

Cuối cùng, chúng ta sẽ thay đổi luật chơi thêm một lần nữa.

Nếu người chơi tung bất kỳ giá trị nào khác ngoài `3` hoặc `7`, sẽ không có hành động nào khác được thực hiện trong lượt chơi đó.

Chúng ta có thể biểu diễn điều này bằng cách sử dụng giá trị unit `()` làm đoạn code tương ứng với nhánh `_`.

Unit là kiểu dữ liệu tuple rỗng mà chúng ta đã đề cập trong mục *The Tuple Type*.

**Ví dụ: Không thực hiện hành động nào với các giá trị còn lại**

```
fn main() {
    let dice_roll = 9;

    match dice_roll {
        3 => add_fancy_hat(),
        7 => remove_fancy_hat(),
        _ => (),
    }

    fn add_fancy_hat() {}
    fn remove_fancy_hat() {}
}
```

Ở đây, chúng ta đang thông báo rõ ràng cho Rust rằng:

- Nếu giá trị khớp với `3`, thực hiện `add_fancy_hat()`.
- Nếu giá trị khớp với `7`, thực hiện `remove_fancy_hat()`.
- Nếu giá trị không khớp với bất kỳ mẫu nào trước đó, không sử dụng giá trị đó và cũng không thực hiện hành động nào.

Như vậy, tất cả các khả năng đều đã được xử lý.

### **Tìm hiểu thêm về Pattern Matching**

Chúng ta sẽ tiếp tục tìm hiểu sâu hơn về các mẫu và cách đối sánh mẫu trong Chương 19.

Ở thời điểm hiện tại, chúng ta sẽ chuyển sang cú pháp `if let`, một cách viết hữu ích trong những tình huống mà biểu thức `match` có thể trở nên dài dòng.

## **Tổng kết mục 6.2**

Mục 6.2 đã giới thiệu những kiến thức quan trọng sau:

| Khái niệm           | Ý nghĩa                                                 |
| ------------------- | ------------------------------------------------------- |
| `match`             | So sánh giá trị với nhiều mẫu và thực thi nhánh phù hợp |
| `arm`               | Một nhánh trong biểu thức `match`                       |
| `pattern`           | Mẫu dùng để đối sánh giá trị                            |
| `=>`                | Phân tách mẫu và đoạn code được thực thi                |
| `Some(i)`           | Đối sánh và lấy dữ liệu bên trong `Some`                |
| Exhaustive matching | Bắt buộc xử lý tất cả trường hợp có thể xảy ra          |
| Catch-all           | Mẫu xử lý tất cả trường hợp còn lại                     |
| `_`                 | Khớp mọi giá trị nhưng không lưu giá trị vào biến       |
| `()`                | Biểu thị không thực hiện hành động nào, trả về unit     |

**Ba cách viết cần phân biệt:**

```
// 1. Sử dụng biến để nhận giá trị còn lại
other => move_player(other),

// 2. Bỏ qua giá trị còn lại
_ => reroll(),

// 3. Bỏ qua giá trị và không làm gì
_ => (),
```

## **Tiếp theo: 6.3 – Concise Control Flow with&#x20;**`if let`

Mục tiếp theo sẽ giới thiệu cách sử dụng `if let` để xử lý một biến thể enum cụ thể mà không cần viết đầy đủ các nhánh `match`.

Nguồn: [6.2 – The match Control Flow Construct (Rust Book)](https://doc.rust-lang.org/stable/book/ch06-02-match.html?utm_source=chatgpt.com).
# **6.3. Điều khiển luồng ngắn gọn với&#x20;**`if let`**&#x20;(Concise Control Flow with&#x20;**`if let`**)**

Cú pháp `if let` cho phép kết hợp `if` và `let` thành một cách viết ngắn gọn hơn để xử lý những giá trị khớp với một mẫu cụ thể, đồng thời bỏ qua những giá trị còn lại.

Hãy xem xét chương trình trong Ví dụ 6-6. Chương trình sử dụng `match` để kiểm tra một giá trị `Option<u8>` được lưu trong biến `config_max`, nhưng chỉ muốn thực thi code khi giá trị đó thuộc biến thể `Some`.

**Ví dụ 6-6: Sử dụng&#x20;**`match`**&#x20;khi chỉ quan tâm đến việc thực thi code với biến thể&#x20;**`Some`

```
fn main() {
    let config_max = Some(3u8);

    match config_max {
        Some(max) => println!(
            "The maximum is configured to be {max}"
        ),
        _ => (),
    }
}
```

Nếu giá trị là `Some`, chúng ta sẽ in ra giá trị bên trong biến thể `Some` bằng cách liên kết giá trị đó với biến `max` trong mẫu.

Chúng ta không muốn thực hiện bất kỳ hành động nào đối với giá trị `None`.

Tuy nhiên, để đáp ứng yêu cầu xử lý đầy đủ các trường hợp của biểu thức `match`, chúng ta phải thêm nhánh:

```
_ => (),
```

sau khi chỉ xử lý một biến thể duy nhất.

Đây là phần code dư thừa mà chúng ta phải viết thêm dù không thực sự cần thiết.

Thay vào đó, chúng ta có thể viết ngắn gọn hơn bằng cách sử dụng `if let`.

Đoạn code sau có hành vi tương đương với biểu thức `match` trong Ví dụ 6-6.

**Ví dụ: Sử dụng&#x20;**`if let`**&#x20;thay cho&#x20;**`match`

```
fn main() {
    let config_max = Some(3u8);

    if let Some(max) = config_max {
        println!(
            "The maximum is configured to be {max}"
        );
    }
}
```

Cú pháp `if let` nhận một mẫu và một biểu thức, được phân tách bởi dấu bằng `=`.

Nó hoạt động tương tự như `match`: biểu thức được đưa vào để kiểm tra, còn mẫu được xem như nhánh đầu tiên của `match`.

Trong ví dụ này:

```
if let Some(max) = config_max
```

- `config_max` là biểu thức cần kiểm tra.
- `Some(max)` là mẫu cần đối sánh.
- `max` được liên kết với giá trị nằm bên trong `Some`.

Sau đó, chúng ta có thể sử dụng `max` bên trong khối code của `if let`, tương tự như cách sử dụng biến `max` trong nhánh tương ứng của `match`.

Khối code bên trong `if let` chỉ được thực thi nếu giá trị khớp với mẫu.

Việc sử dụng `if let` mang lại những lợi ích:

- Ít phải viết code hơn.
- Ít mức thụt lề hơn.
- Không cần những nhánh xử lý dư thừa.

Tuy nhiên, chúng ta cũng mất đi khả năng kiểm tra tính đầy đủ (exhaustive checking) mà `match` cung cấp, giúp đảm bảo rằng không có trường hợp nào bị bỏ sót.

Việc lựa chọn giữa `match` và `if let` phụ thuộc vào tình huống cụ thể và việc bạn có chấp nhận đánh đổi khả năng kiểm tra đầy đủ các trường hợp để có code ngắn gọn hơn hay không.

Nói cách khác, bạn có thể xem `if let` như một cú pháp viết tắt (syntax sugar) của `match`, trong đó chương trình chỉ thực thi code khi giá trị khớp với một mẫu cụ thể và bỏ qua tất cả các giá trị còn lại.

## **6.3.1. Kết hợp&#x20;**`if let`**&#x20;với&#x20;**`else`

Chúng ta cũng có thể sử dụng `else` cùng với `if let`.

Khối code đi kèm với `else` có chức năng tương tự như nhánh `_` trong biểu thức `match` tương đương với `if let` và `else`.

Hãy nhớ lại định nghĩa enum `Coin` trong Ví dụ 6-4, trong đó biến thể `Quarter` chứa thêm một giá trị `UsState`.

Giả sử chúng ta muốn đếm tất cả những đồng xu không phải Quarter mà chúng ta nhìn thấy, đồng thời thông báo bang tương ứng đối với những đồng Quarter.

Chúng ta có thể thực hiện điều này bằng biểu thức `match` như sau.

**Ví dụ: Sử dụng&#x20;**`match`**&#x20;để đếm những đồng xu không phải Quarter**

```
#[derive(Debug)]
enum UsState {
    Alabama,
    Alaska,
    // --snip--
}

enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}

fn main() {
    let coin = Coin::Penny;
    let mut count = 0;

    match coin {
        Coin::Quarter(state) => {
            println!("State quarter from {state:?}!");
        }
        _ => count += 1,
    }
}
```

Hoặc chúng ta có thể sử dụng biểu thức `if let` kết hợp với `else` như sau.

**Ví dụ: Sử dụng&#x20;**`if let`**&#x20;và&#x20;**`else`**&#x20;thay cho&#x20;**`match`

```
#[derive(Debug)]
enum UsState {
    Alabama,
    Alaska,
    // --snip--
}

enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}

fn main() {
    let coin = Coin::Penny;
    let mut count = 0;

    if let Coin::Quarter(state) = coin {
        println!("State quarter from {state:?}!");
    } else {
        count += 1;
    }
}
```

Hai đoạn code trên có cùng hành vi:

- Nếu `coin` là `Coin::Quarter(state)`, chương trình sẽ in ra tên bang.
- Nếu `coin` thuộc bất kỳ biến thể nào khác, biến `count` sẽ tăng thêm `1`.

Như vậy, `else` trong `if let` đóng vai trò tương tự như mẫu `_` trong `match`.

## **6.3.2. Duy trì luồng xử lý chính với&#x20;**`let...else`**&#x20;(Staying on the “Happy Path” with&#x20;**`let...else`**)**

Một mẫu xử lý phổ biến trong lập trình là:

- Thực hiện một số phép tính khi giá trị tồn tại.
- Trả về một giá trị mặc định hoặc kết thúc xử lý khi giá trị không tồn tại.

Tiếp tục với ví dụ về những đồng xu có chứa giá trị `UsState`, giả sử chúng ta muốn đưa ra một nhận xét hài hước tùy thuộc vào việc bang được in trên đồng Quarter đã tồn tại từ bao lâu.

Để thực hiện điều này, chúng ta có thể định nghĩa một phương thức cho `UsState` nhằm kiểm tra xem bang đó đã tồn tại vào một năm cụ thể hay chưa.

**Ví dụ: Định nghĩa phương thức&#x20;**`existed_in`**&#x20;cho&#x20;**`UsState`

```
#[derive(Debug)]
enum UsState {
    Alabama,
    Alaska,
    // --snip--
}

impl UsState {
    fn existed_in(&self, year: u16) -> bool {
        match self {
            UsState::Alabama => year >= 1819,
            UsState::Alaska => year >= 1959,
            // --snip--
        }
    }
}

enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}

fn describe_state_quarter(coin: Coin) -> Option<String> {
    if let Coin::Quarter(state) = coin {
        if state.existed_in(1900) {
            Some(format!(
                "{state:?} is pretty old, for America!"
            ))
        } else {
            Some(format!(
                "{state:?} is relatively new."
            ))
        }
    } else {
        None
    }
}

fn main() {
    if let Some(desc) =
        describe_state_quarter(Coin::Quarter(UsState::Alaska))
    {
        println!("{desc}");
    }
}
```

Trong ví dụ này, chúng ta đã định nghĩa phương thức:

```
fn existed_in(&self, year: u16) -> bool
```

Phương thức nhận vào một năm kiểu `u16` và trả về giá trị Boolean.

Bên trong phương thức, chúng ta sử dụng `match` để xác định bang đang được kiểm tra:

```
match self {
    UsState::Alabama => year >= 1819,
    UsState::Alaska => year >= 1959,
}
```

Ví dụ:

- Alabama được thành lập vào năm 1819. Nếu năm kiểm tra lớn hơn hoặc bằng 1819, kết quả là `true`.
- Alaska được thành lập vào năm 1959. Nếu năm kiểm tra lớn hơn hoặc bằng 1959, kết quả là `true`.

Tiếp theo, hàm `describe_state_quarter` nhận một giá trị `Coin` và trả về `Option<String>`.

```
fn describe_state_quarter(coin: Coin) -> Option<String>
```

Hàm này sử dụng `if let` để kiểm tra xem đồng xu có thuộc biến thể `Quarter` hay không:

```
if let Coin::Quarter(state) = coin {
```

Nếu đúng, biến `state` sẽ nhận giá trị bang được lưu bên trong biến thể `Quarter`.

Sau đó, chương trình kiểm tra xem bang đó đã tồn tại vào năm 1900 hay chưa:

```
if state.existed_in(1900) {
    Some(format!(
        "{state:?} is pretty old, for America!"
    ))
} else {
    Some(format!(
        "{state:?} is relatively new."
    ))
}
```

- Nếu bang đã tồn tại vào năm 1900, trả về thông báo rằng bang đó khá lâu đời đối với nước Mỹ.
- Nếu chưa tồn tại vào năm 1900, trả về thông báo rằng bang đó tương đối mới.

Nếu đồng xu không phải Quarter, chương trình trả về:

```
None
```

Cuối cùng, trong hàm `main`, chúng ta gọi:

```
if let Some(desc) =
    describe_state_quarter(Coin::Quarter(UsState::Alaska))
{
    println!("{desc}");
}
```

Nếu hàm trả về `Some(desc)`, chương trình sẽ lấy nội dung chuỗi bên trong và in ra màn hình.

### **Vấn đề của cách viết trên**

Cách triển khai này hoạt động chính xác, nhưng nó đã đẩy phần lớn logic xử lý vào bên trong khối `if let`.

Nếu công việc cần thực hiện phức tạp hơn, chúng ta có thể gặp khó khăn khi theo dõi mối liên hệ giữa các nhánh xử lý ở cấp cao nhất.

Chúng ta cũng có thể tận dụng đặc điểm rằng các biểu thức trong Rust đều tạo ra một giá trị.

Nhờ đó, chúng ta có thể sử dụng `if let` để lấy giá trị `state`, hoặc kết thúc hàm ngay lập tức nếu không lấy được giá trị đó.

Chúng ta cũng có thể thực hiện cách tương tự bằng `match`.

**Ví dụ 6-8: Sử dụng&#x20;**`if let`**&#x20;để lấy giá trị hoặc kết thúc hàm sớm**

```
#[derive(Debug)]
enum UsState {
    Alabama,
    Alaska,
    // --snip--
}

impl UsState {
    fn existed_in(&self, year: u16) -> bool {
        match self {
            UsState::Alabama => year >= 1819,
            UsState::Alaska => year >= 1959,
            // --snip--
        }
    }
}

enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}

fn describe_state_quarter(coin: Coin) -> Option<String> {
    let state = if let Coin::Quarter(state) = coin {
        state
    } else {
        return None;
    };

    if state.existed_in(1900) {
        Some(format!(
            "{state:?} is pretty old, for America!"
        ))
    } else {
        Some(format!(
            "{state:?} is relatively new."
        ))
    }
}

fn main() {
    if let Some(desc) =
        describe_state_quarter(Coin::Quarter(UsState::Alaska))
    {
        println!("{desc}");
    }
}
```

Hãy chú ý đoạn code:

```
let state = if let Coin::Quarter(state) = coin {
    state
} else {
    return None;
};
```

Logic hoạt động như sau:

**Trường hợp 1:&#x20;**`coin`**&#x20;là Quarter**

```
if let Coin::Quarter(state) = coin {
    state
}
```

Giá trị `state` bên trong biến thể `Quarter` được lấy ra và gán cho biến `state` ở bên ngoài.

**Trường hợp 2:&#x20;**`coin`**&#x20;không phải Quarter**

```
else {
    return None;
}
```

Hàm lập tức trả về `None` và kết thúc.

Nhờ cách viết này, sau khi lấy được `state`, chúng ta có thể tiếp tục xử lý ở bên ngoài khối `if let`:

```
if state.existed_in(1900) {
    // ...
}
```

Cách triển khai này giúp tách biệt việc kiểm tra điều kiện với logic xử lý chính.

Tuy nhiên, cách viết này vẫn có một điểm hơi khó theo dõi:

- Một nhánh của `if let` tạo ra một giá trị.
- Nhánh còn lại kết thúc toàn bộ hàm.

Để biểu đạt mẫu xử lý phổ biến này một cách rõ ràng hơn, Rust cung cấp cú pháp `let...else`.

### **Sử dụng&#x20;**`let...else`

Cú pháp `let...else` nhận một mẫu ở bên trái và một biểu thức ở bên phải, tương tự như `if let`.

Tuy nhiên, nó không có nhánh `if`, mà chỉ có nhánh `else`.

Cách hoạt động:

- Nếu giá trị khớp với mẫu, dữ liệu được liên kết với biến và biến đó có thể được sử dụng trong phạm vi bên ngoài.
- Nếu giá trị không khớp với mẫu, chương trình chuyển sang nhánh `else`.
- Nhánh `else` bắt buộc phải kết thúc luồng xử lý, chẳng hạn bằng cách trả về từ hàm (`return`).

Hãy xem Ví dụ 6-9 để thấy cách viết ở Ví dụ 6-8 được đơn giản hóa bằng `let...else`.

**Ví dụ 6-9: Sử dụng&#x20;**`let...else`**&#x20;để làm rõ luồng xử lý trong hàm**

```
#[derive(Debug)]
enum UsState {
    Alabama,
    Alaska,
    // --snip--
}

impl UsState {
    fn existed_in(&self, year: u16) -> bool {
        match self {
            UsState::Alabama => year >= 1819,
            UsState::Alaska => year >= 1959,
            // --snip--
        }
    }
}

enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}

fn describe_state_quarter(coin: Coin) -> Option<String> {
    let Coin::Quarter(state) = coin else {
        return None;
    };

    if state.existed_in(1900) {
        Some(format!(
            "{state:?} is pretty old, for America!"
        ))
    } else {
        Some(format!(
            "{state:?} is relatively new."
        ))
    }
}

fn main() {
    if let Some(desc) =
        describe_state_quarter(Coin::Quarter(UsState::Alaska))
    {
        println!("{desc}");
    }
}
```

Hãy chú ý phần quan trọng nhất:

```
let Coin::Quarter(state) = coin else {
    return None;
};
```

Có thể hiểu đoạn code này như sau:

1. Kiểm tra xem `coin` có phải là `Coin::Quarter(state)` hay không.
2. Nếu đúng, lấy giá trị bên trong và gán cho biến `state`.
3. Nếu không đúng, thực hiện `return None` để kết thúc hàm.

Sau khi đoạn code này thực thi thành công, chúng ta có thể sử dụng biến `state` trực tiếp ở những dòng code phía dưới.

Ví dụ:

```
if state.existed_in(1900) {
    // ...
}
```

Điều này khác với `if let` thông thường: biến được tạo ra từ mẫu của `let...else` có thể được sử dụng trong phạm vi bên ngoài câu lệnh đó.

Lưu ý rằng nhánh `else` phải có hành động chuyển luồng điều khiển ra khỏi phạm vi hiện tại. Ví dụ, `return`, `break` hoặc `continue` trong ngữ cảnh phù hợp.

Nhờ vậy, chúng ta không cần tạo thêm một khối `else` chỉ để xử lý trường hợp không khớp.

Cách viết này giúp phần thân chính của hàm luôn đi theo luồng xử lý thuận lợi (*happy path*), thay vì phải chia thành những nhánh điều khiển khác biệt đáng kể như cách viết `if let` trước đó.

Nếu chương trình của bạn có logic quá dài dòng khi sử dụng `match`, hãy nhớ rằng `if let` và `let...else` cũng là những công cụ hữu ích mà Rust cung cấp.

## **6.4. Tổng kết chương (Summary)**

Chúng ta đã tìm hiểu cách sử dụng enum để tạo ra những kiểu dữ liệu tùy chỉnh (custom types), trong đó mỗi giá trị chỉ có thể thuộc một trong số những biến thể đã được liệt kê.

Chúng ta cũng đã tìm hiểu cách kiểu `Option<T>` trong thư viện chuẩn giúp tận dụng hệ thống kiểu dữ liệu của Rust để ngăn ngừa lỗi.

Khi các giá trị enum chứa dữ liệu bên trong, bạn có thể sử dụng `match` hoặc `if let` để trích xuất và sử dụng những giá trị đó, tùy thuộc vào số lượng trường hợp mà bạn cần xử lý.

Đến đây, các chương trình Rust của bạn đã có thể biểu diễn những khái niệm thuộc lĩnh vực cụ thể của ứng dụng bằng cách sử dụng `struct` và `enum`.

Việc tạo các kiểu dữ liệu tùy chỉnh để sử dụng trong API giúp đảm bảo an toàn kiểu dữ liệu (type safety): trình biên dịch sẽ đảm bảo rằng các hàm chỉ nhận những giá trị có kiểu dữ liệu mà chúng yêu cầu.

Để cung cấp một API được tổ chức tốt, dễ sử dụng và chỉ công khai chính xác những gì người dùng cần, tiếp theo chúng ta sẽ tìm hiểu về **Modules (Module) trong Rust**.

## **Tổng kết toàn bộ chương 6**

**Các kiến thức đã học**

**6.1 – Defining an Enum**

Hoàn thành

- Định nghĩa enum và các variant.
- Enum chứa dữ liệu.
- Phương thức cho enum.
- `Option<T>`, `Some` và `None`.

  **6.2 – The&#x20;**`match`**&#x20;Control Flow Construct**

  Hoàn thành
- Đối sánh mẫu với `match`.
- Trích xuất dữ liệu từ enum.
- Exhaustive matching.
- Catch-all và `_`.

  **6.3 – Concise Control Flow**

  Hoàn thành
- `if let`.
- `if let` kết hợp `else`.
- `let...else`.

  **6.4 – Summary**

  Hoàn thành

### **So sánh các cấu trúc điều khiển**

| Cấu trúc          | Công dụng                                   |
| ----------------- | ------------------------------------------- |
| `match`           | Xử lý nhiều trường hợp, kiểm tra đầy đủ     |
| `if let`          | Chỉ quan tâm một mẫu cụ thể                 |
| `if let ... else` | Xử lý mẫu cụ thể và trường hợp còn lại      |
| `let...else`      | Lấy giá trị hoặc thoát sớm khỏi luồng xử lý |

**Lưu ý kỹ thuật:** `let...else` là cú pháp Rust hiện đại, được giới thiệu từ Rust 1.65. Nó khác với `if let` và có quy tắc riêng về phạm vi biến cũng như nhánh `else`.

Nguồn: [Chapter 6.3 – Concise Control Flow with if let and let...else (Rust Book)](https://doc.rust-lang.org/stable/book/ch06-03-if-let.html?utm_source=chatgpt.com).

**Chương tiếp theo: Chapter 7 – Managing Growing Projects with Packages, Crates, and Modules.**

Chương 7 sẽ giải thích cách tổ chức một dự án Rust khi số lượng file, module và thành phần trong ứng dụng ngày càng tăng.
---

# **Chương 7: Quản lý các dự án đang phát triển với Packages, Crates và Modules**

*Managing Growing Projects with Packages, Crates, and Modules*

Chương này giải thích cách tổ chức code Rust khi dự án ngày càng lớn. Khi chương trình có nhiều chức năng, việc đặt tất cả code trong một file sẽ khiến dự án khó đọc, khó bảo trì và khó tái sử dụng.

Rust cung cấp một hệ thống tổ chức code gồm ba khái niệm quan trọng:

- **Packages (Gói):** Dùng để quản lý một hoặc nhiều Crates.
- **Crates:** Đơn vị biên dịch trong Rust.
- **Modules (Module):** Dùng để tổ chức và kiểm soát phạm vi truy cập của code.

Ngoài ra, chương này còn trình bày cách sử dụng `use` để đưa đường dẫn vào phạm vi hiện tại và cách công khai API bằng `pub`.

## **Mục tiêu của chương**

Sau khi hoàn thành chương này, bạn sẽ hiểu:

1. Packages và Crates là gì.
2. Cách định nghĩa Modules để kiểm soát phạm vi và quyền riêng tư.
3. Cách sử dụng đường dẫn (Path) để tham chiếu đến các mục trong hệ thống module.
4. Cách đưa đường dẫn vào phạm vi bằng từ khóa `use`.
5. Cách chia module thành nhiều file để tổ chức dự án.

## **7.1. Packages và Crates**

Hai thành phần đầu tiên trong hệ thống module mà chúng ta sẽ tìm hiểu là **Packages** và **Crates**.

### **Crates**

Một *crate* là đơn vị code nhỏ nhất mà trình biên dịch Rust (`rustc`) xử lý tại một thời điểm.

Ngay cả khi bạn chạy `rustc` thay vì `cargo` và truyền vào một file mã nguồn duy nhất (như chúng ta đã làm trong phần *Viết và chạy chương trình Rust* ở Chương 1), trình biên dịch vẫn xem file đó là một crate.

Crates có thể chứa các module. Những module này cũng có thể được định nghĩa trong các file khác và được biên dịch cùng với crate đó. Chúng ta sẽ tìm hiểu cách thực hiện trong những phần tiếp theo.

Crate có hai loại:

**1. Binary Crate (Crate thực thi)**

Binary crate là chương trình có thể được biên dịch thành một file thực thi để chạy, chẳng hạn như:

- Chương trình dòng lệnh (Command-line program).
- Máy chủ (Server).

Mỗi binary crate phải có một hàm tên là `main`, xác định những gì sẽ xảy ra khi chương trình được chạy.

Tất cả các crate mà chúng ta đã tạo từ đầu sách đến nay đều là binary crate.

**2. Library Crate (Crate thư viện)**

Library crate không có hàm `main` và không được biên dịch thành một chương trình thực thi.

Thay vào đó, chúng định nghĩa các chức năng nhằm mục đích được chia sẻ và sử dụng trong nhiều dự án khác nhau.

Ví dụ: crate `rand` mà chúng ta đã sử dụng ở Chương 2 cung cấp các chức năng tạo số ngẫu nhiên.

Trong phần lớn trường hợp, khi các lập trình viên Rust (Rustaceans) nói đến từ *crate*, họ thường muốn nói đến library crate. Họ cũng thường sử dụng từ *crate* thay thế cho khái niệm *library* (thư viện) trong lập trình nói chung.

### **Crate Root (File gốc của Crate)**

Crate root là file mã nguồn mà trình biên dịch Rust bắt đầu đọc khi biên dịch một crate.

File này cũng tạo thành module gốc (root module) trong cấu trúc module của crate.

Chúng ta sẽ tìm hiểu chi tiết về module trong phần **Định nghĩa Modules để kiểm soát Scope và Privacy**.

### **Packages**

Một *package* là một tập hợp gồm một hoặc nhiều crate, cung cấp một nhóm chức năng nhất định.

Một package chứa file `Cargo.toml`, trong đó mô tả cách xây dựng (build) các crate thuộc package đó.

Thực tế, Cargo cũng là một package chứa:

- Một binary crate dành cho công cụ dòng lệnh mà bạn đang sử dụng để xây dựng code.
- Một library crate chứa các chức năng mà binary crate phụ thuộc vào.

Các dự án khác cũng có thể phụ thuộc vào library crate của Cargo để sử dụng lại logic mà công cụ dòng lệnh Cargo đang sử dụng.

**Mối quan hệ giữa Package và Crate:**

- Một package có thể chứa bao nhiêu binary crate tùy ý.
- Một package chỉ được chứa tối đa một library crate.
- Một package phải chứa ít nhất một crate, có thể là library crate hoặc binary crate.

### **Tạo một Package**

Hãy cùng tìm hiểu điều gì xảy ra khi chúng ta tạo một package.

Đầu tiên, chạy lệnh sau:

```
cargo new my-project
```

Kết quả:

```
$ cargo new my-project
     Created binary (application) `my-project` package

$ ls my-project
Cargo.toml
src

$ ls my-project/src
main.rs
```

Sau khi chạy `cargo new my-project`, chúng ta sử dụng lệnh `ls` để xem những gì Cargo đã tạo.

Trong thư mục dự án có:

- File `Cargo.toml`: Đây là file cấu hình của package.
- Thư mục `src`: Chứa mã nguồn của dự án.
- File `src/main.rs`: File mã nguồn chính.

Hãy mở file `Cargo.toml` bằng trình soạn thảo code. Bạn sẽ nhận thấy file này không đề cập trực tiếp đến `src/main.rs`.

Điều này là do Cargo tuân theo một quy ước mặc định:

- Nếu package có file `src/main.rs`, Cargo xem đây là crate root của một binary crate có cùng tên với package.
- Tương tự, nếu thư mục package có file `src/lib.rs`, Cargo hiểu rằng package chứa một library crate có cùng tên với package và `src/lib.rs` là crate root của library crate đó.

Cargo sẽ truyền các file crate root này cho `rustc` để biên dịch thành thư viện hoặc chương trình thực thi.

Trong ví dụ trên, package chỉ chứa `src/main.rs`. Điều đó có nghĩa là package chỉ chứa một binary crate có tên `my-project`.

Nếu package chứa cả `src/main.rs` và `src/lib.rs`, nó sẽ có hai crate:

1. Một binary crate.
2. Một library crate.

Cả hai đều có tên giống với package.

Ngoài ra, một package có thể chứa nhiều binary crate bằng cách đặt các file mã nguồn trong thư mục `src/bin`.

Mỗi file trong thư mục này sẽ được xem là một binary crate riêng biệt.

### **Tổng kết phần Packages và Crates**

| Khái niệm     | Ý nghĩa                                                    |
| ------------- | ---------------------------------------------------------- |
| Crate         | Đơn vị code nhỏ nhất mà Rust compiler biên dịch            |
| Binary Crate  | Crate tạo ra chương trình thực thi, bắt buộc có hàm `main` |
| Library Crate | Crate cung cấp chức năng để các dự án khác sử dụng         |
| Crate Root    | File bắt đầu quá trình biên dịch crate                     |
| Package       | Tập hợp một hoặc nhiều crate, được quản lý bởi Cargo       |

## **7.2. Định nghĩa Modules để kiểm soát Scope và Privacy**

*Defining Modules to Control Scope and Privacy*

Trong phần này, chúng ta sẽ tìm hiểu về Modules và các thành phần khác của hệ thống module, bao gồm:

- **Paths:** Cho phép chúng ta đặt tên và tham chiếu đến các thành phần trong chương trình.
- **Từ khóa&#x20;**`use`**:** Đưa một đường dẫn vào phạm vi hiện tại để có thể sử dụng dễ dàng hơn.
- **Từ khóa&#x20;**`pub`**:** Cho phép công khai các thành phần để code bên ngoài có thể truy cập.
- **Từ khóa&#x20;**`as`**:** Đặt tên thay thế cho một thành phần.
- **External Packages:** Sử dụng các package bên ngoài.
- **Glob Operator:** Đưa tất cả các thành phần công khai từ một phạm vi vào phạm vi hiện tại.

Modules cho phép chúng ta tổ chức code bên trong một crate nhằm giúp chương trình dễ đọc và dễ tái sử dụng hơn.

Modules cũng cho phép chúng ta kiểm soát tính riêng tư (privacy) của các thành phần trong chương trình.

Theo mặc định, code bên trong một module là riêng tư (private).

Các thành phần private được xem là chi tiết triển khai nội bộ (implementation details), không thể được truy cập trực tiếp từ bên ngoài module.

Chúng ta có thể lựa chọn công khai module và các thành phần bên trong bằng cách sử dụng từ khóa `pub`. Điều này cho phép code bên ngoài truy cập và sử dụng chúng.

### **Ví dụ: Xây dựng thư viện quản lý nhà hàng**

Hãy cùng viết một library crate cung cấp các chức năng liên quan đến hoạt động của một nhà hàng.

Trong ví dụ này, chúng ta sẽ định nghĩa chữ ký hàm (function signatures) nhưng chưa triển khai nội dung bên trong các hàm.

Mục đích là tập trung vào cách tổ chức code thay vì cách triển khai chức năng của nhà hàng.

Trong ngành nhà hàng, các khu vực thường được chia thành hai nhóm:

- **Front of House:** Khu vực phục vụ khách hàng, chẳng hạn như quầy tiếp đón và khu vực ăn uống.
- **Back of House:** Khu vực hoạt động nội bộ, chẳng hạn như nhà bếp.

Chúng ta có thể biểu diễn các khu vực này bằng Modules trong Rust.

Ví dụ:

```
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

**Giải thích:**

- `mod front_of_house`: Định nghĩa module quản lý các hoạt động phía trước nhà hàng.
- `mod hosting`: Module quản lý hoạt động tiếp đón và sắp xếp chỗ ngồi.
- `mod serving`: Module quản lý hoạt động phục vụ khách hàng.
- `fn add_to_waitlist()`: Hàm thêm khách hàng vào danh sách chờ.
- `fn seat_at_table()`: Hàm sắp xếp chỗ ngồi cho khách.
- `fn take_order()`: Hàm tiếp nhận đơn gọi món.
- `fn serve_order()`: Hàm phục vụ món ăn.
- `fn take_payment()`: Hàm nhận thanh toán.

Phần thân của module được đặt bên trong cặp dấu ngoặc nhọn `{}`.

Bên trong một module, chúng ta có thể định nghĩa các module khác. Ví dụ trên có hai module con là `hosting` và `serving`.

Ngoài ra, module còn có thể chứa các thành phần khác như:

- Struct.
- Enum.
- Constant.
- Trait.
- Function.

Bằng cách sử dụng modules, chúng ta có thể nhóm những định nghĩa có liên quan với nhau và đặt tên cho nhóm đó.

Những lập trình viên sử dụng code có thể tìm kiếm chức năng thông qua các nhóm module thay vì phải đọc toàn bộ các định nghĩa trong chương trình. Điều này giúp việc tìm kiếm những thành phần cần thiết trở nên dễ dàng hơn.

Khi lập trình viên bổ sung chức năng mới, họ cũng dễ dàng xác định vị trí thích hợp để đặt code, giúp chương trình luôn được tổ chức một cách rõ ràng.

### **Module Tree (Cây Module)**

Trước đó, chúng ta đã đề cập rằng `src/main.rs` và `src/lib.rs` được gọi là *crate roots*.

Lý do chúng có tên như vậy là vì nội dung của một trong hai file này tạo thành một module có tên là `crate` ở cấp cao nhất trong cấu trúc module của crate.

Cấu trúc này được gọi là **Module Tree (Cây Module)**.

Với ví dụ nhà hàng ở trên, cây module có dạng:

```
crate
└── front_of_house
    ├── hosting
    └── serving
```

Trong đó:

- `crate` là module gốc.
- `front_of_house` là module con của `crate`.
- `hosting` và `serving` là các module con của `front_of_house`.

Cây module giúp chúng ta hình dung mối quan hệ cha - con giữa các module trong chương trình Rust.

**Nguồn tài liệu:** [The Rust Programming Language – Chapter 7](https://doc.rust-lang.org/book/ch07-00-managing-growing-projects-with-packages-crates-and-modules.html?highlight=import+module\&utm_source=chatgpt.com).

**Tiến độ dịch:** Đã dịch phần mở đầu, 7.1 và phần đầu 7.2.

Các phần tiếp theo của chương 7:

1. Module Cheat Sheet.
2. Paths để tham chiếu đến thành phần trong Module Tree.
3. Công khai đường dẫn bằng `pub`.
4. Sử dụng `super` để bắt đầu đường dẫn tương đối.
5. Công khai Structs và Enums.
6. Đưa Paths vào phạm vi bằng `use`.
7. Đặt tên thay thế bằng `as`.
8. Tái xuất tên bằng `pub use`.
9. Sử dụng External Packages.
10. Nested Paths và Glob Operator.
11. Tách Modules thành nhiều file.
12. Tổng kết chương.

Tôi sẽ giữ nguyên thứ tự, ví dụ code và giải thích kỹ thuật của sách gốc trong các phần tiếp theo.
# **Chương 7 (Tiếp theo): Quản lý các dự án đang phát triển với Packages, Crates và Modules**

## **7.3. Paths để tham chiếu đến các thành phần trong Module Tree**

*Paths for Referring to an Item in the Module Tree*

Để cho Rust biết vị trí của một thành phần (item) trong cây module, chúng ta sử dụng **Path (đường dẫn)**, tương tự như cách sử dụng đường dẫn khi điều hướng trong hệ thống file.

Để gọi một hàm, chúng ta cần biết đường dẫn của hàm đó.

Có hai loại đường dẫn:

**1. Absolute Path (Đường dẫn tuyệt đối)**

Đường dẫn tuyệt đối là đường dẫn đầy đủ, bắt đầu từ crate root.

- Đối với code thuộc một crate bên ngoài (external crate), đường dẫn tuyệt đối bắt đầu bằng tên crate.
- Đối với code thuộc crate hiện tại, đường dẫn tuyệt đối bắt đầu bằng từ khóa `crate`.

**2. Relative Path (Đường dẫn tương đối)**

Đường dẫn tương đối bắt đầu từ module hiện tại và sử dụng một trong các thành phần sau:

- `self`
- `super`
- Tên một thành phần nằm trong module hiện tại.

Cả đường dẫn tuyệt đối và tương đối đều có một hoặc nhiều định danh (identifier), được phân tách bằng hai dấu hai chấm `::`.

### **Ví dụ: Gọi hàm bằng đường dẫn tuyệt đối và tương đối**

Quay lại ví dụ ở Listing 7-1, giả sử chúng ta muốn gọi hàm `add_to_waitlist`.

Nói cách khác, chúng ta cần xác định đường dẫn đến hàm `add_to_waitlist`.

Trong ví dụ sau, chúng ta sử dụng hàm mới `eat_at_restaurant`, được định nghĩa tại crate root, để gọi hàm `add_to_waitlist` theo hai cách.

Lưu ý: Các đường dẫn trong ví dụ đều chính xác, nhưng code vẫn còn một vấn đề khác khiến nó chưa thể biên dịch. Chúng ta sẽ giải thích vấn đề này ngay sau đây.

Hàm `eat_at_restaurant` thuộc public API của library crate, vì vậy chúng ta đánh dấu nó bằng từ khóa `pub`.

**File:&#x20;**`src/lib.rs`

```
mod front_of_house {
    mod hosting {
        fn add_to_waitlist() {}
    }
}

pub fn eat_at_restaurant() {
    // Đường dẫn tuyệt đối
    crate::front_of_house::hosting::add_to_waitlist();

    // Đường dẫn tương đối
    front_of_house::hosting::add_to_waitlist();
}
```

Listing 7-3: Gọi hàm add_to_waitlist bằng đường dẫn tuyệt đối và tương đối.

Lần đầu tiên gọi hàm `add_to_waitlist` trong `eat_at_restaurant`, chúng ta sử dụng đường dẫn tuyệt đối.

Hàm `add_to_waitlist` được định nghĩa trong cùng crate với hàm `eat_at_restaurant`. Vì vậy, chúng ta có thể sử dụng từ khóa `crate` để bắt đầu đường dẫn tuyệt đối.

Sau đó, chúng ta lần lượt đi qua từng module cho đến khi tìm được hàm `add_to_waitlist`.

Bạn có thể hình dung cấu trúc này giống như một hệ thống file có cùng cấu trúc. Chúng ta sẽ chỉ định đường dẫn:

```
/front_of_house/hosting/add_to_waitlist
```

Để chạy chương trình `add_to_waitlist`.

Việc sử dụng tên `crate` để bắt đầu từ crate root tương tự như việc sử dụng dấu `/` để bắt đầu từ thư mục gốc của hệ thống file trong terminal.

Lần thứ hai gọi hàm `add_to_waitlist` trong `eat_at_restaurant`, chúng ta sử dụng đường dẫn tương đối.

Đường dẫn bắt đầu bằng `front_of_house`, tên module được định nghĩa ở cùng cấp trong cây module với `eat_at_restaurant`.

Đường dẫn tương ứng trong hệ thống file sẽ là:

```
front_of_house/hosting/add_to_waitlist
```

Việc bắt đầu bằng tên một module có nghĩa là chúng ta đang sử dụng đường dẫn tương đối.

### **Nên sử dụng đường dẫn tuyệt đối hay tương đối?**

Việc lựa chọn đường dẫn tuyệt đối hay tương đối phụ thuộc vào dự án của bạn.

Cụ thể, lựa chọn này phụ thuộc vào việc bạn có khả năng di chuyển phần định nghĩa thành phần (item definition) độc lập với code sử dụng thành phần đó hay không.

Ví dụ:

Nếu chúng ta di chuyển cả module `front_of_house` và hàm `eat_at_restaurant` vào một module mới có tên `customer_experience`:

- Đường dẫn tuyệt đối đến `add_to_waitlist` cần được cập nhật.
- Đường dẫn tương đối vẫn hợp lệ.

Tuy nhiên, nếu chúng ta chỉ di chuyển riêng hàm `eat_at_restaurant` sang một module mới có tên `dining`:

- Đường dẫn tuyệt đối đến `add_to_waitlist` vẫn giữ nguyên.
- Đường dẫn tương đối cần được cập nhật.

Nhìn chung, chúng ta ưu tiên sử dụng đường dẫn tuyệt đối vì khả năng cao chúng ta sẽ muốn di chuyển phần định nghĩa code và phần gọi thành phần đó một cách độc lập với nhau.

### **Quyền riêng tư của Module (Module Privacy)**

Hãy thử biên dịch Listing 7-3 để xem tại sao code chưa thể biên dịch thành công.

Chạy lệnh:

```
cargo build
```

Kết quả lỗi:

```
error[E0603]: module `hosting` is private

crate::front_of_house::hosting::add_to_waitlist();
                           ^^^^^^^
                           private module

error[E0603]: module `hosting` is private

front_of_house::hosting::add_to_waitlist();
               ^^^^^^^
               private module
```

Thông báo lỗi cho biết module `hosting` là private (riêng tư).

Nói cách khác, chúng ta đã xác định đúng đường dẫn đến module `hosting` và hàm `add_to_waitlist`, nhưng Rust không cho phép sử dụng chúng vì code không có quyền truy cập vào các thành phần private.

Trong Rust, tất cả các thành phần sau mặc định đều là private đối với module cha:

- Functions (Hàm).
- Methods (Phương thức).
- Structs.
- Enums.
- Modules.
- Constants (Hằng số).

Nếu muốn một thành phần như hàm hoặc struct là private, chúng ta đặt nó bên trong một module.

Các thành phần trong module cha không thể sử dụng những thành phần private bên trong module con.

Tuy nhiên, các thành phần trong module con có thể sử dụng những thành phần thuộc các module tổ tiên (ancestor modules) của chúng.

Lý do là vì module con đóng vai trò như một vùng chứa, che giấu các chi tiết triển khai nội bộ. Tuy nhiên, module con vẫn có thể nhìn thấy ngữ cảnh nơi nó được định nghĩa.

Hãy tiếp tục sử dụng ví dụ nhà hàng:

Quy tắc quyền riêng tư của Rust tương tự như khu vực văn phòng nội bộ của một nhà hàng:

- Khách hàng không được phép biết hoặc truy cập những hoạt động diễn ra bên trong văn phòng.
- Người quản lý văn phòng có thể nhìn thấy và thực hiện mọi hoạt động trong nhà hàng mà họ quản lý.

Rust thiết kế hệ thống module theo cách này để việc che giấu các chi tiết triển khai nội bộ trở thành hành vi mặc định.

Nhờ đó, chúng ta biết được những phần code nội bộ nào có thể thay đổi mà không làm ảnh hưởng đến code bên ngoài.

Tuy nhiên, Rust vẫn cung cấp cách để công khai các thành phần bên trong module con cho các module tổ tiên bằng cách sử dụng từ khóa `pub`.

## **7.4. Công khai các đường dẫn bằng từ khóa&#x20;**`pub`

*Exposing Paths with the `pub` Keyword*

Quay lại lỗi trong Listing 7-4: module `hosting` đang ở trạng thái private.

Chúng ta muốn hàm `eat_at_restaurant` trong module cha có thể truy cập hàm `add_to_waitlist` trong module con.

Để thực hiện điều đó, chúng ta thêm từ khóa `pub` trước khai báo module `hosting`.

**File:&#x20;**`src/lib.rs`

```
mod front_of_house {
    pub mod hosting {
        fn add_to_waitlist() {}
    }
}

// -- snip --

pub fn eat_at_restaurant() {
    // Đường dẫn tuyệt đối
    crate::front_of_house::hosting::add_to_waitlist();

    // Đường dẫn tương đối
    front_of_house::hosting::add_to_waitlist();
}
```

Listing 7-5: Khai báo module hosting là pub để sử dụng từ eat_at_restaurant.

Đáng tiếc, code trong Listing 7-5 vẫn gây ra lỗi biên dịch.

Lỗi cho biết:

```
error[E0603]: function `add_to_waitlist` is private

crate::front_of_house::hosting::add_to_waitlist();
                                    ^^^^^^^^^^^^^^^
                                    private function
```

Điều gì đã xảy ra?

Việc thêm từ khóa `pub` trước `mod hosting` khiến module `hosting` trở thành public.

Với thay đổi này, nếu chúng ta có thể truy cập `front_of_house`, chúng ta cũng có thể truy cập `hosting`.

Tuy nhiên, nội dung bên trong `hosting` vẫn là private.

**Việc công khai một module không đồng nghĩa với việc công khai tất cả nội dung bên trong module đó.**

Từ khóa `pub` đặt trước một module chỉ cho phép code trong các module tổ tiên tham chiếu đến module đó, chứ không tự động cho phép truy cập các thành phần bên trong nó.

Vì module đóng vai trò như một vùng chứa, chỉ công khai module là chưa đủ. Chúng ta cần tiếp tục lựa chọn những thành phần bên trong module muốn công khai.

Các lỗi trong Listing 7-6 cho biết hàm `add_to_waitlist` đang là private.

Quy tắc quyền riêng tư không chỉ áp dụng cho module mà còn áp dụng cho:

- Structs.
- Enums.
- Functions.
- Methods.

Vì vậy, chúng ta cần thêm từ khóa `pub` trước định nghĩa hàm `add_to_waitlist`.

**File:&#x20;**`src/lib.rs`

```
mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

// -- snip --

pub fn eat_at_restaurant() {
    // Đường dẫn tuyệt đối
    crate::front_of_house::hosting::add_to_waitlist();

    // Đường dẫn tương đối
    front_of_house::hosting::add_to_waitlist();
}
```

Listing 7-7: Thêm pub vào module hosting và hàm add_to_waitlist để có thể gọi hàm từ eat_at_restaurant.

Bây giờ code có thể biên dịch thành công!

Để hiểu tại sao việc thêm từ khóa `pub` cho phép chúng ta sử dụng các đường dẫn trong `eat_at_restaurant`, hãy xem xét từng loại đường dẫn và các quy tắc quyền riêng tư.

**Đối với đường dẫn tuyệt đối:**

Chúng ta bắt đầu bằng `crate`, tức module gốc của cây module trong crate.

Module `front_of_house` được định nghĩa trong crate root.

Mặc dù `front_of_house` không được khai báo là public, chúng ta vẫn có thể tham chiếu đến nó từ `eat_at_restaurant`.

Lý do là vì hàm `eat_at_restaurant` được định nghĩa trong cùng module với `front_of_house`. Nói cách khác, hai thành phần này là các thành phần ngang hàng (siblings).

Tiếp theo, chúng ta truy cập module `hosting`, vốn đã được đánh dấu bằng `pub`.

Chúng ta có thể truy cập module cha của `hosting`, do đó có thể truy cập `hosting`.

Cuối cùng, hàm `add_to_waitlist` cũng được đánh dấu bằng `pub`, và chúng ta có thể truy cập module cha của hàm này.

Vì vậy, lời gọi hàm hoạt động chính xác!

**Đối với đường dẫn tương đối:**

Logic tương tự như đường dẫn tuyệt đối, chỉ khác ở bước đầu tiên.

Thay vì bắt đầu từ crate root, đường dẫn bắt đầu từ `front_of_house`.

Module `front_of_house` được định nghĩa trong cùng module với `eat_at_restaurant`, vì vậy đường dẫn tương đối bắt đầu từ module chứa `eat_at_restaurant` là hợp lệ.

Sau đó, vì cả `hosting` và `add_to_waitlist` đều được đánh dấu bằng `pub`, các phần còn lại của đường dẫn cũng hợp lệ.

Do đó, lời gọi hàm này hoạt động chính xác!

### **Public API của Library Crate**

Nếu bạn dự định chia sẻ library crate để các dự án khác có thể sử dụng code của mình, thì public API chính là hợp đồng giữa bạn và những người sử dụng crate.

Public API xác định cách người dùng có thể tương tác với code của bạn.

Có rất nhiều vấn đề cần cân nhắc khi quản lý những thay đổi đối với public API để giúp các dự án khác dễ dàng phụ thuộc vào crate của bạn.

Những vấn đề này nằm ngoài phạm vi của cuốn sách.

Nếu quan tâm, bạn có thể tham khảo tài liệu [Rust API Guidelines](https://rust-lang.github.io/api-guidelines/?utm_source=chatgpt.com).

### **Thực hành tốt: Package chứa cả Binary Crate và Library Crate**

Chúng ta đã đề cập rằng một package có thể chứa đồng thời:

- `src/main.rs`: Crate root của binary crate.
- `src/lib.rs`: Crate root của library crate.

Theo mặc định, cả hai crate đều có tên giống với package.

Thông thường, những package được tổ chức theo mô hình này chỉ chứa lượng code vừa đủ trong binary crate để khởi chạy chương trình thực thi, sau đó gọi các chức năng được định nghĩa trong library crate.

Cách tổ chức này cho phép các dự án khác tận dụng được nhiều chức năng nhất mà package cung cấp, bởi vì code trong library crate có thể được chia sẻ và tái sử dụng.

Cây module nên được định nghĩa trong `src/lib.rs`.

Sau đó, binary crate có thể sử dụng các thành phần public bằng cách bắt đầu đường dẫn với tên package.

Binary crate trở thành một đối tượng sử dụng library crate, tương tự như cách một crate hoàn toàn bên ngoài sử dụng library crate đó.

Điều này có nghĩa là binary crate chỉ có thể sử dụng public API của library crate.

Cách tổ chức này cũng giúp bạn thiết kế một API tốt hơn, bởi vì bạn không chỉ là người viết thư viện mà còn đóng vai trò như một khách hàng sử dụng chính thư viện đó!

Trong Chương 12, chúng ta sẽ thực hành cách tổ chức này bằng một chương trình dòng lệnh (Command-line program) chứa cả binary crate và library crate.

## **7.5. Bắt đầu đường dẫn tương đối bằng&#x20;**`super`

*Starting Relative Paths with `super`*

Chúng ta có thể tạo đường dẫn tương đối bắt đầu từ module cha thay vì module hiện tại hoặc crate root bằng cách sử dụng từ khóa `super` ở đầu đường dẫn.

Cách sử dụng này tương tự như cú pháp `..` trong đường dẫn hệ thống file, có nghĩa là di chuyển đến thư mục cha.

Sử dụng `super` cho phép chúng ta tham chiếu đến một thành phần mà chúng ta biết nó nằm trong module cha.

Điều này có thể giúp việc sắp xếp lại cây module trở nên dễ dàng hơn khi module hiện tại có mối liên hệ chặt chẽ với module cha, nhưng module cha có thể được di chuyển đến một vị trí khác trong cây module trong tương lai.

### **Ví dụ: Sử dụng&#x20;**`super`**&#x20;trong nhà hàng**

Hãy xem Listing 7-8.

Ví dụ mô phỏng tình huống đầu bếp sửa một đơn hàng bị sai và trực tiếp mang món ăn đến cho khách hàng.

Hàm `fix_incorrect_order`, được định nghĩa trong module `back_of_house`, gọi hàm `deliver_order` được định nghĩa trong module cha bằng cách sử dụng đường dẫn bắt đầu bằng `super`.

**File:&#x20;**`src/lib.rs`

```
fn deliver_order() {}

mod back_of_house {
    fn fix_incorrect_order() {
        cook_order();
        super::deliver_order();
    }

    fn cook_order() {}
}
```

Listing 7-8: Gọi hàm bằng đường dẫn tương đối bắt đầu với super.

Hàm `fix_incorrect_order` nằm trong module `back_of_house`.

Vì vậy, chúng ta có thể sử dụng `super` để di chuyển lên module cha của `back_of_house`.

Trong trường hợp này, module cha chính là `crate`, tức crate root.

Từ đó, chúng ta tìm kiếm hàm `deliver_order` và tìm thấy nó.

Như vậy, lời gọi hàm thành công!

Chúng ta cho rằng module `back_of_house` và hàm `deliver_order` có khả năng sẽ tiếp tục giữ mối quan hệ hiện tại và được di chuyển cùng nhau nếu quyết định tổ chức lại cây module của crate.

Do đó, chúng ta sử dụng `super` để giảm số vị trí cần cập nhật trong code khi những thành phần này được chuyển sang một module khác trong tương lai.

## **7.6. Công khai Structs và Enums**

*Making Structs and Enums Public*

Chúng ta cũng có thể sử dụng từ khóa `pub` để khai báo Struct và Enum là public.

Tuy nhiên, cách sử dụng `pub` với Struct và Enum có một số điểm khác biệt cần lưu ý.

### **Công khai Struct**

Nếu chúng ta đặt `pub` trước định nghĩa một Struct, bản thân Struct sẽ trở thành public, nhưng các field (trường dữ liệu) bên trong nó vẫn là private.

Chúng ta có thể lựa chọn công khai hoặc giữ private từng field một cách độc lập.

Trong Listing 7-9, chúng ta định nghĩa Struct `back_of_house::Breakfast` là public, với:

- Field `toast` là public.
- Field `seasonal_fruit` là private.

Ví dụ này mô phỏng tình huống trong nhà hàng:

Khách hàng có thể lựa chọn loại bánh mì đi kèm bữa ăn, nhưng đầu bếp sẽ quyết định loại trái cây nào được phục vụ dựa trên mùa vụ và nguyên liệu hiện có.

Các loại trái cây có sẵn thay đổi nhanh chóng, vì vậy khách hàng không thể lựa chọn trái cây hoặc thậm chí biết trước mình sẽ nhận được loại trái cây nào.

**File:&#x20;**`src/lib.rs`

```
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
    // Đặt bữa sáng mùa hè với bánh mì Rye.
    let mut meal = back_of_house::Breakfast::summer("Rye");

    // Thay đổi lựa chọn loại bánh mì.
    meal.toast = String::from("Wheat");

    println!("I'd like {} toast please", meal.toast);

    // Dòng lệnh tiếp theo sẽ không biên dịch nếu bỏ comment.
    // Chúng ta không được phép xem hoặc sửa đổi
    // loại trái cây theo mùa đi kèm bữa ăn.

    // meal.seasonal_fruit = String::from("blueberries");
}
```

Listing 7-9: Struct có một số field public và một số field private.

Vì field `toast` trong Struct `back_of_house::Breakfast` là public, nên trong hàm `eat_at_restaurant`, chúng ta có thể đọc và ghi giá trị của field này bằng cú pháp dấu chấm (`.`).

Tuy nhiên, chúng ta không thể sử dụng field `seasonal_fruit` trong `eat_at_restaurant` vì field này là private.

Bạn có thể thử bỏ comment dòng lệnh thay đổi giá trị `seasonal_fruit` để xem lỗi mà trình biên dịch trả về.

Ngoài ra, hãy chú ý rằng vì `back_of_house::Breakfast` có một field private, Struct này cần cung cấp một hàm associated function public để tạo instance của `Breakfast`.

Trong ví dụ trên, chúng ta đặt tên hàm đó là `summer`.

Nếu `Breakfast` không cung cấp hàm này, chúng ta sẽ không thể tạo một instance của `Breakfast` trong `eat_at_restaurant`.

Lý do là vì chúng ta không thể thiết lập giá trị cho field private `seasonal_fruit` từ bên ngoài module.

### **Công khai Enum**

Ngược lại với Struct, nếu chúng ta khai báo một Enum là public thì tất cả các variant (biến thể) của Enum đó cũng tự động trở thành public.

Chúng ta chỉ cần đặt từ khóa `pub` trước từ khóa `enum`, như trong Listing 7-10.

**File:&#x20;**`src/lib.rs`

```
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

Listing 7-10: Khai báo Enum là public sẽ khiến tất cả các variant của nó cũng public.

Vì chúng ta đã khai báo Enum `Appetizer` là public, nên có thể sử dụng cả hai variant `Soup` và `Salad` trong hàm `eat_at_restaurant`.

Enum sẽ không thực sự hữu ích nếu các variant của nó không được công khai.

Sẽ rất bất tiện nếu phải thêm `pub` trước từng variant của Enum trong mọi trường hợp.

Vì vậy, theo mặc định, các variant của Enum đều là public.

Trong khi đó, Struct thường vẫn hữu ích ngay cả khi các field của nó không được công khai.

Do đó, các field của Struct tuân theo quy tắc chung: mặc định là private, trừ khi được đánh dấu bằng `pub`.

Vẫn còn một tình huống liên quan đến từ khóa `pub` mà chúng ta chưa đề cập đến. Đó là tính năng cuối cùng trong hệ thống module: từ khóa `use`.

Chúng ta sẽ tìm hiểu riêng về `use` trước, sau đó tìm hiểu cách kết hợp `pub` và `use`.

## **7.7. Đưa các đường dẫn vào phạm vi bằng từ khóa&#x20;**`use`

*Bringing Paths into Scope with the `use` Keyword*

Việc phải viết đầy đủ đường dẫn mỗi khi gọi một hàm có thể gây bất tiện và lặp lại nhiều lần.

Trong Listing 7-7, dù chúng ta chọn đường dẫn tuyệt đối hay tương đối để gọi hàm `add_to_waitlist`, mỗi lần muốn gọi hàm này, chúng ta đều phải chỉ định cả `front_of_house` và `hosting`.

May mắn là Rust cung cấp một cách để đơn giản hóa việc này: chúng ta có thể tạo một đường dẫn tắt bằng từ khóa `use` một lần, sau đó sử dụng tên ngắn hơn ở những vị trí khác trong cùng phạm vi.

### **Ví dụ: Sử dụng&#x20;**`use`**&#x20;để rút ngắn đường dẫn**

Trong Listing 7-11, chúng ta đưa module `crate::front_of_house::hosting` vào phạm vi (scope) của hàm `eat_at_restaurant`.

Nhờ đó, chúng ta chỉ cần viết `hosting::add_to_waitlist` để gọi hàm `add_to_waitlist`.

**File:&#x20;**`src/lib.rs`

```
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

Listing 7-11: Đưa một module vào phạm vi bằng use.

Việc thêm `use` cùng một đường dẫn vào phạm vi tương tự như tạo một symbolic link (liên kết tượng trưng) trong hệ thống file.

Khi thêm:

```
use crate::front_of_house::hosting;
```

vào crate root, tên `hosting` trở thành một tên hợp lệ trong phạm vi đó, giống như thể module `hosting` được định nghĩa trực tiếp trong crate root.

Các đường dẫn được đưa vào phạm vi bằng `use` cũng phải tuân theo các quy tắc quyền riêng tư giống như những đường dẫn khác.

**Lưu ý:** `use` chỉ tạo đường dẫn tắt trong phạm vi cụ thể nơi câu lệnh `use` được khai báo.

Hãy xem Listing 7-12. Chúng ta di chuyển hàm `eat_at_restaurant` vào một module con mới có tên `customer`.

Module `customer` có phạm vi khác với vị trí khai báo câu lệnh `use`, vì vậy phần thân của hàm sẽ không thể biên dịch.

**File:&#x20;**`src/lib.rs`

```
mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

use crate::front_of_house::hosting;

mod customer {
    pub fn eat_at_restaurant() {
        hosting::add_to_waitlist();
    }
}
```

Listing 7-12: Câu lệnh use chỉ có hiệu lực trong phạm vi nơi nó được khai báo.

Lỗi trình biên dịch cho biết đường dẫn tắt không còn có hiệu lực bên trong module `customer`:

```
error[E0433]: cannot find module or crate `hosting` in this scope

hosting::add_to_waitlist();
^^^^^^^
```

Chúng ta cũng nhận được cảnh báo rằng câu lệnh `use` không còn được sử dụng trong phạm vi của nó.

Để khắc phục vấn đề này, có hai cách:

1. Di chuyển câu lệnh `use` vào bên trong module `customer`.
2. Tham chiếu đến đường dẫn tắt từ module cha bằng `super::hosting` bên trong module con `customer`.

### **Cách viết đường dẫn&#x20;**`use`**&#x20;theo quy ước của Rust**

Trong Listing 7-11, có thể bạn thắc mắc tại sao chúng ta viết:

```
use crate::front_of_house::hosting;
```

và sau đó gọi:

```
hosting::add_to_waitlist();
```

Thay vì đưa toàn bộ đường dẫn đến hàm `add_to_waitlist` vào phạm vi như trong Listing 7-13.

**File:&#x20;**`src/lib.rs`

```
mod front_of_house {
    pub mod hosting {
        pub fn add_to_waitlist() {}
    }
}

use crate::front_of_house::hosting::add_to_waitlist;

pub fn eat_at_restaurant() {
    add_to_waitlist();
}
```

Listing 7-13: Đưa trực tiếp hàm add_to_waitlist vào phạm vi bằng use. Đây không phải cách viết theo quy ước thông dụng.

Mặc dù Listing 7-11 và Listing 7-13 thực hiện cùng một chức năng, nhưng Listing 7-11 là cách viết theo quy ước (idiomatic) của Rust khi đưa một hàm vào phạm vi bằng `use`.

Việc đưa module cha của hàm vào phạm vi có nghĩa là chúng ta vẫn phải chỉ định module cha khi gọi hàm.

Điều này giúp người đọc nhận biết rằng hàm không được định nghĩa trực tiếp tại vị trí đang gọi, đồng thời giảm việc lặp lại toàn bộ đường dẫn.

Ngược lại, code trong Listing 7-13 không rõ hàm `add_to_waitlist` được định nghĩa ở đâu.

Tuy nhiên, khi đưa Struct, Enum và các thành phần khác vào phạm vi bằng `use`, cách viết theo quy ước là chỉ định đường dẫn đầy đủ.

Ví dụ trong Listing 7-14 minh họa cách đưa Struct `HashMap` của thư viện chuẩn vào phạm vi của một binary crate.

**File:&#x20;**`src/main.rs`

```
use std::collections::HashMap;

fn main() {
    let mut map = HashMap::new();
    map.insert(1, 2);
}
```

Listing 7-14: Đưa HashMap vào phạm vi theo cách viết thông dụng.

Không có lý do kỹ thuật quá đặc biệt đằng sau quy ước này. Đây đơn giản là một quy ước đã hình thành trong cộng đồng Rust và mọi người đã quen với cách đọc, cách viết đó.

### **Trường hợp ngoại lệ: Hai thành phần có cùng tên**

Một ngoại lệ của quy ước trên xảy ra khi chúng ta muốn đưa hai thành phần có cùng tên vào cùng một phạm vi bằng các câu lệnh `use`.

Rust không cho phép thực hiện điều này trực tiếp.

Listing 7-15 minh họa cách đưa hai kiểu `Result` vào phạm vi. Hai kiểu này có cùng tên nhưng thuộc hai module cha khác nhau.

**File:&#x20;**`src/lib.rs`

```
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

Listing 7-15: Khi đưa hai kiểu có cùng tên vào một phạm vi, cần sử dụng module cha để phân biệt.

Như bạn thấy, việc sử dụng các module cha giúp phân biệt hai kiểu `Result`.

Nếu thay vào đó chúng ta viết:

```
use std::fmt::Result;
use std::io::Result;
```

thì sẽ có hai kiểu `Result` trong cùng một phạm vi và Rust sẽ không biết chúng ta đang muốn sử dụng kiểu nào khi viết `Result`.

### **Đặt tên mới bằng từ khóa&#x20;**`as`

*Providing New Names with the `as` Keyword*

Có một giải pháp khác cho vấn đề đưa hai kiểu có cùng tên vào cùng một phạm vi bằng `use`.

Sau đường dẫn, chúng ta có thể sử dụng từ khóa `as` để đặt một tên mới tại phạm vi hiện tại cho kiểu đó. Tên mới này được gọi là *alias* (bí danh).

Listing 7-16 minh họa một cách khác để viết code trong Listing 7-15 bằng cách đổi tên một trong hai kiểu `Result`.

**File:&#x20;**`src/lib.rs`

```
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

Listing 7-16: Đổi tên một kiểu khi đưa nó vào phạm vi bằng từ khóa as.

Trong câu lệnh `use` thứ hai, chúng ta chọn tên mới `IoResult` cho kiểu `std::io::Result`.

Nhờ đó, kiểu này không bị trùng tên với kiểu `Result` thuộc `std::fmt` mà chúng ta cũng đã đưa vào phạm vi.

Cả Listing 7-15 và Listing 7-16 đều được xem là cách viết phù hợp với quy ước Rust. Việc lựa chọn cách nào tùy thuộc vào bạn!

### **Tái xuất tên bằng&#x20;**`pub use`

*Re-exporting Names with `pub use`*

Khi đưa một tên vào phạm vi bằng từ khóa `use`, tên đó mặc định là private đối với phạm vi đã import nó.

Nếu muốn code bên ngoài phạm vi đó có thể tham chiếu đến tên này như thể nó được định nghĩa trực tiếp tại phạm vi đó, chúng ta có thể kết hợp `pub` và `use`.

Kỹ thuật này được gọi là **Re-exporting (tái xuất)**.

Lý do có tên gọi này là vì chúng ta vừa đưa một thành phần vào phạm vi hiện tại, vừa công khai thành phần đó để những nơi khác có thể đưa nó vào phạm vi của chúng.

Listing 7-17 minh họa code trong Listing 7-11, nhưng thay đổi `use` trong module gốc thành `pub use`.

**File:&#x20;**`src/lib.rs`

```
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

Listing 7-17: Công khai một tên để mọi code có thể sử dụng nó từ một phạm vi mới bằng pub use.

Trước khi thay đổi, code bên ngoài phải gọi hàm `add_to_waitlist` bằng đường dẫn:

```
restaurant::front_of_house::hosting::add_to_waitlist()
```

Điều này cũng yêu cầu module `front_of_house` phải được khai báo là `pub`.

Sau khi sử dụng `pub use` để tái xuất module `hosting` từ module gốc, code bên ngoài có thể sử dụng đường dẫn ngắn hơn:

```
restaurant::hosting::add_to_waitlist()
```

Tái xuất rất hữu ích khi cấu trúc nội bộ của code khác với cách mà những lập trình viên sử dụng thư viện hình dung về lĩnh vực đó.

Ví dụ, trong mô hình nhà hàng này:

- Những người quản lý nhà hàng thường phân chia hoạt động thành khu vực phục vụ khách (`front of house`) và khu vực nội bộ (`back of house`).
- Tuy nhiên, khách hàng đến nhà hàng có thể không suy nghĩ về các khu vực theo cách phân chia đó.

Với `pub use`, chúng ta có thể tổ chức code theo một cấu trúc bên trong nhưng công khai ra bên ngoài một cấu trúc khác.

Cách làm này giúp thư viện được tổ chức tốt hơn cho cả những người phát triển thư viện và những người sử dụng thư viện.

Chúng ta sẽ xem một ví dụ khác về `pub use` và ảnh hưởng của nó đến tài liệu của crate trong phần *Exporting a Convenient Public API* ở Chương 14.

## **7.8. Sử dụng các External Packages**

*Using External Packages*

Trong Chương 2, chúng ta đã xây dựng một dự án trò chơi đoán số và sử dụng package bên ngoài có tên `rand` để tạo số ngẫu nhiên.

Để sử dụng `rand` trong dự án, chúng ta đã thêm dòng sau vào `Cargo.toml`:

**File:&#x20;**`Cargo.toml`

```
rand = "0.10.1"
```

Việc thêm `rand` làm dependency (thư viện phụ thuộc) trong `Cargo.toml` yêu cầu Cargo tải package `rand` cùng các dependency của nó từ [crates.io](https://crates.io/?utm_source=chatgpt.com) và cung cấp chúng cho dự án.

Sau đó, để đưa các định nghĩa của `rand` vào phạm vi của package, chúng ta thêm câu lệnh `use` bắt đầu bằng tên crate `rand` và liệt kê những thành phần muốn sử dụng.

Hãy nhớ lại phần *Generating a Random Number* trong Chương 2. Khi đó, chúng ta đưa các thành phần trong module `rand::prelude` vào phạm vi và gọi hàm `rand::rng`.

Ví dụ:

```
use std::io;

use rand::prelude::*;

fn main() {
    println!("Guess the number!");

    let secret_number = rand::rng().random_range(1..=100);

    println!("The secret number is: {secret_number}");

    println!("Please input your guess.");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Failed to read line");

    println!("You guessed: {guess}");
}
```

Cộng đồng Rust đã phát triển rất nhiều package và cung cấp chúng trên `crates.io`.

Việc đưa bất kỳ package nào trong số đó vào dự án đều thực hiện theo cùng một quy trình:

1. Khai báo package đó trong file `Cargo.toml`.
2. Sử dụng `use` để đưa các thành phần từ crate vào phạm vi hiện tại.

**Lưu ý về thư viện chuẩn&#x20;**`std`**:**

Thư viện chuẩn `std` cũng là một crate bên ngoài package của chúng ta.

Tuy nhiên, vì thư viện chuẩn được đóng gói cùng ngôn ngữ Rust nên chúng ta không cần thay đổi `Cargo.toml` để thêm `std` vào dependency.

Dù vậy, chúng ta vẫn cần tham chiếu đến nó bằng `use` để đưa các thành phần vào phạm vi của package.

Ví dụ, để sử dụng `HashMap`, chúng ta viết:

```
use std::collections::HashMap;
```

Đây là một đường dẫn tuyệt đối bắt đầu bằng `std`, tên của crate thư viện chuẩn.

## **7.9. Sử dụng Nested Paths để làm gọn danh sách&#x20;**`use`

*Using Nested Paths to Clean Up `use` Lists*

Nếu chúng ta sử dụng nhiều thành phần được định nghĩa trong cùng một crate hoặc cùng một module, việc liệt kê từng thành phần trên một dòng riêng biệt có thể chiếm khá nhiều không gian theo chiều dọc trong file.

Ví dụ, trong trò chơi đoán số ở Listing 2-4, chúng ta có hai câu lệnh `use` để đưa các thành phần từ `std` vào phạm vi.

**File:&#x20;**`src/main.rs`

```
// --snip--
use std::cmp::Ordering;
use std::io;
// --snip--

use rand::prelude::*;

fn main() {
    println!("Guess the number!");

    let secret_number = rand::rng().random_range(1..=100);

    println!("The secret number is: {secret_number}");

    println!("Please input your guess.");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Failed to read line");

    println!("You guessed: {guess}");

    match guess.cmp(&secret_number) {
        Ordering::Less => println!("Too small!"),
        Ordering::Greater => println!("Too big!"),
        Ordering::Equal => println!("You win!"),
    }
}
```

Thay vì viết từng câu lệnh riêng biệt, chúng ta có thể sử dụng **Nested Paths (Đường dẫn lồng nhau)** để đưa nhiều thành phần vào phạm vi chỉ bằng một dòng.

Cách thực hiện là chỉ định phần đường dẫn chung, theo sau là hai dấu hai chấm `::`, sau đó đặt các phần đường dẫn khác nhau bên trong cặp dấu ngoặc nhọn `{}`.

**Listing 7-18:**

```
use rand::prelude::*;
// --snip--
use std::{cmp::Ordering, io};
// --snip--

fn main() {
    println!("Guess the number!");

    let secret_number = rand::rng().random_range(1..=100);

    println!("The secret number is: {secret_number}");

    println!("Please input your guess.");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Failed to read line");

    let guess: u32 = guess.trim().parse().expect("Please type a number!");

    println!("You guessed: {guess}");

    match guess.cmp(&secret_number) {
        Ordering::Less => println!("Too small!"),
        Ordering::Greater => println!("Too big!"),
        Ordering::Equal => println!("You win!"),
    }
}
```

Listing 7-18: Sử dụng nested path để đưa nhiều thành phần có cùng tiền tố đường dẫn vào phạm vi.

Trong những chương trình lớn hơn, việc đưa nhiều thành phần từ cùng một crate hoặc module vào phạm vi bằng nested paths có thể giúp giảm đáng kể số lượng câu lệnh `use` riêng biệt.

Chúng ta có thể sử dụng nested path ở bất kỳ cấp độ nào trong đường dẫn.

Điều này đặc biệt hữu ích khi kết hợp hai câu lệnh `use` có chung một đường dẫn con.

Ví dụ, Listing 7-19 có hai câu lệnh:

- Một câu lệnh đưa `std::io` vào phạm vi.
- Một câu lệnh đưa `std::io::Write` vào phạm vi.

**File:&#x20;**`src/lib.rs`

```
use std::io;
use std::io::Write;
```

Listing 7-19: Hai câu lệnh use, trong đó một đường dẫn là đường dẫn con của đường dẫn còn lại.

Phần chung của hai đường dẫn này là `std::io`, và đây cũng chính là toàn bộ đường dẫn đầu tiên.

Để kết hợp hai đường dẫn thành một câu lệnh `use`, chúng ta có thể sử dụng `self` bên trong nested path như trong Listing 7-20.

**File:&#x20;**`src/lib.rs`

```
use std::io::{self, Write};
```

Listing 7-20: Kết hợp hai đường dẫn trong Listing 7-19 thành một câu lệnh use.

Dòng code này đưa cả hai thành phần sau vào phạm vi:

```
std::io
std::io::Write
```

### **Tóm tắt cách viết Nested Paths**

| Cách viết thông thường    | Nested Paths                    |
| ------------------------- | ------------------------------- |
| `use std::io;`            | `use std::{self, io::Write};`   |
| `use std::io::Write;`     |                                 |
| `use std::cmp::Ordering;` | `use std::{cmp::Ordering, io};` |
| `use std::io;`            |                                 |

Lưu ý: Cột Nested Paths chỉ là ví dụ minh họa cách kết hợp các đường dẫn có chung tiền tố.

## **7.10. Đưa các thành phần vào phạm vi bằng Glob Operator**

*Importing Items with the Glob Operator*

Nếu muốn đưa tất cả các thành phần public được định nghĩa trong một đường dẫn vào phạm vi hiện tại, chúng ta có thể thêm toán tử `*` vào cuối đường dẫn.

Toán tử này được gọi là **Glob Operator**.

Ví dụ:

```
use std::collections::*;
```

Câu lệnh `use` này đưa tất cả các thành phần public được định nghĩa trong `std::collections` vào phạm vi hiện tại.

**Cần cẩn thận khi sử dụng Glob Operator!**

Glob Operator có thể khiến việc xác định những tên nào đang nằm trong phạm vi và vị trí định nghĩa của một tên được sử dụng trong chương trình trở nên khó khăn hơn.

Ngoài ra, nếu dependency thay đổi các định nghĩa của nó, những thành phần mà chúng ta import cũng có thể thay đổi theo.

Điều này có thể dẫn đến lỗi biên dịch khi nâng cấp dependency.

Ví dụ, dependency bổ sung một thành phần mới có cùng tên với một thành phần đã được định nghĩa trong phạm vi hiện tại của chúng ta.

### **Khi nào nên sử dụng Glob Operator?**

Glob Operator thường được sử dụng trong quá trình kiểm thử để đưa tất cả các thành phần cần kiểm thử vào module `tests`.

Chúng ta sẽ tìm hiểu vấn đề này trong phần *How to Write Tests* ở Chương 11.

Ngoài ra, Glob Operator đôi khi cũng được sử dụng như một phần của **Prelude Pattern**.

Bạn có thể tham khảo tài liệu thư viện chuẩn Rust để tìm hiểu thêm về cách tổ chức này.

## **7.11. Tách Modules thành nhiều file**

*Separating Modules into Different Files*

Cho đến thời điểm này, tất cả ví dụ trong chương đều định nghĩa nhiều module bên trong một file.

Khi module trở nên lớn hơn, bạn có thể muốn chuyển phần định nghĩa của chúng sang các file riêng biệt để code dễ điều hướng và quản lý hơn.

Ví dụ, chúng ta sẽ bắt đầu từ code trong Listing 7-17, nơi có nhiều module liên quan đến nhà hàng.

Thay vì định nghĩa tất cả module trong file crate root, chúng ta sẽ tách chúng thành các file riêng biệt.

Trong ví dụ này, file crate root là `src/lib.rs`.

Tuy nhiên, quy trình này cũng áp dụng được cho binary crate có file crate root là `src/main.rs`.

### **Bước 1: Tách module&#x20;**`front_of_house`

Đầu tiên, chúng ta sẽ tách module `front_of_house` sang một file riêng.

Hãy xóa phần code bên trong cặp dấu ngoặc nhọn `{}` của module `front_of_house`, chỉ giữ lại khai báo:

```
mod front_of_house;
```

Sau đó, file `src/lib.rs` sẽ có nội dung như Listing 7-21.

**File:&#x20;**`src/lib.rs`

```
mod front_of_house;

pub use crate::front_of_house::hosting;

pub fn eat_at_restaurant() {
    hosting::add_to_waitlist();
}
```

Listing 7-21: Khai báo module front_of_house với phần nội dung được đặt trong src/front_of_house.rs.

Lưu ý: Code này chưa thể biên dịch cho đến khi chúng ta tạo file `src/front_of_house.rs` như trong Listing 7-22.

Tiếp theo, chúng ta chuyển phần code trước đây nằm trong cặp dấu ngoặc nhọn của module vào một file mới có tên `src/front_of_house.rs`.

**File:&#x20;**`src/front_of_house.rs`

```
pub mod hosting {
    pub fn add_to_waitlist() {}
}
```

Listing 7-22: Các định nghĩa bên trong module front_of_house được đặt trong src/front_of_house.rs.

Trình biên dịch biết cần tìm code trong file này vì nó đã gặp khai báo module có tên `front_of_house` trong crate root.

**Lưu ý quan trọng:**

Bạn chỉ cần tải một file bằng khai báo `mod` một lần duy nhất trong cây module.

Sau khi trình biên dịch biết file đó là một phần của dự án và biết vị trí của code trong cây module thông qua vị trí đặt câu lệnh `mod`, các file khác trong dự án cần tham chiếu đến code đã được tải thông qua đường dẫn đến vị trí khai báo của nó.

Nói cách khác, `mod` không phải là một thao tác `include` giống như bạn có thể đã thấy trong các ngôn ngữ lập trình khác.

### **Bước 2: Tách module&#x20;**`hosting`

Tiếp theo, chúng ta sẽ tách module `hosting` sang một file riêng.

Quá trình này hơi khác so với bước trước vì `hosting` là module con của `front_of_house`, chứ không phải module con trực tiếp của module gốc.

Chúng ta sẽ đặt file chứa module `hosting` trong một thư mục mới có tên tương ứng với các module tổ tiên của nó trong cây module.

Trong trường hợp này, thư mục mới sẽ là:

```
src/front_of_house
```

Đầu tiên, chúng ta thay đổi file `src/front_of_house.rs` để chỉ còn khai báo module `hosting`.

**File:&#x20;**`src/front_of_house.rs`

```
pub mod hosting;
```

Sau đó, tạo thư mục `src/front_of_house` và file `hosting.rs` bên trong thư mục này để chứa các định nghĩa thuộc module `hosting`.

**File:&#x20;**`src/front_of_house/hosting.rs`

```
pub fn add_to_waitlist() {}
```

Nếu thay vào đó chúng ta đặt `hosting.rs` trực tiếp trong thư mục `src`, trình biên dịch sẽ hiểu rằng code trong file `hosting.rs` thuộc một module `hosting` được khai báo trong crate root, chứ không phải module con của `front_of_house`.

Các quy tắc của trình biên dịch Rust về việc tìm kiếm file chứa code của từng module được thiết kế để cấu trúc thư mục và file tương ứng chặt chẽ hơn với cây module.

### **Cấu trúc thư mục sau khi tách module**

**restaurant/**

**src/**

`lib.rs`

`front_of_house.rs`

**front_of_house/**

`hosting.rs`

### **Các đường dẫn file thay thế**

*Alternate File Paths*

Cho đến thời điểm này, chúng ta đã tìm hiểu cách đặt tên file theo quy ước phổ biến nhất mà trình biên dịch Rust sử dụng.

Tuy nhiên, Rust cũng hỗ trợ một kiểu đường dẫn file cũ hơn.

Đối với module có tên `front_of_house` được khai báo trong crate root, trình biên dịch sẽ tìm code của module trong một trong hai vị trí:

```
src/front_of_house.rs
```

Đây là cách chúng ta vừa tìm hiểu.

Hoặc:

```
src/front_of_house/mod.rs
```

Đây là cách cũ nhưng vẫn được hỗ trợ.

Đối với module `hosting` là module con của `front_of_house`, trình biên dịch sẽ tìm code trong một trong hai vị trí:

```
src/front_of_house/hosting.rs
```

Hoặc:

```
src/front_of_house/hosting/mod.rs
```

Đây là cách cũ nhưng vẫn được hỗ trợ.

Nếu sử dụng đồng thời cả hai kiểu đường dẫn cho cùng một module, bạn sẽ nhận được lỗi biên dịch.

Bạn có thể kết hợp hai kiểu đường dẫn này cho các module khác nhau trong cùng một dự án, nhưng điều đó có thể khiến những người điều hướng trong dự án cảm thấy khó hiểu.

Nhược điểm chính của kiểu sử dụng file có tên `mod.rs` là dự án có thể chứa rất nhiều file cùng tên `mod.rs`.

Điều này có thể gây nhầm lẫn khi bạn mở nhiều file trong trình soạn thảo code cùng lúc.

### **Kết quả sau khi tách Modules**

Chúng ta đã chuyển code của từng module sang các file riêng biệt, nhưng cây module vẫn giữ nguyên cấu trúc.

Các lời gọi hàm trong `eat_at_restaurant` vẫn hoạt động mà không cần bất kỳ thay đổi nào, mặc dù phần định nghĩa hiện đã nằm trong những file khác nhau.

Kỹ thuật này cho phép bạn di chuyển module sang các file mới khi chúng phát triển và có kích thước lớn hơn.

Lưu ý rằng câu lệnh:

```
pub use crate::front_of_house::hosting;
```

trong `src/lib.rs` cũng không thay đổi.

Ngoài ra, `use` không ảnh hưởng đến việc những file nào được biên dịch như một phần của crate.

Từ khóa `mod` được sử dụng để khai báo module, và Rust sẽ tìm một file có tên tương ứng với tên module để lấy code đưa vào module đó.

# **7.12. Tổng kết chương**

*Summary*

Rust cho phép chúng ta chia một package thành nhiều crate và chia một crate thành nhiều module.

Nhờ đó, chúng ta có thể tham chiếu đến các thành phần được định nghĩa trong một module từ những module khác.

Để thực hiện điều này, chúng ta có thể sử dụng đường dẫn tuyệt đối hoặc đường dẫn tương đối.

Các đường dẫn này có thể được đưa vào phạm vi bằng câu lệnh `use`, giúp chúng ta sử dụng đường dẫn ngắn hơn khi cần tham chiếu đến cùng một thành phần nhiều lần trong một phạm vi.

Code bên trong module mặc định là private. Tuy nhiên, chúng ta có thể công khai các định nghĩa bằng cách thêm từ khóa `pub`.

Trong chương tiếp theo, chúng ta sẽ tìm hiểu một số cấu trúc dữ liệu Collection trong thư viện chuẩn Rust để sử dụng trong code đã được tổ chức gọn gàng của mình.

## **Tổng hợp kiến thức quan trọng của Chương 7**

| Thành phần | Công dụng                                           |
| ---------- | --------------------------------------------------- |
| `package`  | Quản lý một hoặc nhiều crate                        |
| `crate`    | Đơn vị biên dịch của Rust                           |
| `mod`      | Khai báo module                                     |
| `pub`      | Công khai thành phần                                |
| `crate::`  | Bắt đầu đường dẫn tuyệt đối từ crate root           |
| `super::`  | Truy cập module cha                                 |
| `self::`   | Bắt đầu đường dẫn từ module hiện tại                |
| `use`      | Đưa đường dẫn vào phạm vi                           |
| `as`       | Đặt bí danh cho thành phần                          |
| `pub use`  | Tái xuất thành phần                                 |
| `*`        | Import tất cả thành phần public trong một đường dẫn |
| `::`       | Phân tách các thành phần trong đường dẫn            |

## **Những điểm cần đặc biệt ghi nhớ**

1. **Module mặc định là private:** Module cha không thể truy cập trực tiếp các thành phần private của module con.
2. `pub mod`**&#x20;không đồng nghĩa với&#x20;**`pub`**&#x20;toàn bộ nội dung:** Muốn công khai hàm bên trong, cần khai báo `pub fn`.
3. **Struct và Enum có quy tắc khác nhau:** Struct public không tự động làm các field public; Enum public tự động làm tất cả variant public.
4. `use`**&#x20;có phạm vi giới hạn:** Đưa đường dẫn vào phạm vi nào thì chỉ có hiệu lực trong phạm vi đó.
5. `pub use`**&#x20;khác&#x20;**`use`**:** `pub use` vừa import vừa công khai đường dẫn để bên ngoài có thể sử dụng.
6. `mod`**&#x20;và&#x20;**`use`**&#x20;có vai trò khác nhau:** `mod` khai báo module; `use` chỉ tạo đường dẫn tắt đến thành phần đã tồn tại.

Hoàn thành chương 7

**Nguồn:** [Section 7.3 – Paths and Privacy](https://doc.rust-lang.org/stable/book/ch07-03-paths-for-referring-to-an-item-in-the-module-tree.html?utm_source=chatgpt.com) · [Section 7.7–7.10 – use Keyword](https://doc.rust-lang.org/stable/book/ch07-04-bringing-paths-into-scope-with-the-use-keyword.html?utm_source=chatgpt.com) · [Section 7.11–7.12 – Separating Modules and Summary](https://doc.rust-lang.org/stable/book/ch07-05-separating-modules-into-different-files.html?utm_source=chatgpt.com).

Bạn đã hoàn thành Chương 7. Chương tiếp theo là **Chương 8 – Common Collections (Các cấu trúc dữ liệu tập hợp thông dụng)**.
---
# **CHƯƠNG 8: CÁC CẤU TRÚC DỮ LIỆU TẬP HỢP (COMMON COLLECTIONS)**

Nguồn: [The Rust Programming Language – Chapter 8: Common Collections](https://doc.rust-lang.org/stable/book/ch08-00-common-collections.html?utm_source=chatgpt.com).

## **Giới thiệu**

Thư viện chuẩn (Standard Library) của Rust cung cấp nhiều cấu trúc dữ liệu rất hữu ích, được gọi là **Collections (các cấu trúc dữ liệu tập hợp)**.

Hầu hết các kiểu dữ liệu khác chỉ biểu diễn một giá trị cụ thể, trong khi Collections có thể chứa nhiều giá trị.

Không giống như các kiểu dữ liệu được tích hợp sẵn như Array (mảng) và Tuple (bộ dữ liệu), dữ liệu mà các Collections này quản lý được lưu trữ trên vùng nhớ Heap.

Điều này có nghĩa là:

- Không cần biết trước kích thước dữ liệu tại thời điểm biên dịch (compile time).
- Kích thước dữ liệu có thể tăng hoặc giảm trong khi chương trình đang chạy (runtime).

Mỗi loại Collection có những khả năng và chi phí sử dụng khác nhau. Việc lựa chọn cấu trúc dữ liệu phù hợp với từng tình huống là một kỹ năng mà bạn sẽ dần phát triển theo thời gian.

Trong chương này, chúng ta sẽ tìm hiểu ba loại Collection được sử dụng rất phổ biến trong các chương trình Rust:

1. **Vector (**`Vec<T>`**):** Cho phép lưu trữ một số lượng giá trị có thể thay đổi, được sắp xếp liên tiếp cạnh nhau.
2. **String (**`String`**):** Là một tập hợp các ký tự. Chúng ta đã từng đề cập đến kiểu `String` ở những chương trước, nhưng trong chương này sẽ tìm hiểu sâu hơn.
3. **Hash Map (**`HashMap<K, V>`**):** Cho phép liên kết một giá trị với một khóa (key) cụ thể. Đây là một cách triển khai của cấu trúc dữ liệu tổng quát hơn được gọi là Map.

Để tìm hiểu những loại Collection khác mà thư viện chuẩn cung cấp, bạn có thể tham khảo tài liệu chính thức của Rust.

Trong chương này, chúng ta sẽ tìm hiểu cách tạo và cập nhật Vector, String và Hash Map, cũng như những đặc điểm riêng của từng loại.

## **8.1. Lưu trữ danh sách giá trị bằng Vector (Storing Lists of Values with Vectors)**

Nguồn: [8.1 – Storing Lists of Values with Vectors](https://doc.rust-lang.org/stable/book/ch08-01-vectors.html?utm_source=chatgpt.com).

### **8.1.1. Vector là gì?**

Kiểu Collection đầu tiên chúng ta tìm hiểu là `Vec<T>`, còn được gọi là Vector.

Vector cho phép lưu trữ nhiều giá trị trong cùng một cấu trúc dữ liệu, trong đó tất cả giá trị được đặt cạnh nhau trong bộ nhớ.

Vector chỉ có thể lưu trữ các giá trị thuộc cùng một kiểu dữ liệu.

Vector hữu ích khi bạn cần lưu một danh sách các phần tử, chẳng hạn như:

- Các dòng văn bản trong một tệp.
- Giá của các sản phẩm trong giỏ hàng.
- Danh sách ID người dùng.

### **8.1.2. Tạo một Vector mới (Creating a New Vector)**

Để tạo một Vector mới, rỗng, chúng ta sử dụng hàm `Vec::new`, như ví dụ sau:

**Ví dụ 8-1: Tạo Vector rỗng để lưu các giá trị kiểu&#x20;**`i32`**.**

```
fn main() {
    let v: Vec<i32> = Vec::new();
}
```

Lưu ý rằng chúng ta đã khai báo kiểu dữ liệu (`type annotation`) cho Vector.

Vì chưa thêm bất kỳ giá trị nào vào Vector này nên Rust không biết chúng ta dự định lưu loại phần tử nào.

Đây là một điểm quan trọng.

Vector được triển khai bằng cách sử dụng Generics (kiểu tổng quát). Chúng ta sẽ tìm hiểu cách sử dụng Generics với các kiểu dữ liệu tự định nghĩa trong Chương 10.

Ở thời điểm hiện tại, bạn chỉ cần biết rằng kiểu `Vec<T>` do thư viện chuẩn cung cấp có thể lưu trữ bất kỳ kiểu dữ liệu nào.

Khi tạo Vector để lưu một kiểu dữ liệu cụ thể, chúng ta có thể chỉ định kiểu dữ liệu đó bên trong dấu ngoặc nhọn góc `<>`.

Trong Ví dụ 8-1, chúng ta thông báo cho Rust rằng Vector `v` sẽ chứa các phần tử thuộc kiểu `i32`.

Thông thường, bạn sẽ tạo `Vec<T>` với các giá trị ban đầu. Khi đó, Rust có thể tự suy luận kiểu dữ liệu cần lưu trữ nên bạn hiếm khi phải khai báo kiểu một cách tường minh.

Rust cung cấp macro tiện lợi `vec!` để tạo một Vector mới chứa các giá trị mà bạn truyền vào.

Ví dụ 8-2 tạo một `Vec<i32>` mới chứa các giá trị `1`, `2` và `3`.

**Ví dụ 8-2: Tạo Vector chứa các giá trị ban đầu.**

```
fn main() {
    let v = vec![1, 2, 3];
}
```

Vì chúng ta đã cung cấp các giá trị ban đầu thuộc kiểu `i32`, Rust có thể suy luận rằng kiểu của `v` là `Vec<i32>`. Do đó, không cần khai báo kiểu dữ liệu tường minh.

Tiếp theo, chúng ta sẽ tìm hiểu cách thay đổi một Vector.

### **8.1.3. Cập nhật Vector (Updating a Vector)**

Để tạo một Vector rồi thêm các phần tử vào đó, chúng ta có thể sử dụng phương thức `push`, như trong Ví dụ 8-3.

**Ví dụ 8-3: Sử dụng phương thức&#x20;**`push`**&#x20;để thêm giá trị vào Vector.**

```
fn main() {
    let mut v = Vec::new();

    v.push(5);
    v.push(6);
    v.push(7);
    v.push(8);
}
```

Giống như các biến thông thường, nếu muốn thay đổi giá trị của một Vector, chúng ta cần khai báo nó là mutable (có thể thay đổi) bằng từ khóa `mut`, như đã tìm hiểu trong Chương 3.

Các số được thêm vào Vector đều thuộc kiểu `i32`. Rust có thể suy luận kiểu dữ liệu này từ các giá trị được thêm vào nên chúng ta không cần khai báo `Vec<i32>`.

### **8.1.4. Đọc các phần tử của Vector (Reading Elements of Vectors)**

Có hai cách để truy cập một giá trị được lưu trong Vector:

1. Sử dụng cú pháp chỉ mục (indexing).
2. Sử dụng phương thức `get`.

Trong các ví dụ tiếp theo, chúng ta sẽ khai báo kiểu dữ liệu của giá trị trả về để giúp việc hiểu code rõ ràng hơn.

Ví dụ 8-4 minh họa cả hai cách truy cập giá trị trong Vector.

**Ví dụ 8-4: Sử dụng chỉ mục và phương thức&#x20;**`get`**&#x20;để truy cập phần tử.**

```
fn main() {
    let v = vec![1, 2, 3, 4, 5];

    let third: &i32 = &v[2];
    println!("The third element is {third}");

    let third: Option<&i32> = v.get(2);
    match third {
        Some(third) => println!("The third element is {third}"),
        None => println!("There is no third element."),
    }
}
```

Có một số điểm cần lưu ý:

- Chúng ta sử dụng chỉ mục `2` để lấy phần tử thứ ba vì chỉ mục của Vector bắt đầu từ `0`.
- Sử dụng `&` kết hợp với `[]` sẽ trả về một tham chiếu đến phần tử tại vị trí chỉ mục tương ứng.
- Khi sử dụng phương thức `get` và truyền chỉ mục vào làm đối số, chúng ta nhận được kiểu `Option<&T>`, có thể xử lý bằng `match`.

Rust cung cấp hai cách truy cập phần tử này để bạn có thể lựa chọn cách chương trình xử lý khi cố gắng truy cập một chỉ mục nằm ngoài phạm vi các phần tử hiện có.

Ví dụ, hãy xem điều gì xảy ra khi Vector có năm phần tử nhưng chúng ta cố gắng truy cập phần tử tại chỉ mục `100`.

**Ví dụ 8-5: Thử truy cập phần tử tại chỉ mục 100 trong Vector chỉ có năm phần tử.**

```
fn main() {
    let v = vec![1, 2, 3, 4, 5];

    let does_not_exist = &v[100];
    let does_not_exist = v.get(100);
}
```

Khi chạy đoạn code này:

- Cách truy cập bằng `[]` sẽ khiến chương trình xảy ra lỗi `panic`, vì chúng ta đang tham chiếu đến một phần tử không tồn tại.
- Cách này phù hợp khi bạn muốn chương trình dừng lại nếu có thao tác truy cập vượt quá giới hạn của Vector.

Ngược lại, khi phương thức `get` nhận được một chỉ mục nằm ngoài phạm vi Vector, nó trả về `None` mà không gây ra `panic`.

Bạn nên sử dụng phương thức này khi việc truy cập ngoài phạm vi Vector có thể xảy ra trong những tình huống bình thường.

Khi đó, code của bạn có thể xử lý cả hai trường hợp:

- `Some(&element)`: Phần tử tồn tại.
- `None`: Không có phần tử tại chỉ mục được yêu cầu.

Như đã tìm hiểu trong Chương 6, bạn có thể sử dụng `match` để xử lý kiểu `Option`.

Ví dụ, chỉ mục có thể được lấy từ số mà người dùng nhập vào.

Nếu người dùng vô tình nhập một số quá lớn và chương trình nhận được `None`, bạn có thể thông báo cho họ biết Vector hiện có bao nhiêu phần tử và cho phép nhập lại một giá trị hợp lệ.

Cách này thân thiện với người dùng hơn nhiều so với việc khiến chương trình bị dừng chỉ vì một lỗi nhập liệu!

### **8.1.5. Quy tắc mượn khi truy cập Vector**

Khi chương trình có một tham chiếu hợp lệ, Borrow Checker (trình kiểm tra mượn) sẽ thực thi các quy tắc Ownership và Borrowing đã học trong Chương 4.

Mục đích là đảm bảo tham chiếu đó và các tham chiếu khác đến nội dung của Vector luôn hợp lệ.

Hãy nhớ quy tắc:

**Trong cùng một phạm vi, bạn không thể đồng thời có tham chiếu mutable và tham chiếu immutable đến cùng một dữ liệu.**

Quy tắc này được minh họa trong Ví dụ 8-6.

Trong ví dụ, chúng ta giữ một tham chiếu immutable đến phần tử đầu tiên của Vector, sau đó cố gắng thêm một phần tử mới vào cuối Vector.

**Ví dụ 8-6: Thử thêm phần tử vào Vector trong khi vẫn giữ tham chiếu đến một phần tử.**

```
fn main() {
    let mut v = vec![1, 2, 3, 4, 5];

    let first = &v[0];

    v.push(6);

    println!("The first element is: {first}");
}
```

Chương trình sẽ không thể biên dịch thành công.

Lỗi biên dịch:

```
error[E0502]: cannot borrow `v` as mutable
because it is also borrowed as immutable
```

Tại sao lại xảy ra lỗi này?

Thoạt nhìn, đoạn code có vẻ hoàn toàn hợp lý. Tại sao một tham chiếu đến phần tử đầu tiên lại bị ảnh hưởng khi chúng ta chỉ thêm một phần tử vào cuối Vector?

Nguyên nhân nằm ở cách Vector hoạt động.

Vì Vector lưu trữ các giá trị liên tiếp cạnh nhau trong bộ nhớ, việc thêm một phần tử mới vào cuối Vector có thể yêu cầu cấp phát một vùng nhớ mới và sao chép các phần tử cũ sang vùng nhớ mới nếu vùng nhớ hiện tại không còn đủ chỗ.

Trong trường hợp đó, tham chiếu đến phần tử đầu tiên có thể trỏ đến vùng nhớ đã được giải phóng.

Các quy tắc Borrowing ngăn chương trình rơi vào tình huống nguy hiểm này.

**Ghi chú:** Để tìm hiểu thêm về chi tiết triển khai của kiểu `Vec<T>`, hãy tham khảo Rustonomicon.

### **8.1.6. Duyệt các giá trị trong Vector (Iterating Over the Values in a Vector)**

Để truy cập lần lượt từng phần tử trong Vector, chúng ta có thể duyệt qua toàn bộ phần tử thay vì sử dụng chỉ mục để truy cập từng phần tử một.

Ví dụ 8-7 minh họa cách sử dụng vòng lặp `for` để lấy các tham chiếu immutable đến từng phần tử trong Vector kiểu `i32`, sau đó in chúng ra màn hình.

**Ví dụ 8-7: In từng phần tử trong Vector bằng vòng lặp&#x20;**`for`**.**

```
fn main() {
    let v = vec![100, 32, 57];

    for i in &v {
        println!("{i}");
    }
}
```

Chúng ta cũng có thể duyệt qua các tham chiếu mutable đến từng phần tử trong một Vector mutable để thay đổi tất cả các phần tử.

Vòng lặp `for` trong Ví dụ 8-8 sẽ cộng thêm `50` vào mỗi phần tử.

**Ví dụ 8-8: Duyệt qua các tham chiếu mutable của phần tử trong Vector.**

```
fn main() {
    let mut v = vec![100, 32, 57];

    for i in &mut v {
        *i += 50;
    }
}
```

Ở đây, toán tử `*` được sử dụng để giải tham chiếu (dereference) giá trị mà `i` đang tham chiếu đến, sau đó cập nhật giá trị đó.

### **8.1.7. Sử dụng Enum để lưu trữ nhiều kiểu dữ liệu (Using an Enum to Store Multiple Types)**

Vector chỉ có thể lưu trữ các giá trị thuộc cùng một kiểu dữ liệu.

Điều này đôi khi gây bất tiện vì có những trường hợp chúng ta cần lưu một danh sách chứa các phần tử thuộc nhiều kiểu dữ liệu khác nhau.

May mắn thay, các biến thể (variants) của một Enum đều được định nghĩa bên trong cùng một kiểu Enum.

Vì vậy, khi cần một kiểu dữ liệu có thể đại diện cho các phần tử thuộc nhiều kiểu khác nhau, chúng ta có thể định nghĩa và sử dụng Enum.

Ví dụ, giả sử chúng ta muốn lấy dữ liệu từ một hàng trong bảng tính (spreadsheet), trong đó:

- Một số cột chứa số nguyên.
- Một số cột chứa số thực dấu phẩy động.
- Một số cột chứa chuỗi ký tự.

Chúng ta có thể định nghĩa một Enum với các variants tương ứng để lưu những kiểu dữ liệu khác nhau.

Tất cả các variants của Enum đều được xem là cùng một kiểu dữ liệu: kiểu Enum đó.

Sau đó, chúng ta có thể tạo một Vector để lưu Enum này và nhờ vậy Vector có thể chứa các giá trị thuộc nhiều kiểu dữ liệu khác nhau.

**Ví dụ 8-9: Định nghĩa Enum để lưu nhiều kiểu dữ liệu trong một Vector.**

```
fn main() {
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
}
```

Rust cần biết các kiểu dữ liệu sẽ xuất hiện trong Vector ngay tại thời điểm biên dịch để xác định chính xác lượng bộ nhớ Heap cần thiết để lưu trữ mỗi phần tử.

Chúng ta cũng phải khai báo rõ những kiểu dữ liệu nào được phép xuất hiện trong Vector này.

Nếu Rust cho phép một Vector chứa bất kỳ kiểu dữ liệu nào, có khả năng một hoặc nhiều kiểu dữ liệu đó sẽ gây ra lỗi khi thực hiện các thao tác trên phần tử.

Việc sử dụng Enum kết hợp với biểu thức `match` giúp Rust đảm bảo tại thời điểm biên dịch rằng tất cả các trường hợp có thể xảy ra đều được xử lý đầy đủ, như đã tìm hiểu trong Chương 6.

Nếu bạn không biết trước toàn bộ tập hợp các kiểu dữ liệu mà chương trình có thể nhận được trong lúc chạy, phương pháp sử dụng Enum sẽ không phù hợp.

Thay vào đó, bạn có thể sử dụng Trait Object (đối tượng Trait). Chúng ta sẽ tìm hiểu về nội dung này trong Chương 18.

Bây giờ, chúng ta đã tìm hiểu một số cách sử dụng Vector phổ biến nhất.

Bạn nên tham khảo tài liệu API của thư viện chuẩn để tìm hiểu thêm nhiều phương thức hữu ích được định nghĩa trên `Vec<T>`.

Ví dụ, ngoài `push`, còn có phương thức `pop`, dùng để xóa và trả về phần tử cuối cùng của Vector.

### **8.1.8. Khi Vector bị giải phóng, các phần tử bên trong cũng bị giải phóng (Dropping a Vector Drops Its Elements)**

Giống như bất kỳ `struct` nào khác, một Vector sẽ được giải phóng khi nó ra khỏi phạm vi hoạt động (scope).

Ví dụ 8-10 minh họa thời điểm Vector được giải phóng.

**Ví dụ 8-10: Minh họa thời điểm Vector và các phần tử của nó bị giải phóng.**

```
fn main() {
    {
        let v = vec![1, 2, 3, 4];

        // Thực hiện các thao tác với v

    } // <- v ra khỏi scope và được giải phóng tại đây
}
```

Khi Vector bị giải phóng, toàn bộ nội dung bên trong nó cũng bị giải phóng.

Điều đó có nghĩa là các số nguyên mà Vector lưu trữ cũng sẽ được dọn dẹp khỏi bộ nhớ.

Borrow Checker đảm bảo rằng mọi tham chiếu đến nội dung của Vector chỉ được sử dụng trong khoảng thời gian mà chính Vector đó còn hợp lệ.

Bây giờ, chúng ta chuyển sang kiểu Collection tiếp theo: `String`!

## **8.2. Lưu trữ văn bản được mã hóa UTF-8 bằng String (Storing UTF-8 Encoded Text with Strings)**

Nguồn: [8.2 – Storing UTF-8 Encoded Text with Strings](https://doc.rust-lang.org/stable/book/ch08-02-strings.html?utm_source=chatgpt.com).

### **8.2.1. Giới thiệu về String**

Chúng ta đã tìm hiểu về String trong Chương 4, nhưng bây giờ sẽ đi sâu hơn vào kiểu dữ liệu này.

Những người mới học Rust thường gặp khó khăn với String vì ba nguyên nhân kết hợp với nhau:

1. Rust có xu hướng làm lộ ra những lỗi tiềm ẩn mà các ngôn ngữ khác có thể không biểu hiện rõ ràng.
2. String là một cấu trúc dữ liệu phức tạp hơn nhiều so với suy nghĩ của nhiều lập trình viên.
3. Cách mã hóa UTF-8.

Ba yếu tố này kết hợp lại khiến String có vẻ khó hiểu, đặc biệt đối với những người chuyển sang Rust từ các ngôn ngữ lập trình khác.

Chúng ta tìm hiểu String trong chương Collections vì String được triển khai như một tập hợp các byte, kết hợp với một số phương thức cung cấp chức năng hữu ích khi những byte đó được diễn giải thành văn bản.

Trong phần này, chúng ta sẽ tìm hiểu các thao tác trên `String` mà mọi Collection đều có, bao gồm:

- Tạo dữ liệu (Creating).
- Cập nhật dữ liệu (Updating).
- Đọc dữ liệu (Reading).

Chúng ta cũng sẽ tìm hiểu những điểm khác biệt giữa `String` và các Collection khác.

Cụ thể, việc truy cập một phần tử trong `String` bằng chỉ mục phức tạp hơn vì cách con người và máy tính diễn giải dữ liệu chuỗi không giống nhau.

### **8.2.2. Định nghĩa String (Defining Strings)**

Trước tiên, chúng ta cần xác định chính xác String có nghĩa là gì.

Trong ngôn ngữ Rust cốt lõi (core language), chỉ có một kiểu chuỗi duy nhất là String Slice `str`, thường được sử dụng dưới dạng mượn `&str`.

Trong Chương 4, chúng ta đã tìm hiểu String Slice. Đây là các tham chiếu đến dữ liệu chuỗi được mã hóa UTF-8 và lưu trữ ở một nơi khác.

Ví dụ, String Literal (chuỗi ký tự cố định) được lưu trữ trong tệp nhị phân của chương trình, do đó chúng là String Slice.

Kiểu `String` được cung cấp bởi thư viện chuẩn của Rust thay vì được tích hợp trực tiếp vào ngôn ngữ cốt lõi.

Đây là kiểu chuỗi có các đặc điểm:

- Có thể tăng kích thước (growable).
- Có thể thay đổi nội dung (mutable).
- Có quyền sở hữu dữ liệu (owned).
- Được mã hóa UTF-8.

Khi các lập trình viên Rust nhắc đến thuật ngữ "String", họ có thể đang nói đến một trong hai kiểu:

- `String`
- `&str`

Chứ không nhất thiết chỉ nói đến một kiểu duy nhất.

Mặc dù phần này chủ yếu tập trung vào `String`, cả hai kiểu `String` và String Slice đều được sử dụng rất nhiều trong thư viện chuẩn Rust.

Cả hai đều sử dụng mã hóa UTF-8.

### **8.2.3. Tạo một String mới (Creating a New String)**

Nhiều thao tác có sẵn trên `Vec<T>` cũng có thể sử dụng với `String`.

Lý do là vì `String` thực chất được triển khai như một lớp bao bọc (wrapper) bên ngoài một Vector byte, kèm theo một số đảm bảo, giới hạn và khả năng bổ sung.

Ví dụ, hàm `new` hoạt động tương tự giữa `Vec<T>` và `String`.

**Ví dụ 8-11: Tạo một String mới, rỗng.**

```
fn main() {
    let mut s = String::new();
}
```

Dòng code này tạo một chuỗi mới, rỗng, có tên `s`. Sau đó, chúng ta có thể đưa dữ liệu vào chuỗi này.

Thông thường, chúng ta sẽ có sẵn một số dữ liệu ban đầu để khởi tạo chuỗi.

Trong trường hợp đó, chúng ta sử dụng phương thức `to_string`, phương thức này có thể được gọi trên bất kỳ kiểu dữ liệu nào triển khai Trait `Display`, giống như String Literal.

Ví dụ 8-12 minh họa hai cách sử dụng.

**Ví dụ 8-12: Sử dụng&#x20;**`to_string`**&#x20;để tạo String từ String Literal.**

```
fn main() {
    let data = "initial contents";

    let s = data.to_string();

    // Phương thức này cũng có thể gọi trực tiếp trên literal:
    let s = "initial contents".to_string();
}
```

Đoạn code này tạo ra một chuỗi chứa nội dung `initial contents`.

Chúng ta cũng có thể sử dụng hàm `String::from` để tạo một `String` từ String Literal.

Code trong Ví dụ 8-13 tương đương với code trong Ví dụ 8-12 sử dụng `to_string`.

**Ví dụ 8-13: Sử dụng hàm&#x20;**`String::from`**&#x20;để tạo String từ String Literal.**

```
fn main() {
    let s = String::from("initial contents");
}
```

Vì String được sử dụng trong rất nhiều tình huống khác nhau, Rust cung cấp nhiều API tổng quát (generic APIs) để thao tác với chuỗi, mang lại cho chúng ta nhiều lựa chọn.

Một số phương thức có vẻ dư thừa, nhưng mỗi phương thức đều có mục đích sử dụng riêng.

Trong trường hợp này, `String::from` và `to_string` thực hiện cùng một công việc.

Vì vậy, việc lựa chọn phương thức nào phụ thuộc vào phong cách lập trình và khả năng đọc hiểu code.

Hãy nhớ rằng String sử dụng mã hóa UTF-8. Do đó, chúng ta có thể lưu trữ bất kỳ dữ liệu nào được mã hóa đúng chuẩn UTF-8.

Ví dụ 8-14 minh họa việc lưu trữ lời chào bằng nhiều ngôn ngữ khác nhau.

**Ví dụ 8-14: Lưu trữ lời chào bằng nhiều ngôn ngữ trong String.**

```
fn main() {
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
}
```

Tất cả những chuỗi trên đều là các giá trị `String` hợp lệ.

### **8.2.4. Cập nhật String (Updating a String)**

Một `String` có thể tăng kích thước và thay đổi nội dung, tương tự như `Vec<T>`, bằng cách thêm dữ liệu vào nó.

Ngoài ra, chúng ta có thể sử dụng toán tử `+` hoặc macro `format!` để nối nhiều giá trị String với nhau.

#### **Thêm dữ liệu bằng&#x20;**`push_str`**&#x20;hoặc&#x20;**`push`

Chúng ta có thể mở rộng một `String` bằng phương thức `push_str` để nối thêm một String Slice vào cuối chuỗi.

**Ví dụ 8-15: Nối String Slice vào String bằng&#x20;**`push_str`**.**

```
fn main() {
    let mut s = String::from("foo");
    s.push_str("bar");
}
```

Sau hai dòng code trên, `s` sẽ chứa chuỗi `foobar`.

Phương thức `push_str` nhận vào một String Slice vì chúng ta không nhất thiết muốn chuyển quyền sở hữu của tham số được truyền vào.

Ví dụ, trong Ví dụ 8-16, chúng ta muốn tiếp tục sử dụng `s2` sau khi nối nội dung của nó vào `s1`.

**Ví dụ 8-16: Tiếp tục sử dụng String Slice sau khi nối nội dung vào String.**

```
fn main() {
    let mut s1 = String::from("foo");
    let s2 = "bar";

    s1.push_str(s2);

    println!("s2 is {s2}");
}
```

Nếu phương thức `push_str` lấy quyền sở hữu của `s2`, chúng ta sẽ không thể in giá trị của nó ở dòng cuối cùng.

Tuy nhiên, đoạn code trên vẫn hoạt động đúng như mong đợi!

Phương thức `push` nhận một ký tự duy nhất làm tham số và thêm ký tự đó vào `String`.

Ví dụ 8-17 minh họa việc thêm chữ cái `l` vào một String bằng phương thức `push`.

**Ví dụ 8-17: Thêm một ký tự vào String bằng&#x20;**`push`**.**

```
fn main() {
    let mut s = String::from("lo");
    s.push('l');
}
```

Kết quả là `s` sẽ chứa chuỗi `lol`.

#### **Nối chuỗi bằng&#x20;**`+`**&#x20;hoặc&#x20;**`format!`

Thông thường, chúng ta sẽ muốn kết hợp hai chuỗi đã tồn tại.

Một cách để thực hiện việc này là sử dụng toán tử `+`, như trong Ví dụ 8-18.

**Ví dụ 8-18: Sử dụng toán tử&#x20;**`+`**&#x20;để kết hợp hai String thành một String mới.**

```
fn main() {
    let s1 = String::from("Hello, ");
    let s2 = String::from("world!");

    let s3 = s1 + &s2; // Lưu ý: s1 đã bị move và không thể sử dụng tiếp.
}
```

Chuỗi `s3` sẽ chứa `Hello, world!`.

Lý do `s1` không còn hợp lệ sau phép nối và lý do chúng ta sử dụng tham chiếu đến `s2` liên quan đến chữ ký (signature) của phương thức được gọi khi sử dụng toán tử `+`.

Toán tử `+` sử dụng phương thức `add`, có chữ ký gần giống như sau:

```
fn add(self, s: &str) -> String {
```

Trong thư viện chuẩn, bạn sẽ thấy `add` được định nghĩa bằng cách sử dụng Generics và Associated Types (kiểu liên kết).

Ở đây, chúng ta thay thế chúng bằng các kiểu dữ liệu cụ thể. Đây chính là điều xảy ra khi gọi phương thức này với các giá trị `String`.

Chúng ta sẽ tìm hiểu Generics trong Chương 10.

Chữ ký phương thức này cung cấp những thông tin cần thiết để hiểu các điểm khá phức tạp của toán tử `+`.

**Thứ nhất**, `s2` có ký hiệu `&`, nghĩa là chúng ta đang nối một tham chiếu đến chuỗi thứ hai vào chuỗi thứ nhất.

Điều này xuất phát từ tham số `s` trong hàm `add`.

Chúng ta chỉ có thể nối một String Slice vào một `String`, chứ không thể trực tiếp nối hai giá trị `String` với nhau theo chữ ký này.

Tuy nhiên, có một điểm cần chú ý:

Kiểu của `&s2` là `&String`, không phải `&str` như kiểu được khai báo trong tham số thứ hai của `add`.

Vậy tại sao Ví dụ 8-18 vẫn biên dịch thành công?

Lý do là Compiler có thể tự động chuyển đổi đối số `&String` thành `&str`.

Khi gọi phương thức `add`, Rust sử dụng cơ chế Deref Coercion (tự động chuyển đổi thông qua giải tham chiếu).

Trong trường hợp này, `&s2` được chuyển đổi thành `&s2[..]`.

Chúng ta sẽ tìm hiểu sâu hơn về Deref Coercion trong Chương 15.

Vì `add` không lấy quyền sở hữu của tham số `s`, nên `s2` vẫn là một giá trị `String` hợp lệ sau thao tác này.

**Thứ hai**, chúng ta có thể thấy trong chữ ký phương thức rằng `add` lấy quyền sở hữu của `self`, vì `self` không có ký hiệu `&`.

Điều này có nghĩa là `s1` trong Ví dụ 8-18 sẽ được Move vào lời gọi phương thức `add` và không còn hợp lệ sau đó.

Vì vậy, mặc dù câu lệnh:

```
let s3 = s1 + &s2;
```

trông giống như đang sao chép cả hai chuỗi để tạo ra một chuỗi mới, thực tế nó thực hiện như sau:

1. Lấy quyền sở hữu của `s1`.
2. Nối một bản sao nội dung của `s2` vào `s1`.
3. Trả về quyền sở hữu của kết quả.

Nói cách khác, mặc dù nhìn bề ngoài có vẻ như thực hiện rất nhiều thao tác sao chép, nhưng thực tế không phải vậy. Cách triển khai này hiệu quả hơn so với việc sao chép toàn bộ các chuỗi.

Nếu cần nối nhiều chuỗi, cách sử dụng toán tử `+` sẽ trở nên khó quản lý.

Ví dụ:

```
fn main() {
    let s1 = String::from("tic");
    let s2 = String::from("tac");
    let s3 = String::from("toe");

    let s = s1 + "-" + &s2 + "-" + &s3;
}
```

Lúc này, `s` sẽ chứa `tic-tac-toe`.

Tuy nhiên, với quá nhiều toán tử `+` và dấu ngoặc kép `"`, chúng ta sẽ khó quan sát và hiểu được điều gì đang diễn ra.

Để kết hợp các chuỗi theo cách phức tạp hơn, chúng ta có thể sử dụng macro `format!` thay thế.

```
fn main() {
    let s1 = String::from("tic");
    let s2 = String::from("tac");
    let s3 = String::from("toe");

    let s = format!("{s1}-{s2}-{s3}");
}
```

Đoạn code này cũng tạo ra giá trị `tic-tac-toe` cho `s`.

Macro `format!` hoạt động tương tự như `println!`, nhưng thay vì in kết quả ra màn hình, nó trả về một `String` chứa nội dung được định dạng.

Phiên bản sử dụng `format!` dễ đọc hơn nhiều.

Ngoài ra, code được tạo ra bởi macro `format!` sử dụng các tham chiếu nên lời gọi này không lấy quyền sở hữu của bất kỳ tham số nào.

### **8.2.5. Truy cập String bằng chỉ mục (Indexing into Strings)**

Trong nhiều ngôn ngữ lập trình khác, việc truy cập từng ký tự riêng lẻ trong chuỗi bằng cách sử dụng chỉ mục là thao tác hợp lệ và rất phổ biến.

Tuy nhiên, nếu thử truy cập một phần của `String` bằng cú pháp chỉ mục trong Rust, bạn sẽ nhận được lỗi.

Hãy xem đoạn code không hợp lệ trong Ví dụ 8-19.

**Ví dụ 8-19: Thử sử dụng cú pháp chỉ mục với String.**

```
fn main() {
    let s1 = String::from("hi");
    let h = s1[0];
}
```

Đoạn code này sẽ gây ra lỗi:

```
error[E0277]: the type `str` cannot be indexed by `{integer}`

string indices are ranges of `usize`
```

Thông báo lỗi cho chúng ta biết rằng String trong Rust không hỗ trợ truy cập bằng chỉ mục số nguyên.

Tại sao lại như vậy?

Để trả lời câu hỏi này, chúng ta cần tìm hiểu cách Rust lưu trữ String trong bộ nhớ.

#### **Biểu diễn nội bộ (Internal Representation)**

Một `String` là một lớp bao bọc bên ngoài `Vec<u8>`.

Hãy xem lại những chuỗi UTF-8 hợp lệ trong Ví dụ 8-14.

Ví dụ, với chuỗi:

```
let hello = String::from("Hola");
```

Nếu gọi phương thức `len`, kết quả sẽ là `4`.

Điều đó có nghĩa là Vector lưu trữ chuỗi `"Hola"` có độ dài 4 byte.

Mỗi chữ cái trong chuỗi này chiếm 1 byte khi được mã hóa UTF-8.

Tuy nhiên, trường hợp tiếp theo có thể khiến bạn bất ngờ.

Hãy xét chuỗi:

```
let hello = String::from("Здравствуйте");
```

Nếu được hỏi chuỗi này dài bao nhiêu ký tự, có thể bạn sẽ trả lời là 12.

Nhưng thực tế, Rust trả về kết quả `24`.

Đó là số byte cần thiết để mã hóa chuỗi `"Здравствуйте"` bằng UTF-8, vì mỗi Unicode Scalar Value (giá trị vô hướng Unicode) trong chuỗi này chiếm 2 byte bộ nhớ.

Do đó, chỉ mục của byte trong String không phải lúc nào cũng tương ứng với một Unicode Scalar Value hợp lệ.

Để minh họa, hãy xem đoạn code Rust không hợp lệ sau:

```
let hello = "Здравствуйте";
let answer = &hello[0];
```

Bạn đã biết rằng `answer` sẽ không phải là ký tự `З`, tức chữ cái đầu tiên của chuỗi.

Khi được mã hóa bằng UTF-8:

- Byte đầu tiên của ký tự `З` có giá trị `208`.
- Byte thứ hai có giá trị `151`.

Vì vậy, có vẻ như `answer` thực chất phải là `208`.

Tuy nhiên, `208` không phải là một ký tự hợp lệ khi đứng độc lập.

Nếu người dùng yêu cầu lấy chữ cái đầu tiên của chuỗi mà chương trình trả về `208`, có lẽ đó không phải kết quả họ mong muốn.

Nhưng đó chính là dữ liệu duy nhất mà Rust có tại vị trí byte có chỉ mục `0`.

**Tiến độ chương 8:** Đã dịch phần Vector và phần đầu của String. Phần String còn lại và Hash Map sẽ tiếp tục ở phần sau.

Các nội dung tiếp theo gồm:

- UTF-8 và các cách biểu diễn String.
- Vì sao Rust không cho phép indexing trực tiếp String.
- Duyệt String bằng `chars()` và `bytes()`.
- Hash Map: tạo, truy cập, cập nhật và quản lý Ownership.
- Hashing Functions và tổng kết chương.

Nguồn tiếp tục: [String – tài liệu gốc](https://doc.rust-lang.org/stable/book/ch08-02-strings.html?utm_source=chatgpt.com) và [Hash Maps – tài liệu gốc](https://doc.rust-lang.org/stable/book/ch08-03-hash-maps.html?utm_source=chatgpt.com).

# **CHƯƠNG 8 (TIẾP THEO): CÁC CẤU TRÚC DỮ LIỆU TẬP HỢP**

## **8.2. Lưu trữ văn bản được mã hóa UTF-8 bằng String (tiếp theo)**

### **8.2.5. Truy cập String bằng chỉ mục (Indexing into Strings) – tiếp theo**

#### **Byte và Unicode Scalar Value (Bytes and Scalar Values)**

Một lý do khác khiến Rust không cho phép truy cập String bằng chỉ mục là vì có nhiều cách khác nhau để hiểu một chuỗi UTF-8.

Chúng ta có thể xem xét một chuỗi theo ba cấp độ:

1. **Byte:** Cấp độ thấp nhất, thể hiện dữ liệu thực tế được lưu trữ trong bộ nhớ.
2. **Unicode Scalar Value:** Các giá trị Unicode mà một chuỗi được tạo thành.
3. **Grapheme Cluster:** Các nhóm ký tự mà con người thường nhận biết là một ký tự hoàn chỉnh.

Ví dụ, từ tiếng Hindi `"नमस्ते"` được lưu trữ dưới dạng các Unicode Scalar Value:

- `न`
- `म`
- `स`
- `्`
- `त`
- `े`

Nhưng khi được hiển thị, những Unicode Scalar Value này có thể kết hợp với nhau để tạo thành các Grapheme Cluster mà người đọc nhận biết là các ký tự.

Nếu xét theo byte, chuỗi `"नमस्ते"` được mã hóa UTF-8 bằng 18 byte.

Nếu xét theo Unicode Scalar Value, chuỗi có 6 giá trị.

Nếu xét theo Grapheme Cluster, chuỗi có thể được xem là 4 ký tự mà người đọc nhận biết.

Vậy nên, có thể có nhiều cách khác nhau để diễn giải cùng một chuỗi dữ liệu.

Rust không thể đoán được bạn muốn truy cập dữ liệu theo cách nào khi sử dụng một chỉ mục số nguyên.

Ngoài ra, việc cho phép truy cập String bằng chỉ mục có thể tạo ra kỳ vọng rằng thao tác này luôn có độ phức tạp thời gian O(1).

Tuy nhiên, để tìm vị trí bắt đầu của một ký tự thứ N trong chuỗi UTF-8, Rust phải duyệt qua các byte trước đó và xác định ranh giới của từng ký tự.

Điều này không đảm bảo có thể thực hiện trong thời gian O(1).

Do đó, Rust yêu cầu lập trình viên phải lựa chọn cách diễn giải chuỗi một cách rõ ràng thay vì cung cấp thao tác truy cập bằng chỉ mục có thể gây hiểu nhầm.

### **8.2.6. Cắt String (Slicing Strings)**

Thay vì truy cập một ký tự bằng chỉ mục, chúng ta có thể sử dụng cú pháp Range để tạo một String Slice.

**Ví dụ 8-20: Cắt một phần của String.**

```
fn main() {
    let hello = "Здравствуйте";

    let s = &hello[0..4];
}
```

Trong ví dụ này, `s` sẽ là một String Slice chứa 4 byte đầu tiên của chuỗi.

Vì mỗi Unicode Scalar Value trong `"Здравствуйте"` chiếm 2 byte nên 4 byte đầu tiên tương ứng với hai ký tự đầu tiên: `"Зд"`.

Tuy nhiên, hãy cẩn thận khi sử dụng cú pháp này!

Nếu chúng ta cố gắng cắt chuỗi tại một vị trí không nằm trên ranh giới ký tự UTF-8, Rust sẽ gây ra lỗi `panic` khi chương trình chạy.

Ví dụ:

```
fn main() {
    let hello = "Здравствуйте";

    let s = &hello[0..1];
}
```

Đoạn code này sẽ gây ra `panic` vì byte thứ nhất không tạo thành một Unicode Scalar Value hoàn chỉnh.

Bạn nên thận trọng khi sử dụng Range để cắt String và đảm bảo rằng các vị trí bắt đầu và kết thúc đều nằm trên ranh giới ký tự hợp lệ.

### **8.2.7. Duyệt qua String (Methods for Iterating Over Strings)**

Cách tốt nhất để thao tác với từng phần tử trong một chuỗi là xác định rõ bạn muốn làm việc với byte hay Unicode Scalar Value.

Nếu muốn làm việc với từng Unicode Scalar Value, hãy sử dụng phương thức `chars`.

**Ví dụ: Duyệt qua các Unicode Scalar Value trong String.**

```
fn main() {
    for c in "Зд".chars() {
        println!("{c}");
    }
}
```

Kết quả:

```
З
д
```

Phương thức `chars()` trả về một Iterator, trong đó mỗi phần tử là một Unicode Scalar Value.

Nếu muốn làm việc với từng byte trong chuỗi, hãy sử dụng phương thức `bytes`.

**Ví dụ: Duyệt qua từng byte trong String.**

```
fn main() {
    for b in "Зд".bytes() {
        println!("{b}");
    }
}
```

Kết quả:

```
208
151
208
180
```

Điều này cho thấy mỗi Unicode Scalar Value trong `"Зд"` được mã hóa bằng hai byte UTF-8.

Tuy nhiên, việc lấy các Grapheme Cluster phức tạp hơn vì thư viện chuẩn của Rust không cung cấp chức năng này.

Nếu cần thao tác với Grapheme Cluster, bạn có thể sử dụng các thư viện bên ngoài từ hệ sinh thái Rust.

### **8.2.8. String không đơn giản như vẻ bề ngoài (Strings Are Not So Simple)**

Tóm lại, String là một cấu trúc dữ liệu phức tạp.

Những lý do khiến String phức tạp bao gồm:

- Rust lựa chọn lưu trữ chuỗi bằng UTF-8.
- UTF-8 cho phép các ký tự có độ dài khác nhau.
- Có nhiều cách để diễn giải một chuỗi: byte, Unicode Scalar Value và Grapheme Cluster.

Đây là lý do Rust không cho phép truy cập String bằng chỉ mục số nguyên.

Việc sử dụng String trong Rust có thể phức tạp hơn so với một số ngôn ngữ khác, nhưng điều đó giúp lập trình viên xử lý văn bản Unicode một cách chính xác hơn.

## **8.3. Lưu trữ dữ liệu bằng Hash Map (Storing Keys with Associated Values in Hash Maps)**

Nguồn: [Chapter 8.3 – Hash Maps](https://doc.rust-lang.org/stable/book/ch08-03-hash-maps.html?utm_source=chatgpt.com).

Hash Map là cấu trúc dữ liệu tập hợp cuối cùng mà chúng ta tìm hiểu trong chương này.

Kiểu `HashMap<K, V>` lưu trữ mối liên kết giữa các khóa (key) có kiểu `K` và các giá trị (value) có kiểu `V`, sử dụng một hàm băm (hashing function) để xác định cách sắp xếp các khóa và giá trị này trong bộ nhớ.

Nhiều ngôn ngữ lập trình hỗ trợ loại cấu trúc dữ liệu này, nhưng thường sử dụng những tên gọi khác nhau, chẳng hạn:

- Hash
- Map
- Object
- Hash Table
- Dictionary
- Associative Array (mảng kết hợp)

Hash Map rất hữu ích khi bạn muốn tìm kiếm dữ liệu không phải bằng chỉ mục như Vector, mà bằng một khóa có thể thuộc bất kỳ kiểu dữ liệu phù hợp nào.

Ví dụ, trong một trò chơi, bạn có thể sử dụng Hash Map để theo dõi điểm số của từng đội:

- Key: Tên đội.
- Value: Điểm số của đội đó.

Khi biết tên một đội, bạn có thể lấy được điểm số tương ứng.

Trong phần này, chúng ta sẽ tìm hiểu API cơ bản của Hash Map. Ngoài ra, kiểu `HashMap<K, V>` còn cung cấp nhiều phương thức hữu ích khác trong thư viện chuẩn.

Bạn có thể tham khảo tài liệu API chính thức của Rust để tìm hiểu thêm.

### **8.3.1. Tạo một Hash Map mới (Creating a New Hash Map)**

Một cách để tạo Hash Map rỗng là sử dụng `HashMap::new` và thêm các phần tử bằng phương thức `insert`.

Trong Ví dụ 8-20, chúng ta theo dõi điểm số của hai đội có tên Blue và Yellow:

- Đội Blue bắt đầu với 10 điểm.
- Đội Yellow bắt đầu với 50 điểm.

**Ví dụ 8-20: Tạo Hash Map mới và thêm một số khóa cùng giá trị.**

```
fn main() {
    use std::collections::HashMap;

    let mut scores = HashMap::new();

    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
}
```

Lưu ý rằng trước tiên chúng ta cần sử dụng `use` để đưa `HashMap` từ module `collections` của thư viện chuẩn vào phạm vi hoạt động.

Trong ba loại Collection phổ biến mà chúng ta đang tìm hiểu, Hash Map là loại ít được sử dụng thường xuyên nhất. Vì vậy, nó không được tự động đưa vào phạm vi hoạt động thông qua Prelude (các thành phần được import mặc định).

Hash Map cũng có ít hỗ trợ hơn từ thư viện chuẩn. Ví dụ, Rust không cung cấp macro tích hợp sẵn để tạo Hash Map như macro `vec!` đối với Vector.

Tương tự Vector, Hash Map lưu trữ dữ liệu trên vùng nhớ Heap.

Trong ví dụ trên:

- Các khóa có kiểu `String`.
- Các giá trị có kiểu `i32`.

Giống như Vector, Hash Map là một cấu trúc dữ liệu đồng nhất về kiểu (homogeneous):

- Tất cả các khóa phải có cùng kiểu dữ liệu.
- Tất cả các giá trị phải có cùng kiểu dữ liệu.

### **8.3.2. Truy cập giá trị trong Hash Map (Accessing Values in a Hash Map)**

Chúng ta có thể lấy một giá trị từ Hash Map bằng cách truyền khóa tương ứng vào phương thức `get`, như trong Ví dụ 8-21.

**Ví dụ 8-21: Truy cập điểm số của đội Blue được lưu trong Hash Map.**

```
fn main() {
    use std::collections::HashMap;

    let mut scores = HashMap::new();

    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);

    let team_name = String::from("Blue");
    let score = scores.get(&team_name).copied().unwrap_or(0);
}
```

Trong ví dụ này, `score` sẽ nhận giá trị được liên kết với đội Blue, tức là `10`.

Phương thức `get` trả về kiểu `Option<&V>`.

Điều này có nghĩa là:

- Nếu khóa tồn tại trong Hash Map, `get` trả về `Some(&value)`.
- Nếu khóa không tồn tại, `get` trả về `None`.

Chương trình xử lý kiểu `Option` bằng cách gọi hai phương thức:

**1.&#x20;**`copied()`

Chuyển đổi `Option<&i32>` thành `Option<i32>` bằng cách sao chép giá trị bên trong tham chiếu.

**2.&#x20;**`unwrap_or(0)`

Nếu kết quả là `Some(value)`, trả về giá trị đó.

Nếu kết quả là `None`, trả về giá trị mặc định `0`.

Nhờ vậy, nếu Hash Map không chứa khóa được yêu cầu, biến `score` vẫn nhận được giá trị `0` thay vì gây ra lỗi.

Chúng ta cũng có thể duyệt qua từng cặp khóa-giá trị trong Hash Map bằng vòng lặp `for`, tương tự như khi duyệt Vector.

**Ví dụ: Duyệt qua các cặp khóa-giá trị trong Hash Map.**

```
fn main() {
    use std::collections::HashMap;

    let mut scores = HashMap::new();

    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);

    for (key, value) in &scores {
        println!("{key}: {value}");
    }
}
```

Kết quả:

```
Yellow: 50
Blue: 10
```

Thứ tự hiển thị có thể khác nhau.

Lý do là Hash Map không đảm bảo thứ tự khi duyệt qua các phần tử.

### **8.3.3. Quản lý quyền sở hữu trong Hash Map (Managing Ownership in Hash Maps)**

Đối với các kiểu dữ liệu triển khai Trait `Copy`, chẳng hạn như `i32`, giá trị sẽ được sao chép vào Hash Map.

Đối với các giá trị có quyền sở hữu, chẳng hạn như `String`, giá trị sẽ được Move vào Hash Map và Hash Map sẽ trở thành chủ sở hữu của những giá trị đó.

Ví dụ 8-22 minh họa điều này.

**Ví dụ 8-22: Khóa và giá trị thuộc quyền sở hữu của Hash Map sau khi được thêm vào.**

```
fn main() {
    use std::collections::HashMap;

    let field_name = String::from("Favorite color");
    let field_value = String::from("Blue");

    let mut map = HashMap::new();
    map.insert(field_name, field_value);

    // field_name và field_value không còn hợp lệ tại đây.
    // Hãy thử sử dụng chúng và xem lỗi mà Compiler trả về!
}
```

Sau khi gọi `insert`, chúng ta không thể tiếp tục sử dụng các biến `field_name` và `field_value` vì quyền sở hữu của chúng đã được chuyển vào Hash Map.

Nếu chúng ta thêm các tham chiếu đến giá trị vào Hash Map thay vì thêm trực tiếp giá trị, quyền sở hữu của những giá trị đó sẽ không được chuyển vào Hash Map.

Tuy nhiên, các giá trị mà những tham chiếu này trỏ đến phải còn hợp lệ ít nhất trong khoảng thời gian mà Hash Map còn hợp lệ.

Chúng ta sẽ tìm hiểu kỹ hơn về vấn đề này trong phần **Validating References with Lifetimes (Kiểm tra tính hợp lệ của tham chiếu bằng Lifetime)** ở Chương 10.

### **8.3.4. Cập nhật Hash Map (Updating a Hash Map)**

Mặc dù số lượng cặp khóa-giá trị trong Hash Map có thể tăng lên, nhưng mỗi khóa duy nhất chỉ có thể liên kết với một giá trị tại một thời điểm.

Tuy nhiên, điều ngược lại không bắt buộc.

Ví dụ, cả đội Blue và đội Yellow đều có thể có cùng điểm số là `10` trong Hash Map `scores`.

Khi muốn thay đổi dữ liệu trong Hash Map, chúng ta cần quyết định cách xử lý trường hợp một khóa đã tồn tại giá trị.

Có ba cách phổ biến:

1. Thay thế giá trị cũ bằng giá trị mới, bỏ qua hoàn toàn giá trị cũ.
2. Giữ nguyên giá trị cũ và bỏ qua giá trị mới nếu khóa đã tồn tại.
3. Kết hợp giá trị cũ với giá trị mới.

Hãy tìm hiểu từng cách.

#### **Ghi đè giá trị (Overwriting a Value)**

Nếu chúng ta thêm một khóa và giá trị vào Hash Map, sau đó tiếp tục thêm chính khóa đó với một giá trị khác, giá trị cũ sẽ bị thay thế.

Mặc dù code trong Ví dụ 8-23 gọi `insert` hai lần, Hash Map cuối cùng chỉ chứa một cặp khóa-giá trị vì cả hai lần đều sử dụng khóa của đội Blue.

**Ví dụ 8-23: Thay thế giá trị được lưu trữ bằng một khóa cụ thể.**

```
fn main() {
    use std::collections::HashMap;

    let mut scores = HashMap::new();

    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Blue"), 25);

    println!("{scores:?}");
}
```

Kết quả:

```
{"Blue": 25}
```

Giá trị ban đầu `10` đã bị ghi đè bằng giá trị mới `25`.

#### **Chỉ thêm khóa và giá trị nếu khóa chưa tồn tại (Adding a Key and Value Only If a Key Isn't Present)**

Một tình huống thường gặp là kiểm tra xem một khóa đã tồn tại trong Hash Map hay chưa, sau đó thực hiện các hành động tương ứng:

- Nếu khóa đã tồn tại, giữ nguyên giá trị hiện tại.
- Nếu khóa chưa tồn tại, thêm khóa cùng giá trị mới vào Hash Map.

Hash Map cung cấp một API đặc biệt cho trường hợp này, được gọi là `entry`.

Phương thức `entry` nhận khóa mà chúng ta muốn kiểm tra làm tham số.

Giá trị trả về của `entry` là một Enum có tên `Entry`, đại diện cho một giá trị có thể đã tồn tại hoặc chưa tồn tại trong Hash Map.

Giả sử chúng ta muốn kiểm tra xem khóa của đội Yellow đã có giá trị hay chưa.

Nếu chưa có, chúng ta muốn thêm giá trị `50`. Chúng ta cũng thực hiện điều tương tự với đội Blue.

Sử dụng API `entry`, code sẽ như trong Ví dụ 8-24.

**Ví dụ 8-24: Sử dụng phương thức&#x20;**`entry`**&#x20;để chỉ thêm giá trị khi khóa chưa tồn tại.**

```
fn main() {
    use std::collections::HashMap;

    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);

    scores.entry(String::from("Yellow")).or_insert(50);
    scores.entry(String::from("Blue")).or_insert(50);

    println!("{scores:?}");
}
```

Phương thức `or_insert` của `Entry` được định nghĩa để trả về một tham chiếu mutable đến giá trị tương ứng với khóa:

- Nếu khóa đã tồn tại, trả về tham chiếu mutable đến giá trị hiện tại.
- Nếu khóa chưa tồn tại, thêm tham số được truyền vào làm giá trị mới và trả về tham chiếu mutable đến giá trị vừa thêm.

Cách sử dụng này rõ ràng hơn nhiều so với việc tự viết logic kiểm tra và thêm dữ liệu.

Ngoài ra, nó còn tương thích tốt hơn với Borrow Checker.

Khi chạy Ví dụ 8-24, kết quả sẽ là:

```
{"Yellow": 50, "Blue": 10}
```

Lần gọi `entry` đầu tiên sẽ thêm khóa của đội Yellow với giá trị `50` vì đội này chưa có giá trị trong Hash Map.

Lần gọi `entry` thứ hai không làm thay đổi Hash Map vì đội Blue đã có giá trị `10`.

#### **Cập nhật giá trị dựa trên giá trị cũ (Updating a Value Based on the Old Value)**

Một trường hợp sử dụng Hash Map phổ biến khác là tìm kiếm giá trị của một khóa rồi cập nhật nó dựa trên giá trị hiện tại.

Ví dụ, trong Ví dụ 8-25, chúng ta viết chương trình đếm số lần xuất hiện của từng từ trong một đoạn văn bản.

Chúng ta sử dụng Hash Map với:

- Key: Từ cần đếm.
- Value: Số lần từ đó xuất hiện.

Mỗi khi gặp một từ, chúng ta tăng giá trị tương ứng lên `1`.

Nếu đây là lần đầu tiên từ đó xuất hiện, chúng ta sẽ thêm nó vào Hash Map với giá trị ban đầu là `0`.

**Ví dụ 8-25: Đếm số lần xuất hiện của các từ bằng Hash Map.**

```
fn main() {
    use std::collections::HashMap;

    let text = "hello world wonderful world";

    let mut map = HashMap::new();

    for word in text.split_whitespace() {
        let count = map.entry(word).or_insert(0);
        *count += 1;
    }

    println!("{map:?}");
}
```

Kết quả:

```
{"world": 2, "hello": 1, "wonderful": 1}
```

Bạn có thể thấy các cặp khóa-giá trị được in ra theo thứ tự khác nhau vì việc duyệt Hash Map không đảm bảo thứ tự cố định.

Hãy tìm hiểu kỹ hơn một số điểm trong đoạn code này.

**1. Phương thức&#x20;**`split_whitespace()`

Phương thức `split_whitespace()` trả về một Iterator chứa các String Slice được tách ra từ giá trị `text` dựa trên các ký tự khoảng trắng.

Với chuỗi:

```
"hello world wonderful world"
```

Iterator sẽ lần lượt trả về:

```
hello
world
wonderful
world
```

**2. Phương thức&#x20;**`or_insert(0)`

Phương thức `or_insert` trả về một tham chiếu mutable (`&mut V`) đến giá trị tương ứng với khóa được chỉ định.

Nếu khóa chưa tồn tại, phương thức sẽ thêm khóa với giá trị ban đầu là `0`.

Trong ví dụ, chúng ta lưu tham chiếu mutable này vào biến `count`.

**3. Toán tử giải tham chiếu&#x20;**`*`

Vì `count` là một tham chiếu mutable, chúng ta cần sử dụng toán tử dấu sao `*` để giải tham chiếu trước khi thay đổi giá trị mà nó trỏ đến.

```
*count += 1;
```

Có nghĩa là lấy giá trị hiện tại, cộng thêm `1` rồi cập nhật lại giá trị đó.

Tham chiếu mutable sẽ ra khỏi phạm vi hoạt động khi kết thúc vòng lặp `for`, vì vậy tất cả các thay đổi này đều an toàn và tuân thủ các quy tắc Borrowing.

### **8.3.5. Hàm băm (Hashing Functions)**

Theo mặc định, `HashMap` sử dụng một hàm băm có tên là **SipHash**.

Hàm này có khả năng chống lại các cuộc tấn công từ chối dịch vụ (Denial-of-Service – DoS) nhắm vào Hash Table.

SipHash không phải thuật toán băm nhanh nhất hiện có.

Tuy nhiên, việc đánh đổi một phần hiệu năng để có được khả năng bảo mật tốt hơn là lựa chọn đáng giá.

Nếu bạn thực hiện Profiling (phân tích hiệu năng) và nhận thấy hàm băm mặc định quá chậm đối với mục đích sử dụng của mình, bạn có thể chuyển sang một hàm băm khác bằng cách chỉ định một Hasher khác.

Hasher là một kiểu dữ liệu triển khai Trait `BuildHasher`.

Chúng ta sẽ tìm hiểu về Trait và cách triển khai Trait trong Chương 10.

Bạn không nhất thiết phải tự viết một Hasher từ đầu.

Trên [crates.io](https://crates.io/?utm_source=chatgpt.com), có nhiều thư viện do cộng đồng Rust phát triển, cung cấp các Hasher triển khai những thuật toán băm phổ biến.

## **8.4. Tổng kết chương (Summary)**

Vector, String và Hash Map cung cấp rất nhiều chức năng cần thiết trong các chương trình khi bạn cần lưu trữ, truy cập và chỉnh sửa dữ liệu.

Sau khi hoàn thành chương này, bạn đã có đủ kiến thức để thực hiện một số bài tập sau:

**Bài tập 1: Tính Median và Mode**

Cho một danh sách các số nguyên.

Hãy sử dụng Vector để:

- Tìm Median: Giá trị nằm ở vị trí chính giữa sau khi sắp xếp danh sách.
- Tìm Mode: Giá trị xuất hiện nhiều lần nhất trong danh sách. Hash Map sẽ rất hữu ích cho bài tập này.

**Bài tập 2: Chuyển đổi chuỗi sang Pig Latin**

Viết chương trình chuyển đổi các từ trong chuỗi sang Pig Latin.

Quy tắc:

\- Nếu từ bắt đầu bằng một phụ âm, chuyển phụ âm đầu tiên xuống cuối từ và thêm `ay`.

Ví dụ:

```
first → irst-fay
```

\- Nếu từ bắt đầu bằng một nguyên âm, thêm `hay` vào cuối từ.

Ví dụ:

```
apple → apple-hay
```

Hãy chú ý đến các chi tiết liên quan đến mã hóa UTF-8!

**Bài tập 3: Xây dựng giao diện quản lý nhân viên bằng văn bản**

Sử dụng Hash Map và Vector để tạo một giao diện dạng văn bản (Text Interface), cho phép người dùng thêm tên nhân viên vào các phòng ban trong một công ty.

Ví dụ:

```
Add Sally to Engineering
Add Amir to Sales
```

Sau đó, cho phép người dùng:

- Lấy danh sách tất cả nhân viên thuộc một phòng ban.
- Lấy danh sách tất cả nhân viên trong công ty, được phân loại theo phòng ban và sắp xếp theo thứ tự bảng chữ cái.

Tài liệu API của thư viện chuẩn Rust mô tả nhiều phương thức của Vector, String và Hash Map có thể giúp bạn thực hiện các bài tập này.

Chúng ta đang bắt đầu làm việc với những chương trình phức tạp hơn, trong đó các thao tác có thể thất bại.

Vì vậy, đây là thời điểm thích hợp để tìm hiểu về cách xử lý lỗi.

**Nội dung tiếp theo: Chương 9 – Error Handling (Xử lý lỗi).**

## **Tổng kết kiến thức quan trọng của Chương 8**

| Cấu trúc        | Mục đích                              | API quan trọng                                                  |
| --------------- | ------------------------------------- | --------------------------------------------------------------- |
| `Vec<T>`        | Lưu danh sách phần tử cùng kiểu       | `new()`, `push()`, `get()`, `pop()`                             |
| `String`        | Lưu trữ và xử lý văn bản UTF-8        | `new()`, `from()`, `push_str()`, `push()`, `chars()`, `bytes()` |
| `HashMap<K, V>` | Lưu trữ dữ liệu theo cặp khóa-giá trị | `new()`, `insert()`, `get()`, `entry()`, `or_insert()`          |

**Ba điểm quan trọng cần ghi nhớ:**

1. Vector và Hash Map đều lưu trữ dữ liệu trên Heap, đồng thời tuân thủ các quy tắc Ownership và Borrowing.
2. String sử dụng UTF-8 nên không thể truy cập trực tiếp từng ký tự bằng chỉ mục số nguyên.
3. Hash Map rất hữu ích khi cần tìm kiếm và cập nhật dữ liệu dựa trên khóa thay vì vị trí.

Hoàn thành chương 8

*Lưu ý về thuật ngữ:* Các tên API và ví dụ code được giữ nguyên tiếng Anh để bạn có thể đối chiếu trực tiếp với tài liệu Rust và áp dụng vào dự án thực tế.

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
