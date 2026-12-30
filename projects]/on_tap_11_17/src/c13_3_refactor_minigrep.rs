//! Bài 13.3 – Cải thiện minigrep bằng iterator: bỏ `clone()`, bỏ `Vec` trung gian.

#[derive(Debug, PartialEq)]
pub struct Config {
    pub query: String,
    pub file_path: String,
}

impl Config {
    /// Nhận iterator (ví dụ `std::env::args()`), lấy từng tham số bằng `next()`.
    /// Lỗi: "Didn't get a query string" hoặc "Didn't get a file path".
    pub fn build(args: impl Iterator<Item = String>) -> Result<Config, &'static str> {
        todo!()
    }
}

/// Trả về iterator lazy thay vì Vec.
pub fn search<'a>(query: &'a str, contents: &'a str) -> impl Iterator<Item = &'a str> {
    std::iter::empty() // TODO: thay iterator rỗng này
}

#[cfg(test)]
mod tests {
    use super::*;

    fn build(list: &[&str]) -> Result<Config, &'static str> {
        Config::build(list.iter().map(|s| s.to_string()))
    }

    #[test]
    fn builds_from_iterator() {
        let config = build(&["minigrep", "rust", "poem.txt"]).unwrap();
        assert_eq!(config.query, "rust");
        assert_eq!(config.file_path, "poem.txt");
    }

    #[test]
    fn names_the_missing_argument() {
        assert_eq!(build(&["minigrep"]), Err("Didn't get a query string"));
        assert_eq!(build(&["minigrep", "rust"]), Err("Didn't get a file path"));
    }

    #[test]
    fn search_is_an_iterator() {
        let mut found = search("a", "abc\nxyz\nbar\ncat");
        assert_eq!(found.next(), Some("abc"));
        assert_eq!(found.count(), 2);
    }
}
