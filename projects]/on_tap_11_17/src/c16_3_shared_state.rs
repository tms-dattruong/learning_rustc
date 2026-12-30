//! Bài 16.3 – Chia sẻ trạng thái với `Arc<Mutex<T>>`.
use std::collections::HashMap;
use std::sync::{Arc, Mutex};
use std::thread;

/// `threads` thread, mỗi thread tăng bộ đếm chung `per_thread` lần.
pub fn count_up(threads: usize, per_thread: u32) -> u32 {
    todo!()
}

/// Đếm số lần xuất hiện của mỗi từ. Mỗi dòng xử lý trong một thread,
/// tất cả cùng ghi vào một HashMap chung.
pub fn word_count(lines: Vec<String>) -> HashMap<String, u32> {
    todo!()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn no_update_is_lost() {
        assert_eq!(count_up(8, 1000), 8000);
    }

    #[test]
    fn counts_words_across_lines() {
        let lines = vec!["rust is fast".to_string(), "rust is safe".to_string()];
        let counts = word_count(lines);
        assert_eq!(counts["rust"], 2);
        assert_eq!(counts["is"], 2);
        assert_eq!(counts["safe"], 1);
        assert_eq!(counts.len(), 4);
    }
}
