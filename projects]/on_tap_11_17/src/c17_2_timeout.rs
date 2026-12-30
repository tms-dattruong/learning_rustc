//! Bài 17.2 – Tự viết `timeout` từ `trpl::select` và `trpl::sleep`.
use std::time::Duration;
use trpl::Either;

/// `future` xong trước `max_time` thì trả về Ok(kết quả), ngược lại Err(max_time).
pub async fn timeout<F: Future>(future: F, max_time: Duration) -> Result<F::Output, Duration> {
    todo!()
}

#[cfg(test)]
mod tests {
    use super::*;

    async fn work(ms: u64) -> &'static str {
        trpl::sleep(Duration::from_millis(ms)).await;
        "xong"
    }

    #[test]
    fn fast_future_wins() {
        let result = trpl::block_on(timeout(work(10), Duration::from_secs(2)));
        assert_eq!(result, Ok("xong"));
    }

    #[test]
    fn slow_future_times_out() {
        let limit = Duration::from_millis(20);
        assert_eq!(trpl::block_on(timeout(work(2000), limit)), Err(limit));
    }

    #[test]
    fn ready_future_is_polled_first() {
        // max_time = 0: future đã sẵn sàng vẫn thắng nếu nó đứng trước trong select.
        let result = trpl::block_on(timeout(async { 1 }, Duration::ZERO));
        assert_eq!(result, Ok(1));
    }
}
