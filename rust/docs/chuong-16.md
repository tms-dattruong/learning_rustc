# **Chương 16: Đồng thời an toàn (Fearless Concurrency)**

Một trong những mục tiêu quan trọng của Rust là giúp lập trình đồng thời (*concurrent programming*) an toàn và hiệu quả.

## **1. Concurrent và Parallel là gì?**

- **Concurrent programming (Lập trình đồng thời):** Các phần khác nhau của chương trình thực thi độc lập.
- **Parallel programming (Lập trình song song):** Các phần khác nhau của chương trình thực thi cùng một thời điểm.

Hai khái niệm này ngày càng quan trọng khi máy tính có nhiều bộ xử lý hơn. Tuy nhiên, lập trình trong môi trường này thường khó và dễ phát sinh lỗi.

## **2. Rust giải quyết vấn đề đồng thời như thế nào?**

Ban đầu, nhóm phát triển Rust cho rằng an toàn bộ nhớ và lỗi đồng thời là hai vấn đề riêng biệt.

Sau đó, họ nhận ra hệ thống **Ownership** và **Type System** của Rust có thể giúp giải quyết cả hai vấn đề.

Nhờ kiểm tra ownership và kiểu dữ liệu, nhiều lỗi đồng thời được phát hiện ngay khi biên dịch thay vì khi chương trình đang chạy.

Điều này giúp lập trình viên:

- Phát hiện lỗi sớm, trước khi đưa chương trình vào production.
- Không cần tái hiện những tình huống phức tạp để tìm lỗi runtime.
- Dễ dàng chỉnh sửa và tái cấu trúc code mà ít lo phát sinh lỗi mới.

Rust gọi khả năng này là **Fearless Concurrency** – lập trình đồng thời an toàn, ít lo lỗi.

## **3. Các cách xử lý đồng thời**

Rust cung cấp nhiều công cụ để lựa chọn cách triển khai phù hợp với từng tình huống:

- **Threads:** Tạo nhiều luồng để thực thi nhiều phần code cùng lúc.
- **Message-passing concurrency:** Gửi thông điệp giữa các thread thông qua channels.
- **Shared-state concurrency:** Nhiều thread cùng truy cập một vùng dữ liệu.
- `Send`**&#x20;và&#x20;**`Sync`**:** Hai trait giúp mở rộng các đảm bảo an toàn đồng thời của Rust cho cả kiểu dữ liệu tự định nghĩa và kiểu có sẵn trong standard library.

## **4. Tổng kết**

Điểm quan trọng của chương này là Rust tận dụng **Ownership** và **Type System** để phát hiện nhiều lỗi đồng thời ngay từ thời điểm biên dịch.

Các phần tiếp theo sẽ đi sâu vào threads, channels, shared state và hai trait `Send`, `Sync`.

