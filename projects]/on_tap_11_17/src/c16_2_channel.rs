//! Bài 16.2 – Nhiều producer, một consumer với `mpsc`.
use std::sync::mpsc;
use std::thread;

/// Tạo `workers` thread (id từ 0). Mỗi thread gửi hai chuỗi: "{id}:start" và "{id}:done".
/// Trả về toàn bộ message nhận được, theo thứ tự nhận.
pub fn collect_messages(workers: usize) -> Vec<String> {
    todo!()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn receives_everything() {
        let mut messages = collect_messages(3);
        messages.sort();
        assert_eq!(
            messages,
            vec![
                "0:done", "0:start", "1:done", "1:start", "2:done", "2:start"
            ]
        );
    }

    #[test]
    fn keeps_order_within_one_producer() {
        let messages = collect_messages(4);
        for id in 0..4 {
            let position = |s: String| messages.iter().position(|m| *m == s).unwrap();
            assert!(position(format!("{id}:start")) < position(format!("{id}:done")));
        }
    }

    #[test]
    fn no_workers_no_messages() {
        assert!(collect_messages(0).is_empty());
    }
}
