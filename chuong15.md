# **Con 스마트 Pointer (Con trỏ thông minh)**

Một con trỏ (pointer) là khái niệm chung dùng để chỉ một biến chứa địa chỉ trong bộ nhớ. Địa chỉ này tham chiếu đến hoặc “trỏ đến” một dữ liệu khác. Loại con trỏ phổ biến nhất trong Rust là tham chiếu (reference), mà bạn đã tìm hiểu ở Chương 4. Tham chiếu được biểu thị bằng ký hiệu `&` và thực hiện mượn (borrow) giá trị mà nó trỏ đến. Tham chiếu không có bất kỳ khả năng đặc biệt nào ngoài việc tham chiếu đến dữ liệu và không phát sinh chi phí phụ (overhead).

Ngược lại, con trỏ thông minh (smart pointer) là những cấu trúc dữ liệu hoạt động giống như con trỏ, nhưng có thêm siêu dữ liệu (metadata) và các khả năng bổ sung. Khái niệm con trỏ thông minh không chỉ có trong Rust: chúng bắt nguồn từ C++ và cũng tồn tại trong các ngôn ngữ khác. Rust cung cấp nhiều loại con trỏ thông minh được định nghĩa trong thư viện chuẩn, mang lại những chức năng vượt xa những gì tham chiếu thông thường cung cấp.

Để tìm hiểu khái niệm tổng quát, chúng ta sẽ xem xét một vài ví dụ khác nhau về con trỏ thông minh, bao gồm một kiểu con trỏ thông minh sử dụng cơ chế đếm tham chiếu (reference counting). Loại con trỏ này cho phép dữ liệu có nhiều chủ sở hữu bằng cách theo dõi số lượng chủ sở hữu. Khi không còn chủ sở hữu nào, dữ liệu sẽ được giải phóng.

Trong Rust, với các khái niệm về quyền sở hữu (ownership) và mượn (borrowing), giữa tham chiếu và con trỏ thông minh còn có một điểm khác biệt: Trong khi tham chiếu chỉ mượn dữ liệu thì trong nhiều trường hợp, con trỏ thông minh sở hữu dữ liệu mà chúng trỏ đến.

Con trỏ thông minh thường được triển khai bằng các `struct`. Khác với một `struct` thông thường, con trỏ thông minh triển khai hai trait là `Deref` và `Drop`.

- Trait `Deref` cho phép một instance của `struct` con trỏ thông minh hoạt động giống như một tham chiếu. Nhờ đó, bạn có thể viết mã để sử dụng được với cả tham chiếu lẫn con trỏ thông minh.
- Trait `Drop` cho phép bạn tùy chỉnh đoạn mã được thực thi khi một instance của con trỏ thông minh ra khỏi phạm vi hoạt động (scope).

Trong chương này, chúng ta sẽ tìm hiểu cả hai trait này và minh họa lý do tại sao chúng lại quan trọng đối với con trỏ thông minh.

Vì mẫu thiết kế con trỏ thông minh là một mẫu thiết kế tổng quát được sử dụng thường xuyên trong Rust, chương này sẽ không đề cập đến tất cả các loại con trỏ thông minh hiện có. Nhiều thư viện có các loại con trỏ thông minh riêng, và bạn thậm chí có thể tự viết loại của mình. Chúng ta sẽ tìm hiểu những loại con trỏ thông minh phổ biến nhất trong thư viện chuẩn:

- `Box<T>`: Dùng để cấp phát giá trị trên heap.
- `Rc<T>`: Kiểu đếm tham chiếu (reference counting), cho phép nhiều chủ sở hữu cùng sở hữu một dữ liệu.
- `Ref<T>` và `RefMut<T>`: Được truy cập thông qua `RefCell<T>`. Đây là kiểu thực thi các quy tắc mượn tại thời điểm chạy (runtime) thay vì tại thời điểm biên dịch (compile time).

Ngoài ra, chúng ta sẽ tìm hiểu mẫu thiết kế khả năng thay đổi bên trong (interior mutability), trong đó một kiểu dữ liệu bất biến (immutable) cung cấp API cho phép thay đổi giá trị bên trong nó.

Chúng ta cũng sẽ thảo luận về các chu trình tham chiếu (reference cycles): cách chúng có thể gây rò rỉ bộ nhớ (memory leak) và cách ngăn chặn chúng.

Hãy cùng bắt đầu!