Nguồn: [Rust Book – Chapter 16: Fearless Concurrency](https://doc.rust-lang.org/stable/book/ch16-00-concurrency.html?utm_source=chatgpt.com)

---

# **Chương 16.1: Sử dụng Threads để chạy code đồng thời**

## **1. Thread là gì?**

Trong hệ điều hành hiện đại, chương trình được chạy trong một **process**. Một process có thể chứa nhiều **thread** – các luồng thực thi độc lập.

Ví dụ: Web server có thể sử dụng nhiều thread để xử lý nhiều request cùng lúc.

Sử dụng nhiều thread giúp tăng hiệu năng nhưng cũng làm chương trình phức tạp hơn vì không đảm bảo thứ tự thực thi. Một số vấn đề thường gặp:

- **Race condition:** Các thread truy cập dữ liệu hoặc tài nguyên theo thứ tự không nhất quán.
- **Deadlock:** Hai thread chờ nhau khiến cả hai không thể tiếp tục.
- **Lỗi khó tái hiện:** Chỉ xuất hiện trong một số tình huống nhất định.

Rust sử dụng mô hình **1:1**: mỗi thread của chương trình tương ứng với một thread của hệ điều hành.

## **2. Tạo thread mới với&#x20;**`thread::spawn`

Sử dụng `thread::spawn` để tạo thread mới. Hàm nhận vào một closure chứa code cần thực thi.

```rust
use std::thread;
use std::time::Duration;

fn main() {
    thread::spawn(|| {
        for i in 1..10 {
            println!("hi number {i} from the spawned thread!");
            thread::sleep(Duration::from_millis(1));
        }
    });

    for i in 1..5 {
        println!("hi number {i} from the main thread!");
        thread::sleep(Duration::from_millis(1));
    }
}
```

- `thread::spawn`: Tạo thread mới.
- `thread::sleep`: Tạm dừng thread trong một khoảng thời gian.
- Hai thread có thể thực thi xen kẽ, nhưng thứ tự không được đảm bảo.

**Lưu ý:** Khi main thread kết thúc, tất cả thread được tạo bằng `spawn` cũng bị dừng, kể cả khi chúng chưa hoàn thành.

## **3. Chờ tất cả thread hoàn thành với&#x20;**`join`

`thread::spawn` trả về `JoinHandle<T>`. Gọi `join()` để chờ thread tương ứng hoàn thành.

```rust
use std::thread;
use std::time::Duration;

fn main() {
    let handle = thread::spawn(|| {
        for i in 1..10 {
            println!("hi number {i} from the spawned thread!");
            thread::sleep(Duration::from_millis(1));
        }
    });

    for i in 1..5 {
        println!("hi number {i} from the main thread!");
        thread::sleep(Duration::from_millis(1));
    }

    handle.join().unwrap();
}
```

- `JoinHandle`: Đại diện cho thread được tạo.
- `join()`: Chặn thread hiện tại cho đến khi thread được đại diện kết thúc.
- `unwrap()`: Xử lý kết quả trả về từ `join()`.

**Vị trí gọi&#x20;**`join()`**&#x20;rất quan trọng:**

- Gọi sau vòng lặp của main thread: Hai thread có thể chạy xen kẽ.
- Gọi trước vòng lặp: Main thread chờ thread mới hoàn thành rồi mới chạy vòng lặp.

## **4. Sử dụng&#x20;**`move`**&#x20;closure với thread**

Thông thường, closure truyền vào `thread::spawn` sử dụng `move` để chuyển quyền sở hữu các biến cần thiết sang thread mới.

Ví dụ:

```rust
use std::thread;

fn main() {
    let v = vec![1, 2, 3];

    let handle = thread::spawn(move || {
        println!("Here's a vector: {v:?}");
    });

    handle.join().unwrap();
}
```

### **Vì sao cần&#x20;**`move`**?**

Xét ví dụ không sử dụng `move`:

```rust
let v = vec![1, 2, 3];

let handle = thread::spawn(|| {
    println!("Here's a vector: {v:?}");
});

handle.join().unwrap();
```

Code này không biên dịch được vì closure mượn (`borrow`) `v`.

Rust không thể đảm bảo `v` vẫn còn hợp lệ trong suốt thời gian thread chạy. Main thread có thể kết thúc hoặc giải phóng `v` trước khi thread mới sử dụng nó.

Sử dụng `move` sẽ chuyển ownership của `v` vào closure, đảm bảo thread sở hữu dữ liệu cần sử dụng.

### `move`**&#x20;không bỏ qua Ownership**

Ví dụ:

```rust
let v = vec![1, 2, 3];

let handle = thread::spawn(move || {
    println!("Here's a vector: {v:?}");
});

drop(v); // Lỗi
handle.join().unwrap();
```

Code trên vẫn lỗi vì `v` đã được chuyển ownership vào closure. Main thread không thể tiếp tục sử dụng `v`.

Nếu muốn cả hai thread đều có dữ liệu, có thể clone trước khi chuyển ownership:

```rust
let v = vec![1, 2, 3];
let value = v.clone();

let handle = thread::spawn(move || {
    println!("Here's a vector: {value:?}");
});

drop(v);
handle.join().unwrap();
```

## **5. Tổng kết**

| Thành phần        | Ý nghĩa                                |
| ----------------- | -------------------------------------- |
| `thread::spawn()` | Tạo thread mới                         |
| `JoinHandle<T>`   | Đại diện cho thread                    |
| `join()`          | Chờ thread hoàn thành                  |
| `thread::sleep()` | Tạm dừng thread                        |
| `move`            | Chuyển ownership vào closure           |
| `clone()`         | Tạo bản sao dữ liệu để sử dụng độc lập |

**Điểm quan trọng:** Rust sử dụng Ownership để đảm bảo dữ liệu được sử dụng an toàn giữa các thread. `move` chuyển quyền sở hữu chứ không vô hiệu hóa các quy tắc Ownership.

Nguồn: [Rust Book – Using Threads to Run Code Simultaneously](https://doc.rust-lang.org/stable/book/ch16-01-threads.html?utm_source=chatgpt.com)

---

# **Chương 16.2: Truyền dữ liệu giữa các Thread bằng Message Passing**

## **1. Message Passing**

Một cách phổ biến để đảm bảo tính an toàn khi lập trình đồng thời là **Message Passing**: các thread hoặc actor giao tiếp với nhau bằng cách gửi thông điệp chứa dữ liệu.

Nguyên tắc:

> Không giao tiếp bằng cách chia sẻ bộ nhớ; hãy chia sẻ bộ nhớ bằng cách giao tiếp.

Rust cung cấp **Channel** trong Standard Library để gửi dữ liệu từ thread này sang thread khác.

Một Channel gồm hai thành phần:

- **Transmitter (**`tx`**):** Đầu gửi dữ liệu.
- **Receiver (**`rx`**):** Đầu nhận dữ liệu.

Channel được xem là đóng khi Transmitter hoặc Receiver bị hủy.

## **2. Tạo Channel và gửi dữ liệu**

Sử dụng `mpsc::channel()` để tạo Channel:

```rust
use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel();
}
```

`mpsc` là viết tắt của **Multiple Producer, Single Consumer**:

- Nhiều Producer có thể gửi dữ liệu.
- Chỉ có một Consumer nhận dữ liệu.

Hàm `mpsc::channel()` trả về một tuple gồm Transmitter (`tx`) và Receiver (`rx`).

Đưa Transmitter vào thread mới để gửi dữ liệu:

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();

    thread::spawn(move || {
        let val = String::from("hi");
        tx.send(val).unwrap();
    });
}
```

- `thread::spawn()`: Tạo thread mới.
- `move`: Chuyển ownership của `tx` vào closure.
- `tx.send(val)`: Gửi dữ liệu qua Channel.
- `send()` trả về `Result<T, E>`. Nếu Receiver đã bị hủy, thao tác gửi sẽ trả về lỗi.

Ví dụ sử dụng `unwrap()` để xử lý lỗi bằng cách panic. Trong ứng dụng thực tế, cần xử lý lỗi phù hợp.

Nhận dữ liệu ở main thread:

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();

    thread::spawn(move || {
        let val = String::from("hi");
        tx.send(val).unwrap();
    });

    let received = rx.recv().unwrap();
    println!("Got: {received}");
}
```

Receiver có hai phương thức:

| Phương thức  | Ý nghĩa                                                             |
| ------------ | ------------------------------------------------------------------- |
| `recv()`     | Chờ cho đến khi nhận được dữ liệu. Trả về lỗi nếu Transmitter đóng. |
| `try_recv()` | Không chờ. Trả về ngay kết quả nếu có dữ liệu hoặc lỗi nếu chưa có. |

`try_recv()` hữu ích khi thread còn công việc khác cần thực hiện trong lúc chờ thông điệp.

Kết quả:

```plaintext
Got: hi
```

## **3. Chuyển Ownership qua Channel**

Ownership đóng vai trò quan trọng trong việc đảm bảo an toàn khi truyền dữ liệu giữa các thread.

Ví dụ:

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();

    thread::spawn(move || {
        let val = String::from("hi");
        tx.send(val).unwrap();
        println!("val is {val}");
    });

    let received = rx.recv().unwrap();
    println!("Got: {received}");
}
```

Code trên không biên dịch được vì `val` đã được chuyển ownership khi gọi `tx.send(val)`.

Nếu cho phép tiếp tục sử dụng `val`, thread nhận có thể thay đổi hoặc giải phóng dữ liệu trước khi thread gửi sử dụng lại. Điều này có thể gây ra lỗi hoặc kết quả không nhất quán.

Rust phát hiện vấn đề ngay khi biên dịch.

**Điểm cần nhớ:** `send()` nhận ownership của dữ liệu. Sau khi gửi, thread gửi không thể tiếp tục sử dụng dữ liệu đó.

## **4. Gửi nhiều giá trị**

Có thể gửi nhiều giá trị bằng cách sử dụng vòng lặp:

```rust
use std::sync::mpsc;
use std::thread;
use std::time::Duration;

