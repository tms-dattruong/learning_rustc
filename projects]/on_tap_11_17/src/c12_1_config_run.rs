//! Bài 12.1 – `Config::build` và `run` của minigrep.
use std::error::Error;
use std::fs;

#[derive(Debug, PartialEq)]
pub struct Config {
    pub query: String,
    pub file_path: String,
}

impl Config {
    /// args[0] là tên chương trình, args[1] là query, args[2] là đường dẫn file.
    /// Thiếu tham số thì trả về Err("not enough arguments"), không panic.
    pub fn build(args: &[String]) -> Result<Config, &'static str> {
        todo!()
    }
}

/// Đọc file, trả về số dòng có chứa query. Lỗi đọc file phải được truyền ra ngoài.
pub fn run(config: &Config) -> Result<usize, Box<dyn Error>> {
    todo!()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn args(list: &[&str]) -> Vec<String> {
        list.iter().map(|s| s.to_string()).collect()
    }

    #[test]
    fn builds_config() {
        let config = Config::build(&args(&["minigrep", "rust", "poem.txt"])).unwrap();
        assert_eq!(config.query, "rust");
        assert_eq!(config.file_path, "poem.txt");
    }

    #[test]
    fn reports_missing_arguments() {
        assert_eq!(
            Config::build(&args(&["minigrep", "rust"])),
            Err("not enough arguments")
        );
    }

    #[test]
    fn counts_matching_lines() {
        let path = std::env::temp_dir().join("on_tap_c12_1.txt");
        fs::write(&path, "rust is fast\nhello\ntrust me\n").unwrap();
        let config = Config {
            query: "rust".into(),
            file_path: path.to_str().unwrap().into(),
        };
        assert_eq!(run(&config).unwrap(), 2);
    }

    #[test]
    fn missing_file_is_an_error() {
        let config = Config {
            query: "rust".into(),
            file_path: "khong-ton-tai.txt".into(),
        };
        assert!(run(&config).is_err());
    }
}
