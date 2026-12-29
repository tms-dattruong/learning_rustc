# **Chương 17 – Kiến thức nền tảng về lập trình bất đồng bộ (Async/Await)**

Nguồn: [The Rust Programming Language – Chapter 17.0](https://doc.rust-lang.org/stable/book/ch17-00-async-await.html?utm_source=chatgpt.com)

## **1. Asynchronous Programming**

- **Async (Asynchronous Programming):** Cho phép chương trình tạm dừng một công việc đang chờ và chuyển sang thực hiện công việc khác, thay vì phải chờ công việc hiện tại hoàn thành.
- Giúp tận dụng thời gian chờ, đặc biệt với các thao tác mạng, đọc/ghi file và database.
- Async trừu tượng hóa các điểm có thể tạm dừng và kết quả nhận được sau đó, đồng thời để Runtime quản lý việc điều phối thực thi.

## **2. CPU-bound và I/O-bound**

Có hai loại công việc thường gặp:

| Loại                      | Đặc điểm                                                  | Ví dụ                           |
| ------------------------- | --------------------------------------------------------- | ------------------------------- |
| CPU-bound (Compute-bound) | Bị giới hạn bởi tốc độ xử lý và tài nguyên CPU/GPU.       | Xuất video, tính toán phức tạp. |
| I/O-bound                 | Bị giới hạn bởi tốc độ đọc/ghi dữ liệu đầu vào và đầu ra. | Tải video qua mạng, đọc file.   |

- CPU-bound cần khả năng xử lý của CPU/GPU.
- I/O-bound thường phải chờ dữ liệu từ các thiết bị hoặc mạng.
- Trong thời gian chờ I/O, CPU có thể thực hiện những công việc khác.

## **3. Blocking và Non-blocking**

- **Blocking:** Lời gọi hàm khiến chương trình phải chờ cho đến khi dữ liệu cần thiết sẵn sàng mới tiếp tục.
- **Non-blocking:** Không giữ chương trình đứng chờ cho đến khi thao tác hoàn thành, cho phép thực hiện công việc khác trong thời gian chờ.

Ví dụ: Khi tải nhiều file, nếu sử dụng API Blocking, chương trình có thể bị chặn trong lúc chờ dữ liệu mạng.

Có thể tạo một Thread riêng cho mỗi file để tránh chặn Main Thread, nhưng tạo quá nhiều Thread sẽ tiêu tốn tài nguyên hệ thống.

Async giải quyết vấn đề này bằng cách định nghĩa các task cần thực hiện và để Runtime lựa chọn thứ tự, cách thức thực thi phù hợp.

## **4. Concurrency và Parallelism**

Hai khái niệm này có ý nghĩa khác nhau:

- **Concurrency (Đồng thời):** Một hoặc nhiều đơn vị thực thi quản lý nhiều công việc, luân phiên chuyển đổi giữa chúng trước khi tất cả hoàn thành.
- **Parallelism (Song song):** Nhiều công việc thực sự được thực hiện cùng một thời điểm.

Ví dụ:

- Một người luân phiên làm hai dự án → Concurrency.
- Hai người mỗi người làm một dự án cùng lúc → Parallelism.

### **Quan hệ giữa chúng**

- Một CPU core chỉ thực hiện một thao tác tại một thời điểm, nhưng vẫn có thể xử lý đồng thời bằng cách chuyển đổi giữa các công việc.
- Nhiều CPU core có thể thực hiện nhiều công việc song song.
- Concurrency và Parallelism có thể kết hợp với nhau.

## **5. Serial và sự phụ thuộc giữa các công việc**

Không phải tất cả công việc đều có thể thực hiện song song hoặc độc lập.

- **Serial:** Công việc phải thực hiện tuần tự vì phụ thuộc vào kết quả của công việc trước đó.
- Một số phần của chương trình có thể chạy song song, trong khi phần khác phải chờ kết quả từ một task khác.

Ví dụ:

- Task A và Task B có thể thực hiện độc lập.
- Nhưng Task A3 cần kết quả từ Task B3 nên phải chờ Task B3 hoàn thành.

Ngoài ra, khi một công việc phụ thuộc vào công việc khác, việc xử lý đồng thời cũng có thể phải chuyển thành tuần tự.

## **6. Async trong Rust**

Rust cung cấp mô hình lập trình Async với các thành phần:

| Thành phần    | Vai trò                                                                             |
| ------------- | ----------------------------------------------------------------------------------- |
| `async`       | Khai báo hàm hoặc khối lệnh bất đồng bộ.                                            |
| `await`       | Chờ một Future hoàn thành, cho phép task nhường quyền thực thi trong thời gian chờ. |
| `Future`      | Đại diện cho một kết quả có thể chưa sẵn sàng.                                      |
| `Stream`      | Đại diện cho một chuỗi giá trị bất đồng bộ được cung cấp theo thời gian.            |
| Async Runtime | Quản lý và điều phối việc thực thi các thao tác bất đồng bộ.                        |

Chương này sẽ tìm hiểu cách:

- Sử dụng cú pháp `async` và `await`.
- Thực thi các hàm bất đồng bộ bằng Runtime.
- Sử dụng mô hình Async để giải quyết các vấn đề đã tìm hiểu trong chương Multithreading.
- Kết hợp Async và Multithreading vì chúng cung cấp các giải pháp bổ trợ cho nhau.

## **7. Tổng kết**

Các điểm quan trọng cần nhớ:

1. Async giúp chương trình tận dụng thời gian chờ bằng cách tạm dừng task và chuyển sang task khác.
2. CPU-bound phụ thuộc vào khả năng xử lý CPU/GPU; I/O-bound phụ thuộc vào tốc độ đọc/ghi dữ liệu.
3. Blocking khiến chương trình phải chờ; Non-blocking cho phép tiếp tục thực hiện công việc khác.
4. Concurrency là xử lý đồng thời, không nhất thiết chạy cùng thời điểm; Parallelism là thực hiện thực sự cùng lúc.
5. Các task có thể phụ thuộc lẫn nhau nên không phải lúc nào cũng có thể chạy song song.
6. Async trong Rust thường thực hiện Concurrency và có thể tận dụng Parallelism tùy phần cứng, hệ điều hành và Runtime.
7. Async và Multithreading là hai phương pháp bổ trợ, có thể kết hợp trong cùng một chương trình.

**Lưu ý phạm vi:** Đây là trang giới thiệu tổng quan của chương 17. Các khái niệm `Future`, `Stream`, `async`, `await` và Async Runtime mới được giới thiệu, chưa đi sâu vào cách triển khai.

---

# **Chương 17.1 – Futures và cú pháp Async (Futures and the Async Syntax)**

Tài liệu gốc: [Rust Book – Chapter 17.1](https://doc.rust-lang.org/stable/book/ch17-01-futures-and-syntax.html?utm_source=chatgpt.com)

## **1. Future là gì?**

- `Future` đại diện cho một giá trị chưa sẵn sàng ở hiện tại nhưng có thể nhận được trong tương lai.
- Trong Rust, `Future` là một trait, các kiểu dữ liệu triển khai trait này có thể đại diện cho những thao tác bất đồng bộ.
- Mỗi Future tự lưu trạng thái tiến trình của nó và xác định khi nào kết quả được xem là sẵn sàng.
- Future có tính **Lazy**: chỉ bắt đầu thực hiện khi được yêu cầu, chẳng hạn thông qua `await`.

## **2. Cú pháp async và await**

Rust cung cấp hai từ khóa chính:

- `async`: Đánh dấu một function hoặc block có thể tạm dừng và tiếp tục thực thi.
- `await`: Chờ Future đạt trạng thái sẵn sàng. Tại điểm `await`, chương trình có thể tạm nhường quyền điều khiển cho Runtime để thực hiện công việc khác.

Quá trình kiểm tra xem Future đã có kết quả hay chưa được gọi là **Polling**.

Ví dụ:

```rust
async fn get_data() -> String {
    let response = trpl::get("https://example.com").await;
    response.text().await
}
```

Trong ví dụ:

- `trpl::get()` thực hiện request HTTP bất đồng bộ.
- `.await` chờ nhận response.
- `.text().await` tiếp tục chờ đọc toàn bộ nội dung response.

Lưu ý: Trong Rust, `await` được đặt sau biểu thức (postfix), khác với một số ngôn ngữ khác.

## **3. Future được tạo ra như thế nào?**

Khi Rust gặp một `async` block, compiler chuyển nó thành một kiểu dữ liệu ẩn danh (anonymous type) triển khai trait `Future`.

Tương tự, khi khai báo một hàm bằng `async fn`, compiler chuyển hàm đó thành một hàm thông thường trả về Future.

Ví dụ:

```rust
async fn page_title(url: &str) -> Option<String> {
    let response_text = trpl::get(url).await.text().await;

    Html::parse(&response_text)
        .select_first("title")
        .map(|title| title.inner_html())
}
```

Về bản chất, hàm trên tương đương với:

```rust
fn page_title(
    url: &str
) -> impl Future<Output = Option<String>> {
    async move {
        let text = trpl::get(url).await.text().await;

        Html::parse(&text)
            .select_first("title")
            .map(|title| title.inner_html())
    }
}
```

Các điểm cần hiểu:

- `impl Future<Output = Option<String>>`: Hàm trả về một giá trị triển khai `Future`, kết quả cuối cùng có kiểu `Option<String>`.
- `async move`: Tạo một async block và chuyển quyền sở hữu các biến được capture vào block.
- `Output`: Kiểu dữ liệu kết quả mà Future tạo ra khi hoàn thành.
- Compiler tự tạo kiểu dữ liệu Future, chúng ta không cần tự triển khai cho mỗi hàm async.

## **4. Future có tính Lazy**

Đây là một đặc điểm quan trọng của Async trong Rust.

**Future không tự chạy ngay khi được tạo ra.** Nó chỉ thực sự được thực thi khi được yêu cầu thông qua cơ chế polling, thường được thực hiện bởi `.await` hoặc Runtime.

Ví dụ:

```rust
let future = page_title("https://www.rust-lang.org");
```

Dòng code trên chỉ tạo Future, chưa thực hiện request HTTP.

Khi sử dụng:

```rust
let result = page_title("https://www.rust-lang.org").await;
```

Future mới được đưa vào quá trình thực thi.

Điều này tương tự Iterator ở Chương 13:

- Iterator không thực hiện công việc cho đến khi gọi `next()` hoặc sử dụng vòng lặp.
- Future không thực hiện công việc cho đến khi được polling.

Khác với `thread::spawn`, khi tạo Thread mới, closure được truyền vào bắt đầu chạy ngay trên Thread đó.

**Ý nghĩa:** Rust chỉ thực thi Async khi thực sự cần thiết, giúp kiểm soát việc sử dụng tài nguyên.

## **5. Thực thi Async Function bằng Runtime**

Rust không cho phép khai báo trực tiếp hàm `main` bằng `async fn` theo cách thông thường.

Ví dụ sau không hợp lệ:

```rust
async fn main() {
    let result = page_title("https://www.rust-lang.org").await;
}
```

Lý do:

- Async code cần một Runtime để thực thi Future.
- `main` là điểm bắt đầu của chương trình, không phải Runtime.
- Rust không tích hợp sẵn một Async Runtime mặc định.

### **Async Runtime là gì?**

Runtime là thư viện/crate chịu trách nhiệm quản lý việc thực thi Async code.

Một số Runtime có những mục tiêu khác nhau:

- Server có lưu lượng lớn, nhiều CPU core và RAM.
- Thiết bị nhúng chỉ có một CPU core và bộ nhớ hạn chế.

Các Runtime thường cung cấp thêm API bất đồng bộ cho những thao tác phổ biến như đọc file và giao tiếp mạng.

Trong tài liệu, chúng ta sử dụng crate `trpl`, một thư viện hỗ trợ học Async, được xây dựng dựa trên `futures` và `tokio`.

### **Sử dụng block_on**

Để thực thi Future, tài liệu sử dụng:

```rust
fn main() {
    trpl::block_on(async {
        let result =
            page_title("https://www.rust-lang.org").await;

        println!("{result:?}");
    });
}
```

`block_on` nhận một Future và chặn Thread hiện tại cho đến khi Future hoàn thành.

Bên trong, nó thiết lập Runtime (sử dụng Tokio trong ví dụ) để thực thi Future.

Khi Future hoàn thành, `block_on` trả về kết quả của nó.

Lưu ý: Trong thực tế, nhiều Runtime cung cấp macro như `#[tokio::main]`, giúp viết `async fn main()` bằng cách tự chuyển đổi thành hàm `main` thông thường có thiết lập Runtime.

## **6. Async hoạt động như một State Machine**

Mỗi vị trí sử dụng `.await` là một điểm mà quyền điều khiển có thể được trả lại cho Runtime.

Để làm được điều này, Rust cần lưu trạng thái hiện tại của Async block, để sau đó có thể tiếp tục thực thi từ đúng vị trí khi Future sẵn sàng.

Compiler tự động chuyển Async code thành một **State Machine** (máy trạng thái).

Ví dụ, hàm tải tiêu đề trang web có thể có các trạng thái:

```rust
enum PageTitleFuture<'a> {
    Initial {
        url: &'a str,
    },
    GetAwaitPoint {
        url: &'a str,
    },
    TextAwaitPoint {
        response: trpl::Response,
    },
}
```

Đây chỉ là mô hình minh họa cho các trạng thái mà Future cần lưu giữ, không phải code thực tế do chúng ta phải tự viết.

Quy trình:

1. Bắt đầu với URL.
2. Gửi request và chờ response.
3. Nhận response, tiếp tục chờ nội dung văn bản.
4. Nhận nội dung và hoàn thành Future.

Compiler tự tạo và quản lý State Machine, đồng thời kiểm tra các quy tắc Ownership và Borrowing như những kiểu dữ liệu Rust thông thường.

**Executor** là thành phần của Runtime chịu trách nhiệm thực thi Async code và điều phối các Future.

## **7. Thực thi đồng thời hai Future**

Sau khi hiểu cách thực thi một Future, tài liệu mở rộng ví dụ bằng cách tải hai trang web cùng lúc và lấy kết quả của trang hoàn thành trước.

Sử dụng `trpl::select()`:

```rust
trpl::block_on(async {
    let title_fut_1 = page_title(&args[1]);
    let title_fut_2 = page_title(&args[2]);

    let (url, maybe_title) =
        match trpl::select(title_fut_1, title_fut_2).await {
            Either::Left(left) => left,
            Either::Right(right) => right,
        };

    println!("{url} returned first");
});
```

Giải thích:

- Tạo hai Future tương ứng với hai URL.
- Truyền cả hai Future vào `trpl::select()`.
- `select()` chờ và trả về Future hoàn thành trước.
- `Either::Left` đại diện cho Future thứ nhất.
- `Either::Right` đại diện cho Future thứ hai.

### **Phân biệt Either và Result**

| Kiểu           | Ý nghĩa                                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------- |
| `Result<T, E>` | Biểu diễn kết quả thành công (`Ok`) hoặc thất bại (`Err`).                                              |
| `Either<L, R>` | Biểu diễn một trong hai khả năng (`Left` hoặc `Right`), không mặc định ý nghĩa thành công hay thất bại. |

Ở ví dụ này, cả hai URL đều có thể hoàn thành trước nên sử dụng `Either` thay vì `Result`.

Đây là ví dụ về Concurrency: hai Future được thực thi đồng thời và chương trình lấy kết quả của Future hoàn thành trước.

## **8. Tổng kết kiến thức cần nhớ**

| Khái niệm     | Nội dung                                                        |
| ------------- | --------------------------------------------------------------- |
| `Future`      | Đại diện cho kết quả có thể chưa sẵn sàng.                      |
| `async`       | Tạo Async function hoặc Async block.                            |
| `await`       | Chờ Future sẵn sàng và tạo điểm có thể nhường quyền thực thi.   |
| `Output`      | Kiểu dữ liệu kết quả của Future.                                |
| `async move`  | Async block chuyển quyền sở hữu các biến được capture.          |
| Lazy          | Future không tự thực thi khi được tạo.                          |
| Polling       | Kiểm tra và thúc đẩy Future tiến tới trạng thái hoàn thành.     |
| Runtime       | Quản lý việc thực thi các Future.                               |
| `block_on`    | Chạy Future đến khi hoàn thành, đồng thời chặn Thread hiện tại. |
| State Machine | Cách compiler biểu diễn và lưu trạng thái của Async code.       |
| Executor      | Thành phần Runtime thực thi các Async task.                     |
| `select()`    | Chọn Future hoàn thành trước trong số các Future được cung cấp. |
| `Either`      | Biểu diễn kết quả đến từ một trong hai Future.                  |

## **9. Những điểm quan trọng nhất**

1. **Future có tính Lazy:** Tạo Future không có nghĩa là công việc đã bắt đầu chạy.
2. **Async function trả về Future:** Compiler tự chuyển `async fn` thành hàm trả về kiểu triển khai `Future`.
3. **Await là điểm nhường quyền:** Runtime có thể thực hiện task khác trong lúc Future chưa sẵn sàng.
4. **Rust không có Runtime mặc định:** Cần sử dụng Runtime như Tokio để thực thi Async code.
5. **Compiler tự tạo State Machine:** Giúp lưu trạng thái và tiếp tục thực thi sau mỗi điểm `await`.
6. **Có thể thực thi nhiều Future đồng thời:** Sử dụng `select()` để lấy kết quả của Future hoàn thành trước.

**Điểm cần đặc biệt nhớ:** `async` tạo ra Future, `await` cho phép chờ Future, còn Runtime chịu trách nhiệm thực thi và điều phối Future.

Đây là nền tảng để hiểu các phần tiếp theo về Concurrency, Multithreading và Async trong Rust.

---

# **Chương 17.2 – Áp dụng Concurrency với Async (Applying Concurrency with Async)**

Tài liệu gốc: [Rust Book – Chapter 17.2](https://doc.rust-lang.org/stable/book/ch17-02-concurrency-with-async.html?utm_source=chatgpt.com)

Trong chương này, chúng ta áp dụng Async để giải quyết một số bài toán Concurrency đã thực hiện bằng Thread ở Chương 16. Nội dung tập trung vào sự khác biệt giữa Thread và Future.

## **1. Tạo Task mới với&#x20;**`spawn_task`

Crate `trpl` cung cấp:

- `spawn_task()`: Tương tự `thread::spawn()`, dùng để tạo Async Task.
- `sleep()`: Phiên bản bất đồng bộ của `thread::sleep()`.

Ví dụ:

```rust
trpl::block_on(async {
    trpl::spawn_task(async {
        for i in 1..10 {
            println!("hi number {i} from the first task!");
            trpl::sleep(Duration::from_millis(500)).await;
        }
    });

    for i in 1..5 {
        println!("hi number {i} from the second task!");
        trpl::sleep(Duration::from_millis(500)).await;
    }
});
```

- `block_on()` cho phép hàm `main` thực thi Async code.
- Hai vòng lặp chạy trong hai Async Task khác nhau.
- `sleep().await` chờ 500ms trước khi tiếp tục gửi thông báo.
- Thứ tự xuất hiện của các thông báo có thể khác nhau.

**Chờ Task hoàn thành:**

Task được tạo bằng `spawn_task()` sẽ bị dừng khi hàm `main` kết thúc, kể cả khi Task chưa hoàn thành.

Có thể sử dụng Join Handle để chờ Task:

```rust
let handle = trpl::spawn_task(async {
    // Task thực hiện công việc
});

// Chờ Task hoàn thành
handle.await.unwrap();
```

Join Handle cũng là một Future nên có thể sử dụng `await`. Kết quả của nó là `Result`, vì vậy ví dụ sử dụng `unwrap()`.

## **2. Chờ nhiều Future bằng&#x20;**`trpl::join()`

Không nhất thiết phải tạo Task riêng bằng `spawn_task()`. Vì Async block tạo ra Future, chúng ta có thể sử dụng `trpl::join()` để chờ nhiều Future.

```rust
let fut1 = async {
    for i in 1..10 {
        println!("hi number {i} from the first task!");
        trpl::sleep(Duration::from_millis(500)).await;
    }
};

let fut2 = async {
    for i in 1..5 {
        println!("hi number {i} from the second task!");
        trpl::sleep(Duration::from_millis(500)).await;
    }
};

trpl::join(fut1, fut2).await;
```

- `join()` nhận hai Future và tạo ra một Future mới.
- Future mới chỉ hoàn thành khi cả hai Future ban đầu hoàn thành.
- Kết quả trả về là một tuple chứa kết quả của hai Future.

### **Fairness (Tính công bằng)**

`trpl::join()` có tính Fairness:

- Kiểm tra mỗi Future với tần suất như nhau.
- Luân phiên polling giữa các Future.
- Không để một Future chạy vượt lên khi Future còn lại cũng đã sẵn sàng.

Với Thread, hệ điều hành quyết định Thread nào được thực thi. Với Async Rust, Runtime quyết định Task nào được kiểm tra.

Runtime không bắt buộc phải đảm bảo Fairness cho mọi thao tác.

## **3. Truyền dữ liệu giữa hai Task bằng Message Passing**

Tương tự Chương 16, có thể sử dụng Channel để truyền dữ liệu giữa các Future.

Ví dụ:

```rust
trpl::block_on(async {
    let (tx, mut rx) = trpl::channel();

    let val = String::from("hi");
    tx.send(val).unwrap();

    let received = rx.recv().await.unwrap();
    println!("received '{received}'");
});
```

Trong đó:

- `tx`: Sender, dùng để gửi dữ liệu.
- `rx`: Receiver, dùng để nhận dữ liệu.
- `send()`: Gửi message.
- `recv()`: Nhận message, trả về Future nên cần `await`.

Khác với Channel đồng bộ:

| Synchronous Channel                                 | Async Channel                                                                |
| --------------------------------------------------- | ---------------------------------------------------------------------------- |
| `recv()` chặn Thread cho đến khi nhận được message. | `recv().await` trả quyền điều khiển cho Runtime trong lúc chờ.               |
| `recv()` trả về giá trị trực tiếp.                  | `recv()` trả về Future.                                                      |
| `send()` có thể chặn tùy loại Channel.              | `send()` trong ví dụ không cần `await` vì Channel không giới hạn dung lượng. |

Không cần tạo Thread hoặc Task riêng để gửi và nhận dữ liệu. Chỉ cần `await` lời gọi `rx.recv()`.

Lưu ý: Code bên trong `block_on` có thể thực thi Async mà không chặn Thread khi chờ Future. Tuy nhiên, code bên ngoài vẫn chặn tại `block_on` cho đến khi nó hoàn thành.

Ở ví dụ này, mặc dù sử dụng Future nhưng chưa có Concurrency. Tất cả thao tác vẫn diễn ra tuần tự.

## **4. Nhận nhiều Message bằng&#x20;**`while let`

Khi không biết trước số lượng message cần nhận, sử dụng vòng lặp `while let`.

```rust
while let Some(value) = rx.recv().await {
    println!("received '{value}'");
}
```

Cách hoạt động:

- Khi nhận được message, `recv()` trả về `Some(message)`.
- Khi Channel đóng và không còn message, `recv()` trả về `None`.
- Vòng lặp tiếp tục khi nhận được `Some`.
- Vòng lặp kết thúc khi nhận được `None`.

Runtime sẽ tạm dừng Future trong lúc chờ message mới.

## **5. Code trong cùng một Async Block vẫn thực thi tuần tự**

Ví dụ gửi nhiều message và chờ 500ms giữa mỗi lần gửi:

```rust
let (tx, mut rx) = trpl::channel();

let vals = vec![
    String::from("hi"),
    String::from("from"),
    String::from("the"),
    String::from("future"),
];

for val in vals {
    tx.send(val).unwrap();
    trpl::sleep(Duration::from_millis(500)).await;
}

while let Some(value) = rx.recv().await {
    println!("received '{value}'");
}
```

Kết quả:

- Các message được gửi đi trước.
- Chương trình chờ tổng cộng 2 giây.
- Sau đó mới nhận và in các message.
- Chương trình không kết thúc vì vẫn tiếp tục chờ message mới.

**Nguyên nhân:** Trong cùng một Async block, các câu lệnh vẫn thực thi theo thứ tự xuất hiện. Các điểm `await` không tự động tạo Concurrency.

### **Cách giải quyết**

Tách thao tác gửi và nhận thành hai Async block riêng:

```rust
let tx_fut = async {
    let vals = vec![
        String::from("hi"),
        String::from("from"),
        String::from("the"),
        String::from("future"),
    ];

    for val in vals {
        tx.send(val).unwrap();
        trpl::sleep(Duration::from_millis(500)).await;
    }
};

let rx_fut = async {
    while let Some(value) = rx.recv().await {
        println!("received '{value}'");
    }
};

trpl::join(tx_fut, rx_fut).await;
```

Khi đó:

- `tx_fut` gửi message cách nhau 500ms.
- `rx_fut` liên tục chờ và nhận message.
- `join()` thực thi đồng thời hai Future.
- Message được in ra ngay khi nhận được.

## **6. Chuyển Ownership vào Async Block bằng&#x20;**`async move`

Sau khi tách thành hai Async block, chương trình vẫn không kết thúc.

Nguyên nhân:

1. `join()` chỉ hoàn thành khi cả hai Future hoàn thành.
2. `tx_fut` hoàn thành sau khi gửi hết message.
3. `rx_fut` chỉ hoàn thành khi vòng lặp `while let` kết thúc.
4. Vòng lặp kết thúc khi `rx.recv().await` trả về `None`.
5. `recv()` chỉ trả về `None` khi phía gửi Channel đóng.
6. Channel đóng khi gọi `rx.close()` hoặc Sender `tx` bị drop.
7. Nhưng `tx` vẫn được giữ bởi Async block bên ngoài.

### **Giải pháp**

Sử dụng `async move` thay cho `async`:

```rust
let tx_fut = async move {
    let vals = vec![
        String::from("hi"),
        String::from("from"),
        String::from("the"),
        String::from("future"),
    ];

    for val in vals {
        tx.send(val).unwrap();
        trpl::sleep(Duration::from_millis(500)).await;
    }
};
```

`async move` chuyển Ownership của `tx` vào Async block.

Khi `tx_fut` hoàn thành, `tx` được drop, Channel đóng và `rx.recv()` trả về `None`. Khi đó vòng lặp kết thúc và chương trình có thể thoát bình thường.

## **7. Chờ nhiều Future bằng Macro&#x20;**`join!`

Async Channel hỗ trợ nhiều Sender. Có thể sử dụng `clone()` để tạo nhiều bên gửi dữ liệu.

Ví dụ:

```rust
let (tx, mut rx) = trpl::channel();

let tx1 = tx.clone();

let tx1_fut = async move {
    // Gửi message bằng tx1
};

let rx_fut = async {
    while let Some(value) = rx.recv().await {
        println!("received '{value}'");
    }
};

let tx_fut = async move {
    // Gửi message bằng tx
};

trpl::join!(tx1_fut, tx_fut, rx_fut);
```

Giải thích:

- `tx.clone()` tạo thêm Sender.
- `tx1_fut` và `tx_fut` gửi dữ liệu độc lập.
- `rx_fut` nhận dữ liệu từ cả hai Sender.
- Cả hai Async block gửi dữ liệu đều sử dụng `async move` để Sender được drop khi block hoàn thành.
- `join!` chờ tất cả Future hoàn thành.

**Khác biệt giữa&#x20;**`join()`**&#x20;và&#x20;**`join!()`**:**

- `join()`: Function nhận hai Future.
- `join!()`: Macro nhận số lượng Future tùy ý, miễn là số lượng đã biết tại thời điểm biên dịch.

Thứ tự khai báo Future không quyết định thứ tự thực thi. Điều quan trọng là thứ tự chúng được đưa vào quá trình polling.

## **8. Tổng kết kiến thức cần nhớ**

| Khái niệm         | Ý nghĩa                                                           |
| ----------------- | ----------------------------------------------------------------- |
| `spawn_task()`    | Tạo Async Task.                                                   |
| Join Handle       | Chờ Task hoàn thành thông qua `await`.                            |
| `trpl::join()`    | Chờ hai Future hoàn thành.                                        |
| Fairness          | Polling các Future công bằng.                                     |
| `trpl::channel()` | Tạo Async Channel.                                                |
| `tx.send()`       | Gửi message.                                                      |
| `rx.recv().await` | Nhận message bất đồng bộ.                                         |
| `while let`       | Lặp nhận message cho đến khi Channel đóng.                        |
| `async move`      | Chuyển Ownership vào Async block.                                 |
| `trpl::join!()`   | Chờ nhiều Future với số lượng biết trước tại thời điểm biên dịch. |

**Ý chính của chương:** Async cho phép thực thi nhiều Future đồng thời mà không nhất thiết phải tạo Thread riêng. Tuy nhiên, các thao tác trong cùng một Async block vẫn tuần tự. Cần tách các công việc thành những Future riêng, sử dụng `join()` hoặc `join!()` và quản lý Ownership để các Task kết thúc đúng cách.

---

# **Chương 17.3 – Làm việc với nhiều Future hơn (Working With Any Number of Futures)**

Tài liệu gốc: [Rust Book – Chapter 17.3](https://doc.rust-lang.org/stable/book/ch17-03-more-futures.html?utm_source=chatgpt.com)

## **1. Nhường quyền thực thi cho Runtime (Yielding Control to the Runtime)**

Tại mỗi điểm `.await`, Rust cho Runtime cơ hội tạm dừng Task hiện tại và chuyển sang Task khác nếu Future đang chờ chưa sẵn sàng.

Ngược lại, Rust chỉ nhường quyền điều khiển cho Runtime tại các điểm `.await`. Code nằm giữa các điểm `.await` vẫn thực thi đồng bộ.

Nếu một Future thực hiện quá nhiều công việc mà không có điểm `.await`, nó có thể ngăn các Future khác tiến triển. Hiện tượng này gọi là **Starvation**.

### **Sử dụng&#x20;**`sleep().await`

Tài liệu sử dụng hàm `slow()` để mô phỏng công việc mất nhiều thời gian:

```rust
fn slow(name: &str, ms: u64) {
    thread::sleep(Duration::from_millis(ms));
    println!("'{name}' ran for {ms}ms");
}
```

Khi sử dụng `trpl::select(a, b)`, nếu không có điểm `.await` giữa các lần gọi `slow()`, Future `a` sẽ thực hiện toàn bộ công việc trước khi Future `b` được thực thi.

Để hai Future có thể luân phiên thực hiện, thêm `trpl::sleep()`:

```rust
let one_ms = Duration::from_millis(1);

let a = async {
    slow("a", 30);
    trpl::sleep(one_ms).await;

    slow("a", 10);
    trpl::sleep(one_ms).await;

    slow("a", 20);
    trpl::sleep(one_ms).await;
};
```

Tương tự với Future `b`.

Khi đó, hai Future có thể luân phiên thực hiện công việc tại mỗi điểm `.await`.

### **Sử dụng&#x20;**`yield_now().await`

Thực tế, chúng ta không cần chờ một khoảng thời gian mà chỉ muốn nhường quyền thực thi cho Runtime.

Rust cung cấp `trpl::yield_now()`:

```rust
let a = async {
    slow("a", 30);
    trpl::yield_now().await;

    slow("a", 10);
    trpl::yield_now().await;

    slow("a", 20);
    trpl::yield_now().await;
};
```

`yield_now()` giúp nhường quyền thực thi mà không cần chờ Timer như `sleep()`.

### **Cooperative Multitasking**

Async sử dụng cơ chế **Cooperative Multitasking (Đa nhiệm hợp tác)**:

- Mỗi Future quyết định khi nào nhường quyền thực thi thông qua các điểm `.await`.
- Mỗi Future có trách nhiệm không chiếm dụng quyền thực thi quá lâu.
- Async cũng có thể hữu ích với CPU-bound, nhưng phải tính đến chi phí của Async State Machine.
- Việc nhường quyền thực thi không miễn phí và có thể khiến chương trình chậm hơn nếu chia nhỏ công việc không hợp lý.

Trong thực tế, cần đo hiệu năng để xác định điểm nghẽn của chương trình.

## **2. Xây dựng Async Abstraction (Building Our Own Async Abstractions)**

Có thể kết hợp nhiều Future để tạo ra các chức năng Async mới.

Ví dụ: Xây dựng hàm `timeout()` để giới hạn thời gian thực hiện một Future.

### **Khai báo hàm&#x20;**`timeout()`

```rust
async fn timeout<F: Future>(
    future_to_try: F,
    max_time: Duration,
) -> Result<F::Output, Duration> {
    // Implementation
}
```

Ý nghĩa:

- `future_to_try`: Future cần thực thi.
- `max_time`: Thời gian chờ tối đa.
- `F: Future`: Cho phép hàm nhận bất kỳ kiểu dữ liệu nào triển khai `Future`.
- `F::Output`: Kiểu kết quả của Future.
- `Result`: Trả về `Ok` nếu Future hoàn thành trước Timeout, hoặc `Err` nếu hết thời gian chờ.

### **Triển khai bằng&#x20;**`select()`**&#x20;và&#x20;**`sleep()`

```rust
async fn timeout<F: Future>(
    future_to_try: F,
    max_time: Duration,
) -> Result<F::Output, Duration> {
    match trpl::select(
        future_to_try,
        trpl::sleep(max_time)
    ).await {
        Either::Left(output) => Ok(output),
        Either::Right(_) => Err(max_time),
    }
}
```

Cách hoạt động:

- `select()` chờ Future công việc và Future Timer.
- `Either::Left(output)`: Future công việc hoàn thành trước, trả về `Ok(output)`.
- `Either::Right(_)`: Timer hoàn thành trước, trả về `Err(max_time)`.

Ví dụ:

```rust
let slow = async {
    trpl::sleep(Duration::from_secs(5)).await;
    "Finally finished"
};

match timeout(slow, Duration::from_secs(2)).await {
    Ok(message) => println!("Succeeded with '{message}'"),
    Err(duration) => {
        println!("Failed after {} seconds", duration.as_secs())
    }
}
```

Kết quả:

```plaintext
Failed after 2 seconds
```

### **Thứ tự polling của&#x20;**`select()`

Implementation `trpl::select()` không đảm bảo Fairness. Nó luôn polling các đối số theo thứ tự được truyền vào.

Vì vậy, tài liệu truyền Future công việc trước Timer:

```rust
trpl::select(future_to_try, trpl::sleep(max_time))
```

Điều này giúp Future công việc có cơ hội hoàn thành trước, ngay cả khi thời gian Timeout rất ngắn.

Các implementation `select()` khác có thể chọn ngẫu nhiên Future được polling trước.

### **Kết hợp các Future**

Vì Future có thể kết hợp với nhau nên chúng ta có thể xây dựng những công cụ phức tạp từ các thành phần Async nhỏ.

Ví dụ:

- Kết hợp Timeout với Retry.
- Kết hợp Timeout và Retry với các thao tác Network Request.

Trong thực tế, chúng ta thường sử dụng trực tiếp `async`, `await`, cùng với các hàm như `select()` và macro `join!()` để điều khiển việc thực thi các Future bên ngoài.

## **3. Tổng kết kiến thức cần nhớ**

| Khái niệm                | Nội dung                                                    |
| ------------------------ | ----------------------------------------------------------- |
| Await Point              | Điểm `.await` nơi Runtime có thể nhận lại quyền điều khiển. |
| Starvation               | Một Future ngăn các Future khác tiến triển.                 |
| `yield_now()`            | Nhường quyền thực thi cho Runtime.                          |
| Cooperative Multitasking | Mỗi Future chủ động quyết định thời điểm nhường quyền.      |
| Async Abstraction        | Kết hợp các Future để tạo chức năng Async mới.              |
| `F: Future`              | Generic cho phép nhận các kiểu triển khai Future.           |
| `F::Output`              | Kiểu kết quả của Future.                                    |
| `select()`               | Chờ Future hoàn thành trước.                                |
| `timeout()`              | Giới hạn thời gian thực thi của Future.                     |

**Ý chính:** Future chỉ nhường quyền thực thi tại các điểm `.await`. Cần tránh để một Future chiếm dụng quyền thực thi quá lâu. Ngoài ra, có thể kết hợp các Future nhỏ để xây dựng những Async Abstraction như `timeout()`.

---

# **Chương 17.4 – Streams: Các Future theo chuỗi (Streams: Futures in Sequence)**

Tài liệu gốc: [Rust Book – Chapter 17.4](https://doc.rust-lang.org/stable/book/ch17-04-streams.html?utm_source=chatgpt.com)

## **1. Stream là gì?**

Ở phần trước, chúng ta đã sử dụng Receiver của Async Channel. Phương thức `recv()` tạo ra một chuỗi các phần tử theo thời gian. Đây là một ví dụ của khái niệm tổng quát hơn gọi là **Stream**.

Nhiều loại dữ liệu có thể được biểu diễn dưới dạng Stream:

- Các phần tử lần lượt xuất hiện trong hàng đợi.
- Các phần dữ liệu được đọc dần từ hệ thống tệp khi toàn bộ dữ liệu quá lớn để lưu trong bộ nhớ.
- Dữ liệu liên tục đến từ Network.

Vì Stream là Future, chúng ta có thể kết hợp nó với các Future khác để xây dựng những chức năng như:

- Gom nhóm sự kiện để tránh gọi Network quá nhiều lần.
- Đặt Timeout cho chuỗi thao tác kéo dài.
- Giới hạn tần suất sự kiện giao diện để tránh thực hiện công việc không cần thiết.

## **2. So sánh Iterator và Stream**

Stream tương tự như một dạng lặp bất đồng bộ của Iterator.

| Iterator                               | Stream                                     |
| -------------------------------------- | ------------------------------------------ |
| Hoạt động đồng bộ (Synchronous).       | Hoạt động bất đồng bộ (Asynchronous).      |
| Sử dụng phương thức `next()`.          | Sử dụng `next().await`.                    |
| Trả về phần tử tiếp theo ngay lập tức. | Chờ bất đồng bộ để nhận phần tử tiếp theo. |

Stream có API tổng quát hơn Async Channel Receiver. Nó cung cấp phần tử tiếp theo tương tự Iterator, nhưng theo cách bất đồng bộ.

## **3. Tạo Stream từ Iterator**

Rust cho phép tạo Stream từ bất kỳ Iterator nào.

Ví dụ:

```rust
extern crate trpl;

fn main() {
    trpl::block_on(async {
        let values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        let iter = values.iter().map(|n| n * 2);
        let mut stream = trpl::stream_from_iter(iter);

        while let Some(value) = stream.next().await {
            println!("The value was: {value}");
        }
    });
}
```

Các bước thực hiện:

1. Tạo một mảng số từ 1 đến 10.
2. Chuyển mảng thành Iterator bằng `iter()`.
3. Sử dụng `map()` để nhân đôi từng giá trị.
4. Chuyển Iterator thành Stream bằng `trpl::stream_from_iter()`.
5. Sử dụng `while let` và `stream.next().await` để lần lượt nhận các phần tử.

Tuy nhiên, đoạn code trên chưa biên dịch được vì chưa có phương thức `next()` trong phạm vi sử dụng.

## **4. Stream và StreamExt**

Để sử dụng `next()` với Stream, cần đưa trait `StreamExt` vào phạm vi.

Thêm dòng:

```rust
use trpl::StreamExt;
```

Code hoàn chỉnh:

```rust
extern crate trpl;

use trpl::StreamExt;

fn main() {
    trpl::block_on(async {
        let values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        let iter = values.iter().map(|n| n * 2);
        let mut stream = trpl::stream_from_iter(iter);

        while let Some(value) = stream.next().await {
            println!("The value was: {value}");
        }
    });
}
```

Phân biệt hai trait:

- `Stream`: Định nghĩa giao diện cấp thấp, kết hợp các đặc điểm của `Iterator` và `Future`.
- `StreamExt`: Cung cấp các API cấp cao hơn cho `Stream`, bao gồm `next()` và những phương thức tiện ích tương tự Iterator.

`Stream` và `StreamExt` hiện chưa thuộc Standard Library của Rust. Tuy nhiên, nhiều crate trong hệ sinh thái Rust sử dụng các định nghĩa tương tự.

Sau khi import `StreamExt`, chúng ta có thể sử dụng các phương thức tiện ích của trait này tương tự như khi làm việc với Iterator.

## **5. Tổng kết kiến thức**

| Khái niệm            | Ý nghĩa                                             |
| -------------------- | --------------------------------------------------- |
| Stream               | Chuỗi các phần tử được cung cấp theo thời gian.     |
| `Iterator`           | Cơ chế lặp đồng bộ.                                 |
| `Stream`             | Cơ chế lặp bất đồng bộ.                             |
| `stream_from_iter()` | Chuyển Iterator thành Stream.                       |
| `StreamExt`          | Trait cung cấp các phương thức tiện ích cho Stream. |
| `next().await`       | Chờ và lấy phần tử tiếp theo của Stream.            |

**Ý chính:** Stream là dạng lặp bất đồng bộ của Iterator. Nó cho phép xử lý các phần tử xuất hiện theo thời gian và có thể kết hợp với các Future khác.

---
# **Chương 17.5 – Các Trait dành cho Async**

Nguồn: [Rust Book – A Closer Look at the Traits for Async](https://doc.rust-lang.org/stable/book/ch17-05-traits-for-async.html?utm_source=chatgpt.com)

## **1. Future Trait**

Định nghĩa `Future`:

```rust
pub trait Future {
    type Output;

    fn poll(
        self: Pin<&mut Self>,
        cx: &mut Context<'_>
    ) -> Poll<Self::Output>;
}
```

- `Output`: Kiểu kết quả của Future.
- `poll()`: Kiểm tra trạng thái Future.
- `Poll::Ready(value)`: Future hoàn thành.
- `Poll::Pending`: Future chưa hoàn thành, cần kiểm tra lại sau.

Khi gặp `.await`, Rust biên dịch thành code gọi `poll()`. Async Runtime chịu trách nhiệm polling các Future và tạm dừng những Future chưa sẵn sàng để xử lý Future khác.

## **2. Pin và Unpin**

Khi sử dụng `join_all()` với một `Vec` chứa nhiều Future khác kiểu, cần dùng Trait Object:

```rust
let futures: Vec<Box<dyn Future<Output = ()>>> =
    vec![
        Box::new(tx_fut),
        Box::new(rx_fut),
    ];

trpl::join_all(futures).await;
```

Tuy nhiên, code này không biên dịch vì `dyn Future` không triển khai `Unpin`.

**Nguyên nhân:**

- Compiler chuyển Async Block thành State Machine.
- Future có thể chứa Reference trỏ đến dữ liệu bên trong chính nó (Self-referential).
- Nếu Future bị di chuyển trong bộ nhớ, Reference nội bộ có thể trỏ đến vị trí cũ, gây mất an toàn.

**Pin** đảm bảo giá trị được pin không bị di chuyển trong bộ nhớ.

```rust
Pin<Box<SomeType>>
```

`Box` có thể di chuyển, nhưng dữ liệu `SomeType` mà nó trỏ đến vẫn giữ nguyên vị trí.

**Unpin** là Marker Trait:

- `Unpin`: Kiểu dữ liệu có thể di chuyển an toàn.
- `!Unpin`: Kiểu dữ liệu cần giữ nguyên vị trí bộ nhớ khi được pin.
- Compiler tự động triển khai `Unpin` cho các kiểu mà nó xác định là an toàn.

### **Sửa lỗi bằng&#x20;**`pin!`

```rust
use std::pin::{Pin, pin};

let tx_fut = pin!(async move {
    // ...
});

let rx_fut = pin!(async {
    // ...
});

let futures: Vec<Pin<&mut dyn Future<Output = ()>>> =
    vec![tx_fut, rx_fut];

trpl::join_all(futures).await;
```

Sau khi pin các Future, có thể đưa chúng vào `Vec` và sử dụng `join_all()`.

`Pin` và `Unpin` chủ yếu cần thiết khi xây dựng thư viện cấp thấp hoặc Async Runtime.

## **3. Stream Trait**

`Stream` tương tự Iterator bất đồng bộ. Trait này kết hợp:

- `Iterator`: Chuỗi phần tử, trả về `Option<Item>`.
- `Future`: Trạng thái sẵn sàng, trả về `Poll<Output>`.

Định nghĩa `Stream`:

```rust
trait Stream {
    type Item;

    fn poll_next(
        self: Pin<&mut Self>,
        cx: &mut Context<'_>
    ) -> Poll<Option<Self::Item>>;
}
```

Kiểu trả về `Poll<Option<Self::Item>>` có ý nghĩa:

- `Poll::Pending`: Chưa có phần tử sẵn sàng.
- `Poll::Ready(Some(item))`: Có phần tử tiếp theo.
- `Poll::Ready(None)`: Stream đã kết thúc.

## **4. StreamExt Trait**

Thay vì gọi trực tiếp `poll_next()`, có thể sử dụng `next()` thông qua `StreamExt`.

```rust
trait StreamExt: Stream {
    async fn next(&mut self) -> Option<Self::Item>
    where
        Self: Unpin;

    // Other methods...
}
```

- `StreamExt` cung cấp `next()` và các phương thức tiện ích khác.
- `StreamExt` được tự động triển khai cho mọi kiểu triển khai `Stream`.
- Hai trait được tách riêng để cộng đồng có thể bổ sung phương thức tiện ích mà không ảnh hưởng đến `Stream`.
- Khi tự xây dựng Stream, chỉ cần triển khai `Stream`; các phương thức của `StreamExt` có thể sử dụng tự động.

Trong phiên bản `trpl` được tài liệu sử dụng, `next()` có dạng:

```rust
fn next(&mut self) -> Next<'_, Self>
where
    Self: Unpin;
```

`Next` là một Struct triển khai `Future`, cho phép sử dụng `.await`.

## **5. Tổng kết**

| Trait / Type  | Vai trò                                                   |
| ------------- | --------------------------------------------------------- |
| `Future`      | Đại diện cho kết quả sẽ có trong tương lai.               |
| `poll()`      | Kiểm tra trạng thái Future.                               |
| `Poll`        | Biểu thị `Ready` hoặc `Pending`.                          |
| `Pin`         | Đảm bảo dữ liệu được pin không bị di chuyển.              |
| `Unpin`       | Cho phép kiểu dữ liệu di chuyển an toàn.                  |
| `Stream`      | Chuỗi phần tử bất đồng bộ.                                |
| `poll_next()` | Kiểm tra phần tử tiếp theo của Stream.                    |
| `StreamExt`   | Cung cấp `next()` và các phương thức tiện ích cho Stream. |

**Ý chính:** `Future` sử dụng `poll()` để kiểm tra trạng thái. `Pin` và `Unpin` đảm bảo an toàn với Future có Reference nội bộ. `Stream` mở rộng ý tưởng của Future thành chuỗi phần tử bất đồng bộ.

---

# **Tổng hợp: Futures, Tasks và Threads**

Nguồn: [Rust Book – Putting It All Together: Futures, Tasks, and Threads](https://doc.rust-lang.org/stable/book/ch17-06-futures-tasks-threads.html?utm_source=chatgpt.com)

## **1. Ba đơn vị xử lý đồng thời**

Rust cung cấp ba cấp độ xử lý đồng thời:

- **Threads:** Đơn vị thực thi các thao tác đồng bộ. Được hệ điều hành quản lý.
- **Tasks:** Đơn vị thực thi các thao tác bất đồng bộ. Được Runtime quản lý, không cần mỗi task có một thread riêng.
- **Futures:** Đơn vị đồng thời nhỏ nhất. Một Future có thể chứa nhiều Future khác.

Runtime (cụ thể là Executor) quản lý Tasks, còn Tasks quản lý Futures.

Tasks tương tự các thread nhẹ, nhưng có thêm khả năng chuyển đổi giữa các Future trong quá trình thực thi.

## **2. So sánh Threads và Async**

| Threads                                                  | Async                                            |
| -------------------------------------------------------- | ------------------------------------------------ |
| Được hệ điều hành quản lý                                | Được Runtime quản lý                             |
| Mỗi thread tiêu tốn một lượng bộ nhớ nhất định           | Nhiều task có thể chạy mà không cần thread riêng |
| Phù hợp với xử lý song song                              | Phù hợp với nhiều tác vụ chờ I/O                 |
| Chạy đến khi hoàn thành, không có cơ chế Future tích hợp | Có thể chuyển đổi giữa các Future                |

Không có phương pháp nào luôn tốt hơn phương pháp còn lại. Việc lựa chọn phụ thuộc vào loại công việc.

## **3. Khi nào nên dùng Threads hoặc Async?**

- **Threads:** Phù hợp với công việc có thể chia nhỏ để xử lý song song, đặc biệt là công việc nặng CPU (*CPU-bound*).
- **Async:** Phù hợp với nhiều công việc đồng thời, đặc biệt là công việc chờ I/O (*I/O-bound*), chẳng hạn nhận dữ liệu từ nhiều nguồn.

Có thể kết hợp cả hai khi ứng dụng cần cả xử lý song song và xử lý đồng thời.

## **4. Kết hợp Threads và Async**

Ví dụ dưới đây sử dụng một thread để gửi dữ liệu qua async channel, sau đó một Future nhận dữ liệu bằng `recv().await`.

```rust
extern crate trpl;

use std::{thread, time::Duration};

fn main() {
    let (tx, mut rx) = trpl::channel();

    thread::spawn(move || {
        for i in 1..11 {
            tx.send(i).unwrap();
            thread::sleep(Duration::from_secs(1));
        }
    });

    trpl::block_on(async {
        while let Some(message) = rx.recv().await {
            println!("{message}");
        }
    });
}
```

**Luồng hoạt động:**

1. Tạo một async channel gồm sender (`tx`) và receiver (`rx`).
2. Tạo một thread bằng `thread::spawn`, chuyển quyền sở hữu `tx` vào thread bằng `move`.
3. Thread gửi các số từ 1 đến 10, mỗi lần cách nhau một giây.
4. `trpl::block_on` chạy Future bất đồng bộ.
5. Future chờ nhận dữ liệu bằng `rx.recv().await` và in từng message.

Một ví dụ thực tế khác: sử dụng thread riêng để mã hóa video vì công việc này nặng CPU, sau đó thông báo cho giao diện người dùng khi hoàn thành thông qua async channel.

## **5. Tổng kết**

Threads và Async không loại trừ lẫn nhau. Có thể kết hợp chúng để tận dụng ưu điểm của từng phương pháp:

- Threads phù hợp với công việc nặng CPU.
- Async phù hợp với công việc chờ I/O.
- Tasks và Futures giúp quản lý các thao tác bất đồng bộ.
- Runtime có thể sử dụng nhiều thread và tự động phân phối Tasks giữa chúng bằng cơ chế *work stealing* để cải thiện hiệu suất.

Rust cung cấp các công cụ để viết chương trình đồng thời an toàn và hiệu quả, từ web server đến hệ thống nhúng.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://doc.rust-lang.org\&sz=32)

The Rust Programming Language