**Nguồn:** [The Rust Programming Language – Chapter 15: Smart Pointers](https://doc.rust-lang.org/stable/book/ch15-00-smart-pointers.html?utm_source=chatgpt.com)

---
# **Sử dụng&#x20;**`Box<T>`**&#x20;để trỏ đến dữ liệu trên Heap**

Con trỏ thông minh đơn giản nhất là `Box`, có kiểu được viết là `Box<T>`. `Box` cho phép bạn lưu trữ dữ liệu trên heap thay vì stack. Phần còn lại trên stack là con trỏ trỏ đến dữ liệu trên heap. Tham khảo Chương 4 để ôn lại sự khác biệt giữa stack và heap.

`Box` không có chi phí hiệu năng phụ (performance overhead), ngoài việc lưu trữ dữ liệu trên heap thay vì stack. Tuy nhiên, chúng cũng không có nhiều khả năng bổ sung. Bạn sẽ thường sử dụng `Box` nhất trong các trường hợp sau:

- Khi bạn có một kiểu dữ liệu mà kích thước không thể xác định tại thời điểm biên dịch, nhưng muốn sử dụng giá trị thuộc kiểu đó trong một ngữ cảnh yêu cầu kích thước chính xác.
- Khi bạn có một lượng dữ liệu lớn và muốn chuyển quyền sở hữu (ownership) nhưng vẫn đảm bảo dữ liệu không bị sao chép trong quá trình đó.
- Khi bạn muốn sở hữu một giá trị và chỉ quan tâm rằng kiểu dữ liệu đó triển khai một trait cụ thể, thay vì yêu cầu nó phải thuộc một kiểu cụ thể.

Chúng ta sẽ minh họa trường hợp đầu tiên trong phần **Sử dụng Box để hỗ trợ kiểu dữ liệu đệ quy**.

Trong trường hợp thứ hai, việc chuyển quyền sở hữu một lượng dữ liệu lớn có thể mất nhiều thời gian vì dữ liệu phải được sao chép qua lại trên stack. Để cải thiện hiệu năng trong trường hợp này, chúng ta có thể lưu trữ lượng dữ liệu lớn trên heap bằng `Box`. Khi đó, chỉ một lượng nhỏ dữ liệu con trỏ được sao chép qua lại trên stack, trong khi dữ liệu mà nó tham chiếu vẫn nằm nguyên tại một vị trí trên heap.

Trường hợp thứ ba được gọi là *trait object*. Chương 18 có phần riêng về chủ đề này trong mục **Sử dụng Trait Object để trừu tượng hóa hành vi dùng chung**. Vì vậy, những gì bạn học ở đây sẽ tiếp tục được áp dụng trong phần đó!

### **Lưu trữ dữ liệu trên Heap**

Trước khi thảo luận về trường hợp sử dụng `Box<T>` để lưu trữ dữ liệu trên heap, chúng ta sẽ tìm hiểu cú pháp và cách tương tác với các giá trị được lưu trữ bên trong `Box<T>`.

Listing 15-1 minh họa cách sử dụng `Box` để lưu trữ một giá trị `i32` trên heap.

**Tên file:&#x20;**`src/main.rs`

```rust
fn main() {
    let b = Box::new(5);
    println!("b = {b}");
}
```

*Listing 15-1: Lưu trữ một giá trị `i32` trên heap bằng Box.*

Chúng ta định nghĩa biến `b` có giá trị là một `Box` trỏ đến giá trị `5`, được cấp phát trên heap. Chương trình này sẽ in ra `b = 5`. Trong trường hợp này, chúng ta có thể truy cập dữ liệu bên trong `Box` tương tự như cách truy cập dữ liệu được lưu trữ trên stack.

Giống như bất kỳ giá trị nào có quyền sở hữu, khi một `Box` ra khỏi phạm vi hoạt động (scope), như biến `b` ở cuối hàm `main`, nó sẽ được giải phóng. Việc giải phóng diễn ra đối với cả `Box` (được lưu trên stack) và dữ liệu mà nó trỏ đến (được lưu trên heap).

Việc đưa một giá trị đơn lẻ lên heap không thực sự hữu ích, vì vậy bạn sẽ không thường xuyên sử dụng `Box` riêng lẻ theo cách này. Trong phần lớn trường hợp, lưu trữ các giá trị như một `i32` trên stack, nơi chúng được lưu trữ theo mặc định, sẽ phù hợp hơn.

Hãy cùng xem một trường hợp mà `Box` cho phép chúng ta định nghĩa những kiểu dữ liệu mà nếu không có `Box`, chúng ta sẽ không thể định nghĩa được.

### **Sử dụng Box để hỗ trợ kiểu dữ liệu đệ quy**

Một giá trị thuộc kiểu dữ liệu đệ quy (recursive type) có thể chứa một giá trị khác cùng kiểu với chính nó.

Kiểu dữ liệu đệ quy gây ra vấn đề vì Rust cần biết một kiểu dữ liệu chiếm bao nhiêu bộ nhớ tại thời điểm biên dịch. Tuy nhiên, việc lồng các giá trị của kiểu dữ liệu đệ quy về mặt lý thuyết có thể tiếp tục vô hạn, khiến Rust không thể xác định giá trị đó cần bao nhiêu bộ nhớ.

Vì `Box` có kích thước xác định, chúng ta có thể hỗ trợ các kiểu dữ liệu đệ quy bằng cách chèn một `Box` vào định nghĩa kiểu dữ liệu đệ quy.

Để làm ví dụ về kiểu dữ liệu đệ quy, hãy cùng tìm hiểu danh sách cons (cons list). Đây là một kiểu dữ liệu thường gặp trong các ngôn ngữ lập trình hàm. Kiểu danh sách cons mà chúng ta định nghĩa khá đơn giản, ngoại trừ tính đệ quy. Vì vậy, các khái niệm trong ví dụ này sẽ hữu ích khi bạn gặp những tình huống phức tạp hơn liên quan đến kiểu dữ liệu đệ quy.

#### **Tìm hiểu về Cons List**

Cons list là một cấu trúc dữ liệu bắt nguồn từ ngôn ngữ lập trình Lisp và các biến thể của nó. Cấu trúc này được tạo thành từ các cặp lồng nhau và là phiên bản danh sách liên kết (linked list) của Lisp.

Tên gọi của nó bắt nguồn từ hàm `cons` (viết tắt của *construct function*) trong Lisp. Hàm này tạo một cặp mới từ hai đối số của nó. Bằng cách gọi `cons` với một cặp gồm một giá trị và một cặp khác, chúng ta có thể tạo ra các cons list được cấu thành từ những cặp đệ quy.

Ví dụ, biểu diễn bằng mã giả của một cons list chứa danh sách `1, 2, 3`, trong đó mỗi cặp được đặt trong dấu ngoặc đơn:

```plaintext
(1, (2, (3, Nil)))
```

Mỗi phần tử trong một cons list chứa hai thành phần:

- Giá trị của phần tử hiện tại.
- Phần tử tiếp theo.

Phần tử cuối cùng trong danh sách chỉ chứa một giá trị được gọi là `Nil`, không có phần tử tiếp theo.

Một cons list được tạo ra bằng cách gọi đệ quy hàm `cons`. Tên gọi tiêu chuẩn để biểu thị trường hợp cơ sở (base case) của quá trình đệ quy là `Nil`.

Lưu ý rằng `Nil` không giống với khái niệm `null` hoặc `nil` được đề cập trong Chương 6, vốn biểu thị một giá trị không hợp lệ hoặc không tồn tại.

Cons list không phải là cấu trúc dữ liệu được sử dụng phổ biến trong Rust. Trong hầu hết trường hợp, khi bạn có một danh sách các phần tử trong Rust, `Vec<T>` sẽ là lựa chọn phù hợp hơn.

Các kiểu dữ liệu đệ quy phức tạp hơn có thể hữu ích trong một số tình huống nhất định. Tuy nhiên, bằng cách bắt đầu với cons list trong chương này, chúng ta có thể tìm hiểu cách `Box` cho phép định nghĩa một kiểu dữ liệu đệ quy mà không bị phân tâm bởi những vấn đề phức tạp khác.

Listing 15-2 chứa định nghĩa enum cho một cons list. Lưu ý rằng đoạn mã này hiện chưa thể biên dịch, vì kiểu `List` chưa có kích thước xác định. Chúng ta sẽ minh họa vấn đề này.

**Tên file:&#x20;**`src/main.rs`

```rust
enum List {
    Cons(i32, List),
    Nil,
}

fn main() {}
```

*Listing 15-2: Lần thử đầu tiên định nghĩa enum để biểu diễn cấu trúc dữ liệu cons list chứa các giá trị `i32`.*

Lưu ý: Trong ví dụ này, chúng ta triển khai một cons list chỉ chứa các giá trị `i32`. Chúng ta cũng có thể triển khai nó bằng generics, như đã thảo luận trong Chương 10, để định nghĩa một kiểu cons list có thể lưu trữ giá trị thuộc bất kỳ kiểu dữ liệu nào.

Việc sử dụng kiểu `List` để lưu trữ danh sách `1, 2, 3` sẽ giống như đoạn mã trong Listing 15-3.

**Tên file:&#x20;**`src/main.rs`

```rust
enum List {
    Cons(i32, List),
    Nil,
}

// --snip--

use crate::List::{Cons, Nil};

fn main() {
    let list = Cons(1, Cons(2, Cons(3, Nil)));
}
```

*Listing 15-3: Sử dụng enum `List` để lưu trữ danh sách `1, 2, 3`.*

Giá trị `Cons` đầu tiên chứa `1` và một giá trị `List` khác.

Giá trị `List` này lại là một giá trị `Cons` chứa `2` và một giá trị `List` khác.

Giá trị `List` tiếp theo lại là một giá trị `Cons` chứa `3` và một giá trị `List`, cuối cùng là `Nil`. Đây là biến thể không đệ quy, biểu thị điểm kết thúc của danh sách.

Nếu thử biên dịch đoạn mã trong Listing 15-3, chúng ta sẽ nhận được lỗi được hiển thị trong Listing 15-4.

```plaintext
$ cargo run
   Compiling cons-list v0.1.0 (file:///projects/cons-list)
error[E0072]: recursive type `List` has infinite size
 --> src/main.rs:1:1
  |
1 | enum List {
  | ^^^^^^^^^
2 |     Cons(i32, List),
  |               ---- recursive without indirection
  |
  = help: insert some indirection (e.g., a `Box`, `Rc`, or `&`) to break the cycle
  |
2 |     Cons(i32, Box<List>),
  |               ++++    +

For more information about this error, try `rustc --explain E0072`.
error: could not compile `cons-list` (bin "cons-list") due to 1 previous error
```

*Listing 15-4: Lỗi nhận được khi cố gắng định nghĩa một enum đệ quy.*

Lỗi cho biết kiểu dữ liệu này có “kích thước vô hạn” (infinite size).

Nguyên nhân là chúng ta đã định nghĩa `List` với một biến thể mang tính đệ quy: Nó trực tiếp chứa một giá trị khác thuộc chính kiểu dữ liệu của nó.

Kết quả là Rust không thể xác định cần bao nhiêu bộ nhớ để lưu trữ một giá trị `List`.

Hãy phân tích lý do tại sao lỗi này xảy ra. Trước tiên, chúng ta sẽ tìm hiểu cách Rust xác định lượng bộ nhớ cần thiết để lưu trữ một giá trị thuộc kiểu dữ liệu không đệ quy.

#### **Tính toán kích thước của kiểu dữ liệu không đệ quy**

Hãy nhớ lại enum `Message` mà chúng ta đã định nghĩa trong Listing 6-2 khi thảo luận về cách định nghĩa enum trong Chương 6:

```rust
enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(i32, i32, i32),
}

fn main() {}
```

Để xác định lượng bộ nhớ cần cấp phát cho một giá trị `Message`, Rust kiểm tra từng biến thể để tìm ra biến thể cần nhiều bộ nhớ nhất.

Rust nhận thấy:

- `Message::Quit` không cần bộ nhớ.
- `Message::Move` cần đủ bộ nhớ để lưu trữ hai giá trị `i32`.
- Các biến thể còn lại cũng được kiểm tra tương tự.

Vì tại một thời điểm chỉ có một biến thể được sử dụng, lượng bộ nhớ tối đa mà một giá trị `Message` cần sẽ bằng lượng bộ nhớ cần thiết để lưu trữ biến thể lớn nhất của nó.

Hãy so sánh điều này với những gì xảy ra khi Rust cố gắng xác định lượng bộ nhớ cần thiết cho một kiểu dữ liệu đệ quy như enum `List` trong Listing 15-2.

Trình biên dịch bắt đầu bằng cách kiểm tra biến thể `Cons`, vốn chứa một giá trị kiểu `i32` và một giá trị kiểu `List`.

Do đó, `Cons` cần lượng bộ nhớ bằng kích thước của một `i32` cộng với kích thước của một `List`.

Để xác định kiểu `List` cần bao nhiêu bộ nhớ, trình biên dịch kiểm tra các biến thể, bắt đầu từ biến thể `Cons`.

Biến thể `Cons` chứa một giá trị kiểu `i32` và một giá trị kiểu `List`. Quá trình này tiếp tục vô hạn, như minh họa trong Hình 15-1.

*Hình 15-1: Một `List` vô hạn, bao gồm các biến thể `Cons` lồng nhau vô hạn.*

#### **Tạo kiểu dữ liệu đệ quy có kích thước xác định**

Vì Rust không thể xác định lượng bộ nhớ cần cấp phát cho các kiểu dữ liệu được định nghĩa đệ quy, trình biên dịch đưa ra lỗi cùng với gợi ý hữu ích sau:

```plaintext
help: insert some indirection (e.g., a `Box`, `Rc`, or `&`) to break the cycle
  |
2 |     Cons(i32, Box<List>),
  |               ++++    +
```

Trong gợi ý này, *indirection* (tham chiếu gián tiếp) có nghĩa là thay vì lưu trữ trực tiếp một giá trị, chúng ta nên thay đổi cấu trúc dữ liệu để lưu trữ giá trị đó một cách gián tiếp thông qua một con trỏ trỏ đến nó.

Vì `Box<T>` là một con trỏ nên Rust luôn biết một `Box<T>` cần bao nhiêu bộ nhớ: Kích thước của con trỏ không thay đổi dựa trên lượng dữ liệu mà nó trỏ đến.

Điều này có nghĩa là chúng ta có thể đặt một `Box<T>` bên trong biến thể `Cons` thay vì trực tiếp đặt một giá trị `List` khác.

`Box<T>` sẽ trỏ đến giá trị `List` tiếp theo được lưu trữ trên heap thay vì nằm bên trong biến thể `Cons`.

Về mặt khái niệm, chúng ta vẫn có một danh sách được tạo thành từ các danh sách lồng nhau. Tuy nhiên, cách triển khai này giống với việc đặt các phần tử cạnh nhau hơn là đặt chúng lồng bên trong nhau.

Chúng ta có thể thay đổi định nghĩa enum `List` trong Listing 15-2 và cách sử dụng `List` trong Listing 15-3 thành đoạn mã trong Listing 15-5. Đoạn mã này sẽ biên dịch thành công.

**Tên file:&#x20;**`src/main.rs`

```rust
enum List {
    Cons(i32, Box<List>),
    Nil,
}

use crate::List::{Cons, Nil};

fn main() {
    let list = Cons(1, Box::new(Cons(2, Box::new(Cons(3, Box::new(Nil))))));
}
```

*Listing 15-5: Định nghĩa `List` sử dụng `Box<T>` để có kích thước xác định.*

Biến thể `Cons` cần lượng bộ nhớ bằng kích thước của một `i32` cộng với bộ nhớ cần thiết để lưu trữ dữ liệu con trỏ của `Box`.

Biến thể `Nil` không lưu trữ giá trị nào, vì vậy nó cần ít bộ nhớ trên stack hơn biến thể `Cons`.

Như vậy, chúng ta biết rằng mọi giá trị `List` đều chiếm lượng bộ nhớ bằng kích thước của một `i32` cộng với kích thước dữ liệu con trỏ của `Box`.

Bằng cách sử dụng `Box`, chúng ta đã phá vỡ chuỗi đệ quy vô hạn, cho phép trình biên dịch xác định được kích thước bộ nhớ cần thiết để lưu trữ một giá trị `List`.

Hình 15-2 minh họa hình dạng của biến thể `Cons` sau khi thay đổi.

*Hình 15-2: Một `List` không còn có kích thước vô hạn vì `Cons` chứa một `Box`.*

`Box` chỉ cung cấp khả năng tham chiếu gián tiếp (indirection) và cấp phát bộ nhớ trên heap. Chúng không có các khả năng đặc biệt khác như những gì chúng ta sẽ thấy ở các kiểu con trỏ thông minh khác.

Chúng cũng không phát sinh chi phí hiệu năng phụ từ những khả năng đặc biệt đó. Vì vậy, `Box` có thể hữu ích trong những trường hợp như cons list, nơi chúng ta chỉ cần tính năng tham chiếu gián tiếp.

Chúng ta sẽ tìm hiểu thêm các trường hợp sử dụng `Box` trong Chương 18.

Kiểu `Box<T>` là một con trỏ thông minh vì nó triển khai trait `Deref`, cho phép các giá trị `Box<T>` được sử dụng giống như các tham chiếu.

Khi một giá trị `Box<T>` ra khỏi phạm vi hoạt động (scope), dữ liệu trên heap mà `Box` trỏ đến cũng được dọn dẹp, nhờ vào việc triển khai trait `Drop`.

Hai trait này sẽ còn đóng vai trò quan trọng hơn đối với các chức năng mà những kiểu con trỏ thông minh khác cung cấp, vốn sẽ được thảo luận trong phần còn lại của chương này.

Hãy cùng tìm hiểu chi tiết hơn về hai trait này.

**Nguồn:** [The Rust Programming Language – Using Box\<T> to Point to Data on the Heap](https://doc.rust-lang.org/stable/book/ch15-01-box.html?utm_source=chatgpt.com)

---
# **Chương 15.2 – Sử dụng con trỏ thông minh như tham chiếu thông thường**

## **1. Toán tử giải tham chiếu&#x20;**`*`

Toán tử `*` dùng để lấy giá trị mà một tham chiếu hoặc con trỏ đang trỏ đến.

```rust
fn main() {
    let x = 5;
    let y = &x;

    assert_eq!(5, x);
    assert_eq!(5, *y);
}
```

- `y = &x`: Tạo tham chiếu đến `x`.
- `*y`: Lấy giá trị mà `y` trỏ đến.

## **2. Sử dụng&#x20;**`Box<T>`**&#x20;với&#x20;**`*`

`Box<T>` cũng hỗ trợ toán tử `*` giống tham chiếu.

```rust
fn main() {
    let x = 5;
    let y = Box::new(x);

    assert_eq!(5, x);
    assert_eq!(5, *y);
}
```

`Box::new(x)` tạo một `Box` chứa giá trị `x`. Có thể dùng `*y` để lấy giá trị bên trong.

## **3. Tự định nghĩa con trỏ thông minh**

Tạo `MyBox<T>`:

```rust
struct MyBox<T>(T);

impl<T> MyBox<T> {
    fn new(x: T) -> MyBox<T> {
        MyBox(x)
    }
}
```

Nếu sử dụng `*` với `MyBox<T>`, chương trình sẽ báo lỗi vì kiểu này chưa hỗ trợ giải tham chiếu.

Muốn hỗ trợ toán tử `*`, cần triển khai trait `Deref`.

## **4. Triển khai trait&#x20;**`Deref`

```rust
use std::ops::Deref;

impl<T> Deref for MyBox<T> {
    type Target = T;

    fn deref(&self) -> &Self::Target {
        &self.0
    }
}
```

Ý nghĩa:

- `Deref`: Cho phép sử dụng toán tử `*`.
- `Target = T`: Kiểu dữ liệu mà con trỏ trỏ đến.
- `deref()`: Trả về tham chiếu đến dữ liệu bên trong `MyBox`.

Khi viết:

```rust
*y
```

Rust thực chất xử lý tương đương:

```rust
*(y.deref())
```

Nhờ đó, `MyBox<T>` có thể được sử dụng tương tự tham chiếu thông thường.

## **5. Deref Coercion (Tự động chuyển đổi tham chiếu)**

Deref coercion là cơ chế Rust tự động chuyển đổi tham chiếu giữa các kiểu dữ liệu khi kiểu đó triển khai `Deref`.

Ví dụ:

```rust
fn hello(name: &str) {
    println!("Hello, {name}!");
}

fn main() {
    let m = Box::new(String::from("Rust"));
    hello(&m);
}
```

Ở đây:

- `&m` có kiểu `&Box<String>`.
- Rust tự chuyển `&Box<String>` → `&String` → `&str`.
- Vì vậy, có thể truyền trực tiếp `&m` vào hàm `hello`.

Không cần tự chuyển đổi bằng `*` hoặc `&`.

Deref coercion được thực hiện tại thời điểm biên dịch nên không phát sinh chi phí hiệu năng khi chạy.

## **6. Deref và DerefMut**

Rust có hai trait:

| Trait      | Chức năng                       |
| ---------- | ------------------------------- |
| `Deref`    | Giải tham chiếu bất biến        |
| `DerefMut` | Giải tham chiếu có thể thay đổi |

Rust hỗ trợ 3 trường hợp chuyển đổi:

1. `&T` → `&U` nếu `T` triển khai `Deref<Target = U>`.
2. `&mut T` → `&mut U` nếu `T` triển khai `DerefMut<Target = U>`.
3. `&mut T` → `&U` nếu `T` triển khai `Deref<Target = U>`.

**Lưu ý:**

- Có thể chuyển tham chiếu có thể thay đổi thành tham chiếu bất biến.
- Không thể chuyển tham chiếu bất biến thành tham chiếu có thể thay đổi vì vi phạm quy tắc Borrowing của Rust.

## **Tổng kết**

| Khái niệm      | Ý nghĩa                                   |
| -------------- | ----------------------------------------- |
| `*`            | Lấy giá trị mà con trỏ trỏ đến            |
| `Deref`        | Cho phép kiểu dữ liệu hỗ trợ `*`          |
| `DerefMut`     | Cho phép giải tham chiếu có thể thay đổi  |
| Deref coercion | Tự động chuyển đổi tham chiếu tương thích |

**Điểm cần nhớ:** `Deref` giúp con trỏ thông minh hoạt động giống tham chiếu thông thường. Deref coercion giúp Rust tự động chuyển đổi kiểu tham chiếu, giảm việc phải viết `*` và `&` thủ công.

---
# **Chương 15.3 – Dọn dẹp bộ nhớ với trait&#x20;**`Drop`

## **1. Trait&#x20;**`Drop`**&#x20;là gì?**

`Drop` cho phép tùy chỉnh hành động được thực hiện khi một biến ra khỏi phạm vi hoạt động (scope).

Thường dùng để giải phóng tài nguyên như:

- Bộ nhớ.
- File đang mở.
- Kết nối mạng.
- Lock.

Rust tự động gọi `drop()` khi biến không còn được sử dụng và ra khỏi scope. Không cần tự giải phóng tài nguyên thủ công.

## **2. Triển khai trait&#x20;**`Drop`

Để sử dụng `Drop`, triển khai phương thức `drop(&mut self)`.

```rust
struct CustomSmartPointer {
    data: String,
}

impl Drop for CustomSmartPointer {
    fn drop(&mut self) {
        println!("Dropping: {}", self.data);
    }
}

fn main() {
    let c = CustomSmartPointer {
        data: String::from("my stuff"),
    };

    let d = CustomSmartPointer {
        data: String::from("other stuff"),
    };

    println!("Created");
}
```

Kết quả:

```plaintext
Created
Dropping: other stuff
Dropping: my stuff
```

**Điểm cần nhớ:**

- Rust tự động gọi `drop()` khi biến ra khỏi scope.
- Các biến được giải phóng theo thứ tự ngược với thứ tự khởi tạo (LIFO).
- `d` được giải phóng trước `c`.

## **3. Chủ động giải phóng bằng&#x20;**`std::mem::drop`

Thông thường Rust tự động giải phóng tài nguyên khi biến ra khỏi scope.

Nhưng đôi khi chúng ta muốn giải phóng sớm hơn, ví dụ: giải phóng Lock để đoạn code khác có thể sử dụng.

Không được gọi trực tiếp:

```rust
c.drop(); // Lỗi
```

Thay vào đó, sử dụng:

```rust
drop(c);
```

Ví dụ:

```rust
fn main() {
    let c = CustomSmartPointer {
        data: String::from("some data"),
    };

    println!("Created");

    drop(c);

    println!("Dropped before end of main");
}
```

Kết quả:

```plaintext
Created
Dropping: some data
Dropped before end of main
```

`drop(c)` thực chất là hàm `std::mem::drop(c)`.

Khi gọi hàm này:

- Giá trị `c` được giải phóng ngay lập tức.
- Không thể tiếp tục sử dụng `c` vì quyền sở hữu đã được chuyển vào hàm `drop`.
- Rust không giải phóng `c` lần thứ hai khi kết thúc scope.

## **4. Tổng kết**

| Khái niệm               | Ý nghĩa                            |
| ----------------------- | ---------------------------------- |
| `Drop`                  | Trait tùy chỉnh hành động dọn dẹp  |
| `drop(&mut self)`       | Phương thức được Rust tự động gọi  |
| `std::mem::drop(value)` | Chủ động giải phóng giá trị sớm    |
| Scope kết thúc          | Rust tự động giải phóng biến       |
| LIFO                    | Biến tạo sau được giải phóng trước |

**Điểm cần nhớ:**

- `Drop` giúp Rust tự động quản lý việc giải phóng tài nguyên.
- Không gọi trực tiếp `c.drop()`.
- Dùng `drop(c)` nếu muốn giải phóng sớm.
- Kết hợp `Drop` với Ownership giúp tránh giải phóng tài nguyên nhiều lần.

Nguồn: [The Rust Programming Language – Running Code on Cleanup with the Drop Trait](https://doc.rust-lang.org/stable/book/ch15-03-drop.html?utm_source=chatgpt.com)

---
# **Chương 15.4 –&#x20;**`Rc<T>`**: Con trỏ thông minh đếm tham chiếu**

## **1.&#x20;**`Rc<T>`**&#x20;là gì?**

Thông thường, Rust chỉ cho phép một chủ sở hữu (Owner) đối với một giá trị.

Nhưng đôi khi nhiều phần của chương trình cần cùng sở hữu một dữ liệu.

`Rc<T>` (Reference Counting) cho phép nhiều chủ sở hữu cùng chia sẻ một dữ liệu bằng cách đếm số lượng tham chiếu.

- Khi tạo thêm chủ sở hữu: số đếm tăng.
- Khi một chủ sở hữu bị hủy: số đếm giảm.
- Khi số đếm bằng 0: dữ liệu được giải phóng.

**Lưu ý:** `Rc<T>` chỉ sử dụng trong môi trường single-threaded, không an toàn cho nhiều thread.

## **2. Chia sẻ dữ liệu với&#x20;**`Rc<T>`

Nếu sử dụng `Box<T>`, dữ liệu chỉ có một chủ sở hữu. Không thể chuyển quyền sở hữu cùng một dữ liệu cho hai danh sách.

Ví dụ:

```rust
enum List {
    Cons(i32, Box<List>),
    Nil,
}

use crate::List::{Cons, Nil};

fn main() {
    let a = Cons(5, Box::new(Cons(10, Box::new(Nil))));
    let b = Cons(3, Box::new(a));
    let c = Cons(4, Box::new(a)); // Lỗi
}
```

Lỗi xảy ra vì khi đưa `a` vào `b`, quyền sở hữu của `a` đã được chuyển sang `b`. Vì vậy, không thể tiếp tục sử dụng `a` để tạo `c`.

**Giải pháp:** Sử dụng `Rc<T>` thay cho `Box<T>`.

```rust
enum List {
    Cons(i32, Rc<List>),
    Nil,
}

use crate::List::{Cons, Nil};
use std::rc::Rc;

fn main() {
    let a = Rc::new(Cons(5, Rc::new(Cons(10, Rc::new(Nil)))));

    let b = Cons(3, Rc::clone(&a));
    let c = Cons(4, Rc::clone(&a));
}
```

Kết quả:

- `a`, `b`, `c` cùng chia sẻ dữ liệu của danh sách `a`.
- `Rc::clone(&a)` tạo thêm một chủ sở hữu.
- Dữ liệu chỉ được giải phóng khi không còn chủ sở hữu nào.

**Lưu ý:** `Rc::clone()` chỉ tăng số lượng tham chiếu, không sao chép toàn bộ dữ liệu (deep copy), nên có chi phí thấp.

## **3. Kiểm tra số lượng tham chiếu**

Sử dụng `Rc::strong_count()` để kiểm tra số lượng chủ sở hữu hiện tại.

```rust
use std::rc::Rc;

fn main() {
    let a = Rc::new(5);

    println!("{}", Rc::strong_count(&a)); // 1

    let b = Rc::clone(&a);
    println!("{}", Rc::strong_count(&a)); // 2

    {
        let c = Rc::clone(&a);
        println!("{}", Rc::strong_count(&a)); // 3
    }

    println!("{}", Rc::strong_count(&a)); // 2
}
```

Kết quả:

```plaintext
1
2
3
2
```

Giải thích:

| Thao tác            | Số lượng tham chiếu |
| ------------------- | ------------------- |
| Tạo `a`             | 1                   |
| Clone `a` thành `b` | 2                   |
| Clone `a` thành `c` | 3                   |
| `c` ra khỏi scope   | 2                   |

Rust tự động giảm số đếm thông qua trait `Drop` khi một `Rc<T>` ra khỏi scope.

Khi `b` và `a` cũng ra khỏi scope, số đếm về 0 và dữ liệu được giải phóng.

## **4. Giới hạn của&#x20;**`Rc<T>`

`Rc<T>` chỉ cho phép nhiều chủ sở hữu đọc dữ liệu thông qua tham chiếu bất biến.

Không thể trực tiếp thay đổi dữ liệu bên trong `Rc<T>`.

Lý do: Nếu nhiều chủ sở hữu cùng thay đổi một dữ liệu, có thể vi phạm quy tắc Borrowing, gây ra dữ liệu không nhất quán.

Nếu muốn vừa chia sẻ vừa thay đổi dữ liệu, Rust cung cấp `RefCell<T>`. Chúng ta sẽ tìm hiểu ở phần tiếp theo.

## **Tổng kết**

| Thành phần           | Chức năng                                      |
| -------------------- | ---------------------------------------------- |
| `Rc<T>`              | Cho phép nhiều chủ sở hữu cùng chia sẻ dữ liệu |
| `Rc::new()`          | Tạo dữ liệu được quản lý bởi `Rc`              |
| `Rc::clone()`        | Tăng số lượng tham chiếu                       |
| `Rc::strong_count()` | Kiểm tra số lượng chủ sở hữu                   |
| `Drop`               | Tự động giảm số lượng tham chiếu               |
| Số đếm = 0           | Giải phóng dữ liệu                             |

**Điểm cần nhớ:**

- `Box<T>`: Một chủ sở hữu.
- `Rc<T>`: Nhiều chủ sở hữu, chỉ đọc dữ liệu.
- `Rc<T>` phù hợp khi nhiều phần của chương trình cần chia sẻ cùng một dữ liệu mà không biết phần nào sẽ sử dụng cuối cùng.
- `Rc<T>` không hỗ trợ chia sẻ an toàn giữa nhiều thread.

**Nguồn:** [The Rust Programming Language – Rc\<T>, the Reference-Counted Smart Pointer](https://doc.rust-lang.org/stable/book/ch15-04-rc.html?utm_source=chatgpt.com)

---

# **Chương 15.5 – Interior Mutability (Khả năng thay đổi bên trong)**

## **1. Interior Mutability là gì?**

Interior Mutability là cơ chế cho phép thay đổi dữ liệu bên trong một kiểu dữ liệu, ngay cả khi kiểu dữ liệu đó được xem là bất biến (immutable).

Thông thường, Rust không cho phép thay đổi dữ liệu thông qua tham chiếu bất biến `&T`.

Tuy nhiên, với Interior Mutability, Rust cho phép kiểm tra các quy tắc Borrowing tại **runtime thay vì compile time**.

Cơ chế này hữu ích khi bạn biết rằng việc thay đổi dữ liệu là an toàn, nhưng trình biên dịch không thể chứng minh điều đó.

## **2.&#x20;**`RefCell<T>`**&#x20;– Kiểm tra Borrowing tại runtime**

`RefCell<T>` cung cấp khả năng thay đổi dữ liệu bên trong, đồng thời kiểm tra quy tắc Borrowing khi chương trình chạy.

So sánh:

| Cơ chế                                 | Thời điểm kiểm tra |
| -------------------------------------- | ------------------ |
| Tham chiếu thông thường `&T`, `&mut T` | Compile time       |
| `RefCell<T>`                           | Runtime            |

`RefCell<T>` vẫn tuân thủ quy tắc Borrowing:

- Có thể có nhiều tham chiếu bất biến.
- Hoặc chỉ có một tham chiếu khả biến.
- Không thể đồng thời có tham chiếu bất biến và khả biến.

Nếu vi phạm, chương trình sẽ panic tại runtime thay vì báo lỗi khi biên dịch.

## **3. Sử dụng&#x20;**`RefCell<T>`

Ví dụ:

```rust
use std::cell::RefCell;

fn main() {
    let value = RefCell::new(5);

    *value.borrow_mut() = 10;

    println!("{}", value.borrow());
}
```

Kết quả:

```plaintext
10
```

Giải thích:

- `RefCell::new(5)`: Tạo dữ liệu có giá trị `5`.
- `borrow()`: Mượn dữ liệu bất biến.
- `borrow_mut()`: Mượn dữ liệu có thể thay đổi.
- `*`: Truy cập giá trị bên trong để thay đổi.

Hai phương thức `borrow()` và `borrow_mut()` trả về `Ref<T>` và `RefMut<T>` tương ứng.

Nếu vi phạm quy tắc Borrowing, `RefCell<T>` sẽ panic tại runtime.

## **4. Kết hợp&#x20;**`Rc<T>`**&#x20;và&#x20;**`RefCell<T>`

Hai kiểu này có thể kết hợp để giải quyết trường hợp:

- Nhiều phần của chương trình cùng sở hữu dữ liệu.
- Dữ liệu vẫn cần được thay đổi.

Ví dụ:

```rust
use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let value = Rc::new(RefCell::new(5));

    let a = Rc::clone(&value);
    let b = Rc::clone(&value);

    *a.borrow_mut() += 10;
    *b.borrow_mut() += 20;

    println!("{}", value.borrow());
}
```

Kết quả:

```plaintext
35
```

Giải thích:

- `Rc<T>`: Cho phép nhiều chủ sở hữu cùng chia sẻ dữ liệu.
- `RefCell<T>`: Cho phép thay đổi dữ liệu thông qua cơ chế kiểm tra runtime.
- `Rc::clone()`: Tạo thêm chủ sở hữu.
- `borrow_mut()`: Thay đổi dữ liệu bên trong.

Cả `a`, `b` và `value` đều chia sẻ cùng một dữ liệu. Vì vậy, thay đổi thông qua một biến sẽ ảnh hưởng đến các biến còn lại.

## **3. Ví dụ thực tế: Sử dụng&#x20;**`RefCell<T>`**&#x20;trong kiểm thử**

Rust sử dụng Mock Object để kiểm thử hành vi của chương trình.

Ví dụ, muốn kiểm tra một đối tượng có gửi đúng thông báo hay không. Ta cần lưu lại các thông báo đã gửi.

Vấn đề: Trait `Messenger` yêu cầu `send(&self, msg: &str)`, tức là chỉ nhận tham chiếu bất biến `&self`. Vì vậy, không thể trực tiếp thay đổi `Vec<String>` bên trong.

**Giải pháp:** Sử dụng `RefCell<Vec<String>>`.

```rust
use std::cell::RefCell;

struct MockMessenger {
    sent_messages: RefCell<Vec<String>>,
}

impl MockMessenger {
    fn new() -> MockMessenger {
        MockMessenger {
            sent_messages: RefCell::new(vec![]),
        }
    }
}

impl Messenger for MockMessenger {
    fn send(&self, message: &str) {
        self.sent_messages
            .borrow_mut()
            .push(String::from(message));
    }
}
```

- `RefCell<Vec<String>>`: Cho phép thay đổi danh sách bên trong.
- `borrow_mut()`: Lấy quyền truy cập có thể thay đổi.
- `push()`: Thêm thông báo vào danh sách.

Đây là ứng dụng thực tế của Interior Mutability: bên ngoài vẫn sử dụng `&self`, nhưng bên trong vẫn có thể thay đổi dữ liệu.

## **4.&#x20;**`Ref<T>`**&#x20;và&#x20;**`RefMut<T>`

Hai phương thức của `RefCell<T>`:

| Phương thức    | Kiểu trả về | Chức năng            |
| -------------- | ----------- | -------------------- |
| `borrow()`     | `Ref<T>`    | Mượn bất biến        |
| `borrow_mut()` | `RefMut<T>` | Mượn có thể thay đổi |

Cả `Ref<T>` và `RefMut<T>` đều triển khai `Deref`, nên có thể sử dụng toán tử `*` để truy cập dữ liệu.

`RefCell<T>` theo dõi số lượng lượt mượn đang hoạt động:

- Nhiều `Ref<T>` được phép tồn tại đồng thời.
- Chỉ một `RefMut<T>` được phép tồn tại.
- Không được kết hợp `Ref<T>` và `RefMut<T>` cùng lúc.

Nếu vi phạm, chương trình sẽ `panic!` tại runtime.

## **5. Kết hợp&#x20;**`Rc<T>`**&#x20;và&#x20;**`RefCell<T>`

Khi cần vừa chia sẻ dữ liệu cho nhiều chủ sở hữu, vừa cho phép thay đổi dữ liệu, có thể kết hợp hai kiểu:

```rust
use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let value = Rc::new(RefCell::new(5));

    let a = Rc::clone(&value);
    let b = Rc::clone(&value);

    *a.borrow_mut() += 10;
    *b.borrow_mut() += 20;

    println!("{}", value.borrow());
}
```

Kết quả:

```plaintext
35
```

Ý nghĩa:

- `Rc<T>`: Cho phép nhiều chủ sở hữu cùng chia sẻ dữ liệu.
- `RefCell<T>`: Cho phép thay đổi dữ liệu tại runtime.
- `Rc::clone()`: Tạo thêm chủ sở hữu, không sao chép dữ liệu bên trong.
- `borrow_mut()`: Thay đổi dữ liệu được chia sẻ.

Cả `a`, `b` và `value` đều truy cập cùng một dữ liệu.

## **6. Tổng kết**

| Kiểu dữ liệu     | Ownership        | Thay đổi dữ liệu | Kiểm tra Borrowing |
| ---------------- | ---------------- | ---------------- | ------------------ |
| `Box<T>`         | Một chủ sở hữu   | Có               | Compile time       |
| `Rc<T>`          | Nhiều chủ sở hữu | Không            | Compile time       |
| `RefCell<T>`     | Một chủ sở hữu   | Có               | Runtime            |
| `Rc<RefCell<T>>` | Nhiều chủ sở hữu | Có               | Runtime            |

**Điểm cần nhớ:**

- `RefCell<T>` cho phép thay đổi dữ liệu bên trong dù biến bên ngoài bất biến.
- Các quy tắc Borrowing vẫn được giữ nguyên, chỉ khác là kiểm tra tại runtime.
- Vi phạm quy tắc sẽ gây `panic!`, không phải lỗi biên dịch.
- `Rc<RefCell<T>>` kết hợp chia sẻ dữ liệu và khả năng thay đổi dữ liệu.
- `RefCell<T>` chỉ dùng cho single-threaded. Trong môi trường đa luồng, có thể sử dụng `Mutex<T>`.

**Nguồn:** [The Rust Programming Language – RefCell\<T> and the Interior Mutability Pattern](https://doc.rust-lang.org/stable/book/ch15-05-interior-mutability.html?utm_source=chatgpt.com)

---

# **Chương 15.6 – Reference Cycles (Vòng tham chiếu)**

## **1. Reference Cycle là gì?**

Reference Cycle xảy ra khi các đối tượng tham chiếu lẫn nhau, tạo thành một vòng lặp.

Khi sử dụng `Rc<T>`, dữ liệu chỉ được giải phóng khi số lượng strong reference bằng `0`.

Nếu các đối tượng tham chiếu lẫn nhau, số đếm có thể không bao giờ về `0`, dẫn đến **Memory Leak (rò rỉ bộ nhớ)**.

Ví dụ:

- `A` tham chiếu đến `B`.
- `B` tham chiếu ngược lại `A`.
- Cả hai không thể được giải phóng.

## **2. Tạo Reference Cycle**

Kết hợp `Rc<T>` và `RefCell<T>` có thể tạo ra vòng tham chiếu.

```rust
use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug)]
enum List {
    Cons(i32, RefCell<Rc<List>>),
    Nil,
}
```

Trong đó:

- `Rc<List>`: Cho phép nhiều chủ sở hữu.
- `RefCell`: Cho phép thay đổi dữ liệu tại runtime.
- `RefCell<Rc<List>>`: Có thể thay đổi danh sách mà một phần tử đang tham chiếu đến.

Ví dụ tạo vòng tham chiếu:

```rust
let a = Rc::new(Cons(5, RefCell::new(Rc::new(Nil))));

let b = Rc::new(Cons(10, RefCell::new(Rc::clone(&a))));

if let Cons(_, link) = &*a {
    *link.borrow_mut() = Rc::clone(&b);
}
```

Kết quả quan hệ:

A

**Cons(5)**

B

**Cons(10)**

Tham chiếu ngược lại A

Cả hai cùng giữ strong reference đến nhau.

Khi kết thúc scope:

- `a` giảm strong count từ 2 xuống 1.
- `b` giảm strong count từ 2 xuống 1.
- Không đối tượng nào được giải phóng.

Đây chính là Memory Leak.

## **3. Ngăn Reference Cycle bằng&#x20;**`Weak<T>`

Rust cung cấp `Weak<T>` để tạo tham chiếu yếu.

Khác với `Rc<T>`:

| Đặc điểm             | `Rc<T>` | `Weak<T>` |
| -------------------- | ------- | --------- |
| Sở hữu dữ liệu       | Có      | Không     |
| Tăng `strong_count`  | Có      | Không     |
| Tăng `weak_count`    | Không   | Có        |
| Ngăn Reference Cycle | Không   | Có thể    |

Sử dụng:

- `Rc::clone()`: Tạo strong reference.
- `Rc::downgrade()`: Tạo weak reference.
- `upgrade()`: Chuyển `Weak<T>` thành `Option<Rc<T>>`.

`upgrade()` trả về:

- `Some(Rc<T>)`: Dữ liệu vẫn tồn tại.
- `None`: Dữ liệu đã được giải phóng.

## **4. Ví dụ: Cấu trúc Tree với Parent và Children**

Một node trong cây có thể có nhiều node con và một node cha.

Quy tắc sở hữu hợp lý:

- Parent sở hữu Children.
- Child chỉ tham chiếu đến Parent, không sở hữu Parent.

Vì vậy:

- `children` sử dụng `Rc<Node>`.
- `parent` sử dụng `Weak<Node>`.

```rust
use std::cell::RefCell;
use std::rc::{Rc, Weak};

#[derive(Debug)]
struct Node {
    value: i32,
    parent: RefCell<Weak<Node>>,
    children: RefCell<Vec<Rc<Node>>>,
}
```

Khởi tạo:

```rust
let leaf = Rc::new(Node {
    value: 3,
    parent: RefCell::new(Weak::new()),
    children: RefCell::new(vec![]),
});

let branch = Rc::new(Node {
    value: 5,
    parent: RefCell::new(Weak::new()),
    children: RefCell::new(vec![Rc::clone(&leaf)]),
});

*leaf.parent.borrow_mut() = Rc::downgrade(&branch);
```

Quan hệ:

Parent – branch

**Node(5)**

Rc – Sở hữu

Child – leaf

**Node(3)**

Weak – Không sở hữu Parent

Nhờ sử dụng `Weak<Node>` cho quan hệ Parent, chúng ta tránh được Reference Cycle.

## **5. Kiểm tra strong_count và weak_count**

Có thể kiểm tra số lượng tham chiếu bằng:

```rust
Rc::strong_count(&value);
Rc::weak_count(&value);
```

Khi `branch` ra khỏi scope:

- Strong count của `branch` về `0`.
- Node `branch` được giải phóng.
- Weak reference từ `leaf.parent` không ngăn việc giải phóng.
- Gọi `upgrade()` trên `leaf.parent` sẽ nhận `None`.

## **6. Tổng kết**

| Khái niệm         | Ý nghĩa                                              |
| ----------------- | ---------------------------------------------------- |
| Reference Cycle   | Các đối tượng tham chiếu lẫn nhau tạo thành vòng lặp |
| Memory Leak       | Bộ nhớ không được giải phóng                         |
| `Rc<T>`           | Chia sẻ quyền sở hữu                                 |
| `Weak<T>`         | Tham chiếu không sở hữu                              |
| `Rc::downgrade()` | Tạo Weak reference                                   |
| `upgrade()`       | Thử lấy lại Rc từ Weak                               |
| `strong_count()`  | Đếm strong reference                                 |
| `weak_count()`    | Đếm weak reference                                   |

**Điểm cần nhớ:**

- `Rc<T>` có thể gây Memory Leak nếu tạo Reference Cycle.
- `Weak<T>` giúp phá vỡ vòng sở hữu.
- Trong cấu trúc Tree, Parent thường sở hữu Child bằng `Rc`, còn Child tham chiếu Parent bằng `Weak`.
- `Weak<T>` không giữ dữ liệu tồn tại sau khi tất cả strong reference bị giải phóng.

## **Tổng kết chương 15 – Smart Pointers**

| Kiểu         | Chức năng chính                                  |
| ------------ | ------------------------------------------------ |
| `Box<T>`     | Lưu dữ liệu trên Heap                            |
| `Rc<T>`      | Nhiều chủ sở hữu                                 |
| `RefCell<T>` | Thay đổi dữ liệu, kiểm tra Borrowing tại runtime |
| `Weak<T>`    | Tham chiếu không sở hữu                          |
| `Deref`      | Hỗ trợ toán tử `*`                               |
| `Drop`       | Tự động dọn dẹp tài nguyên                       |

Nguồn: [The Rust Programming Language – Reference Cycles Can Leak Memory](https://doc.rust-lang.org/stable/book/ch15-06-reference-cycles.html?utm_source=chatgpt.com)