fn main() {
    let (tx, rx) = mpsc::channel();

    thread::spawn(move || {
        let vals = vec![
            String::from("hi"),
            String::from("from"),
            String::from("the"),
            String::from("thread"),
        ];

        for val in vals {
            tx.send(val).unwrap();
            thread::sleep(Duration::from_secs(1));
        }
    });

    for received in rx {
        println!("Got: {received}");
    }
}
```

- Thread gửi lần lượt từng giá trị qua `tx.send()`.
- `thread::sleep()` tạm dừng một giây giữa mỗi lần gửi.
- Main thread sử dụng `rx` như một Iterator để nhận dữ liệu.
- Vòng lặp kết thúc khi Channel đóng.

Kết quả:

```plaintext
Got: hi
Got: from
Got: the
Got: thread
```

Mỗi dòng được in cách nhau một giây.

## **5. Tạo nhiều Producer**

Có thể tạo nhiều thread cùng gửi dữ liệu đến một Receiver bằng cách clone Transmitter.

```rust
use std::sync::mpsc;
use std::thread;
use std::time::Duration;

fn main() {
    let (tx, rx) = mpsc::channel();

    let tx1 = tx.clone();

    thread::spawn(move || {
        let vals = vec![
            String::from("hi"),
            String::from("from"),
            String::from("the"),
            String::from("thread"),
        ];

        for val in vals {
            tx1.send(val).unwrap();
            thread::sleep(Duration::from_secs(1));
        }
    });

    thread::spawn(move || {
        let vals = vec![
            String::from("more"),
            String::from("messages"),
            String::from("for"),
            String::from("you"),
        ];

        for val in vals {
            tx.send(val).unwrap();
            thread::sleep(Duration::from_secs(1));
        }
    });

    for received in rx {
        println!("Got: {received}");
    }
}
```

Ở đây:

- `tx.clone()` tạo thêm một Transmitter.
- Thread thứ nhất sử dụng `tx1`.
- Thread thứ hai sử dụng `tx` ban đầu.
- Cả hai cùng gửi dữ liệu đến một Receiver.

Thứ tự nhận dữ liệu có thể khác nhau tùy hệ thống và lịch thực thi của các thread. Đây là đặc điểm khiến lập trình đồng thời vừa thú vị vừa khó dự đoán.

Nguồn: [Rust Book – Transfer Data Between Threads with Message Passing](https://doc.rust-lang.org/stable/book/ch16-02-message-passing.html?utm_source=chatgpt.com)

---

# **Chương 16.3: Đồng thời với Shared State**

### **1. Shared State Concurrency**

Ngoài Message Passing, một cách khác để xử lý đồng thời là cho nhiều thread truy cập cùng một vùng dữ liệu được chia sẻ.

- Message Passing tương tự Single Ownership: chuyển dữ liệu qua Channel thì không tiếp tục sử dụng dữ liệu đó ở phía gửi.
- Shared State tương tự Multiple Ownership: nhiều thread có thể cùng truy cập một vùng bộ nhớ.

Rust sử dụng Type System và Ownership để quản lý việc chia sẻ dữ liệu an toàn.

### **2. Kiểm soát truy cập bằng Mutex**

`Mutex` (Mutual Exclusion) đảm bảo tại một thời điểm chỉ có một thread được truy cập dữ liệu.

Có hai quy tắc:

1. Phải lấy khóa (`lock`) trước khi sử dụng dữ liệu.
2. Phải giải phóng khóa sau khi sử dụng xong.

Ví dụ:

```rust
use std::sync::Mutex;

