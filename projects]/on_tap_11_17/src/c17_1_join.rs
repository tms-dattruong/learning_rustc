//! Bài 17.1 – Chạy đồng thời nhiều future.
use std::time::Duration;

/// Giả lập gọi mạng: mất `ms` mili giây.
pub async fn fetch(id: u32, ms: u64) -> String {
    trpl::sleep(Duration::from_millis(ms)).await;
    format!("page {id}")
}

/// Chạy đồng thời fetch(1, 200) và fetch(2, 200).
pub async fn fetch_two() -> (String, String) {
    todo!()
}

/// Mỗi id chạy fetch(id, 200) trong một task riêng (`trpl::spawn_task`).
/// Kết quả giữ đúng thứ tự của `ids`.
pub async fn fetch_all(ids: Vec<u32>) -> Vec<String> {
    todo!()
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::Instant;

    #[test]
    fn two_run_concurrently() {
        trpl::block_on(async {
            let start = Instant::now();
            let pages = fetch_two().await;
            assert_eq!(pages, ("page 1".to_string(), "page 2".to_string()));
            assert!(
                start.elapsed() < Duration::from_millis(390),
                "đang chạy tuần tự"
            );
        });
    }

    #[test]
    fn all_run_concurrently_in_order() {
        trpl::block_on(async {
            let start = Instant::now();
            assert_eq!(
                fetch_all(vec![3, 1, 2]).await,
                vec!["page 3", "page 1", "page 2"]
            );
            assert!(
                start.elapsed() < Duration::from_millis(390),
                "đang chạy tuần tự"
            );
        });
    }
}
