//! Bài 16.1 – Chia việc cho nhiều thread bằng `spawn`, `move`, `join`.
use std::thread;

/// Chia `numbers` thành các khối `chunk_size` phần tử (chunk_size > 0),
/// mỗi khối tính tổng trong một thread riêng, rồi cộng các kết quả.
pub fn parallel_sum(numbers: Vec<i32>, chunk_size: usize) -> i32 {
    todo!()
}

/// Chạy `f` trong thread mới. Thread panic thì trả về Err("thread panicked").
pub fn run_guarded<F>(f: F) -> Result<i32, String>
where
    F: FnOnce() -> i32 + Send + 'static,
{
    todo!()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sums_all_chunks() {
        assert_eq!(parallel_sum((1..=100).collect(), 7), 5050);
        assert_eq!(parallel_sum(vec![], 3), 0);
    }

    #[test]
    fn returns_thread_value() {
        assert_eq!(run_guarded(|| 42), Ok(42));
    }

    #[test]
    fn join_reports_panic() {
        assert_eq!(
            run_guarded(|| panic!("hỏng")),
            Err("thread panicked".to_string())
        );
    }
}