fn main() {
    let m = Mutex::new(5);

    {
        let mut num = m.lock().unwrap();
        *num = 6;
    }

    println!("m = {m:?}");
}
```

- `Mutex::new()`: Tạo Mutex.
- `lock()`: Lấy khóa, thread sẽ phải chờ nếu khóa đang được thread khác sử dụng.
- `MutexGuard`: Giá trị trả về từ `lock()`, implement `Deref` và `Drop`.
- Khi `MutexGuard` ra khỏi scope, khóa tự động được giải phóng.

### **3. Chia sẻ Mutex giữa nhiều Thread**

Ví dụ tạo 10 thread, mỗi thread tăng counter lên 1:

```rust
use std::sync::Mutex;
use std::thread;

fn main() {
    let counter = Mutex::new(0);
    let mut handles = vec![];

    for _ in 0..10 {
        let handle = thread::spawn(move || {
            let mut num = counter.lock().unwrap();
            *num += 1;
        });
        handles.push(handle);
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("Result: {}", *counter.lock().unwrap());
}
```

Code không biên dịch được vì `counter` bị chuyển ownership vào thread ở lần lặp đầu tiên. Những lần lặp tiếp theo không thể sử dụng lại nó.

### **4. Multiple Ownership với nhiều Thread**

Thử sử dụng `Rc<T>` để chia sẻ ownership:

```rust
use std::rc::Rc;
use std::sync::Mutex;
use std::thread;

fn main() {
    let counter = Rc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..10 {
        let counter = Rc::clone(&counter);
        let handle = thread::spawn(move || {
            let mut num = counter.lock().unwrap();
            *num += 1;
        });
        handles.push(handle);
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("Result: {}", *counter.lock().unwrap());
}
```

Code vẫn không biên dịch được vì `Rc<T>` không implement trait `Send`.

`Rc<T>` không an toàn giữa các thread vì reference count không được cập nhật bằng cơ chế đồng bộ. Điều này có thể gây sai lệch số lượng tham chiếu, memory leak hoặc giải phóng dữ liệu quá sớm.

### **5. Atomic Reference Counting với&#x20;**`Arc<T>`

Rust cung cấp `Arc<T>` (Atomically Reference Counted), tương tự `Rc<T>` nhưng quản lý reference count an toàn giữa nhiều thread bằng atomic operations.

Thay `Rc<T>` bằng `Arc<T>`:

```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..10 {
        let counter = Arc::clone(&counter);
        let handle = thread::spawn(move || {
            let mut num = counter.lock().unwrap();
            *num += 1;
        });
        handles.push(handle);
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("Result: {}", *counter.lock().unwrap());
}
```

Kết quả:

```plaintext
Result: 10
```

`Arc<T>` và `Rc<T>` có cùng API. Tuy nhiên, `Arc<T>` có chi phí hiệu năng do phải đảm bảo an toàn giữa các thread.

Với những phép toán số học đơn giản, Rust còn cung cấp các kiểu atomic trong module `std::sync::atomic`.

### **6. So sánh&#x20;**`RefCell<T>`**/**`Rc<T>`**&#x20;và&#x20;**`Mutex<T>`**/**`Arc<T>`

`Mutex<T>` cung cấp Interior Mutability tương tự `RefCell<T>`.

- `RefCell<T>` cho phép thay đổi dữ liệu bên trong `Rc<T>`.
- `Mutex<T>` cho phép thay đổi dữ liệu bên trong `Arc<T>`.

Rust không thể ngăn chặn mọi lỗi logic khi sử dụng `Mutex<T>`. Một trong số đó là **Deadlock**: xảy ra khi hai thread giữ các khóa khác nhau và chờ khóa của nhau vô thời hạn.

Nguồn: [Rust Book – Shared-State Concurrency](https://doc.rust-lang.org/stable/book/ch16-03-shared-state.html?utm_source=chatgpt.com)

---

# **Chương 16.4: Mở rộng khả năng đồng thời với&#x20;**`Send`**&#x20;và&#x20;**`Sync`

Hầu hết các tính năng xử lý đồng thời đã đề cập trong chương này thuộc Standard Library chứ không phải ngôn ngữ Rust.

Rust cho phép lập trình viên tự xây dựng hoặc sử dụng các giải pháp xử lý đồng thời khác.

Tuy nhiên, có hai trait quan trọng được tích hợp trong ngôn ngữ: `Send` và `Sync`, thuộc module `std::marker`.

## **1. Chuyển Ownership giữa các Thread –&#x20;**`Send`

Trait `Send` cho biết ownership của một giá trị có thể được chuyển từ thread này sang thread khác một cách an toàn.

Hầu hết các kiểu dữ liệu trong Rust đều implement `Send`, ngoại trừ một số kiểu như `Rc<T>`.

**Tại sao&#x20;**`Rc<T>`**&#x20;không implement&#x20;**`Send`**?**

Nếu clone một `Rc<T>` rồi chuyển bản clone sang thread khác, hai thread có thể đồng thời cập nhật reference count, dẫn đến dữ liệu không chính xác.

Vì vậy, `Rc<T>` chỉ phù hợp với môi trường single-threaded, tránh chi phí đảm bảo thread safety.

Rust sử dụng Type System và Trait Bounds để ngăn việc vô tình chuyển `Rc<T>` giữa các thread không an toàn.

Ví dụ trước đó, `Rc<Mutex<i32>>` gây lỗi vì không implement `Send`. Khi thay bằng `Arc<T>`, code có thể biên dịch vì `Arc<T>` implement `Send`.

Một kiểu dữ liệu được cấu thành hoàn toàn từ các kiểu implement `Send` cũng tự động implement `Send`.

Hầu hết các kiểu dữ liệu nguyên thủy đều implement `Send`, ngoại trừ raw pointers.

## **2. Truy cập từ nhiều Thread –&#x20;**`Sync`

Trait `Sync` cho biết một kiểu dữ liệu có thể được tham chiếu an toàn từ nhiều thread.

Một kiểu `T` implement `Sync` nếu `&T` (immutable reference đến `T`) implement `Send`. Điều này có nghĩa reference có thể được chuyển sang thread khác một cách an toàn.

Tương tự `Send`:

- Các kiểu dữ liệu nguyên thủy đều implement `Sync`.
- Các kiểu được cấu thành hoàn toàn từ những kiểu implement `Sync` cũng tự động implement `Sync`.

Một số kiểu không implement `Sync`:

- `Rc<T>`: Không an toàn khi chia sẻ giữa nhiều thread vì lý do tương tự `Send`.
- `RefCell<T>` và các kiểu `Cell<T>`: Cơ chế kiểm tra borrowing tại runtime của `RefCell<T>` không thread-safe.

Ngược lại, `Mutex<T>` implement `Sync`, cho phép chia sẻ quyền truy cập dữ liệu giữa nhiều thread một cách an toàn.

## **3. Tự implement&#x20;**`Send`**&#x20;và&#x20;**`Sync`**&#x20;là không an toàn**

Các kiểu dữ liệu được cấu thành hoàn toàn từ những kiểu implement `Send` và `Sync` sẽ tự động implement hai trait này. Vì vậy, thông thường không cần tự implement chúng.

`Send` và `Sync` là **Marker Traits**, không có phương thức nào cần triển khai. Chúng được sử dụng để đảm bảo các quy tắc an toàn liên quan đến xử lý đồng thời.

Việc tự implement hai trait này yêu cầu sử dụng **Unsafe Rust**.

Khi xây dựng kiểu dữ liệu đồng thời mới từ những thành phần không implement `Send` hoặc `Sync`, cần đặc biệt cẩn thận để đảm bảo an toàn.

## **4. Tổng kết**

Rust cung cấp:

- **Channels:** Truyền dữ liệu giữa các thread.
- `Mutex<T>`**&#x20;và&#x20;**`Arc<T>`**:** Chia sẻ dữ liệu an toàn giữa nhiều thread.
- `Send`**:** Cho phép chuyển ownership giữa các thread.
- `Sync`**:** Cho phép chia sẻ reference giữa nhiều thread.

Type System và Borrow Checker giúp đảm bảo chương trình không gặp Data Race hoặc sử dụng reference không hợp lệ.

Khi code biên dịch thành công, Rust đảm bảo các quy tắc an toàn bộ nhớ và đồng thời mà hệ thống kiểu của nó kiểm soát.

Nguồn: [Rust Book – Extensible Concurrency with Send and Sync](https://doc.rust-lang.org/stable/book/ch16-04-extensible-concurrency-sync-and-send.html?utm_source=chatgpt.com)
