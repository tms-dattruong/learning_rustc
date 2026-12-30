//! Bài 12.2 – Hàm tìm kiếm theo TDD, có lifetime. Dùng vòng lặp `for` và `Vec`.

/// Trả về các dòng của `contents` chứa `query` (phân biệt hoa thường).
pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    todo!()
}

/// Giống `search` nhưng không phân biệt hoa thường. Dòng trả về giữ nguyên bản gốc.
pub fn search_case_insensitive<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    todo!()
}

#[cfg(test)]
mod tests {
    use super::*;

    const CONTENTS: &str = "\
Rust:
safe, fast, productive.
Pick three.
Duct tape.
Trust me.";

    #[test]
    fn case_sensitive() {
        assert_eq!(search("duct", CONTENTS), vec!["safe, fast, productive."]);
    }

    #[test]
    fn case_insensitive() {
        assert_eq!(
            search_case_insensitive("rUsT", CONTENTS),
            vec!["Rust:", "Trust me."]
        );
    }

    #[test]
    fn no_match_returns_empty() {
        assert!(search("java", CONTENTS).is_empty());
    }

    #[test]
    fn result_can_outlive_query() {
        let lines = {
            let query = String::from("Pick");
            search(&query, CONTENTS)
        }; // query đã bị drop, kết quả vẫn dùng được vì chỉ mượn từ contents.
        assert_eq!(lines, vec!["Pick three."]);
    }
}
