//! Bài 17.3 – Async channel và Stream.
use std::time::Duration;
use trpl::StreamExt; // cần cho next(), filter(), map() trên stream

/// Một future gửi từng phần tử của `words` (nghỉ 10ms giữa các lần gửi),
/// một future khác nhận bằng `while let`. Chạy cả hai đồng thời.
/// Trả về các message đã nhận.
pub async fn send_and_receive(words: Vec<String>) -> Vec<String> {
    todo!()
}

/// Tạo stream từ `values`, nhân đôi từng phần tử, chỉ giữ số chia hết cho 3,
/// rồi cộng lại bằng `while let`.
pub async fn sum_doubled_multiples_of_three(values: Vec<i32>) -> i32 {
    todo!()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn receives_all_then_stops() {
        let words: Vec<String> = ["hi", "from", "async"].map(String::from).to_vec();
        assert_eq!(trpl::block_on(send_and_receive(words.clone())), words);
    }

    #[test]
    fn sums_stream() {
        assert_eq!(
            trpl::block_on(sum_doubled_multiples_of_three((1..=10).collect())),
            36
        );
    }
}
