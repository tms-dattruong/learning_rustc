//! Bài 11.2 – Hàm trả về `Result` và test dùng toán tử `?`.

/// Đọc chuỗi dạng "10x20" thành (10, 20).
/// Thiếu chữ `x` hoặc có phần không phải số thì trả về `Err` kèm mô tả.
pub fn parse_size(input: &str) -> Result<(u32, u32), String> {
    todo!()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_valid_size() -> Result<(), String> {
        // Dùng `?` lấy kết quả của parse_size("10x20"), so sánh, rồi trả về Ok(()).
        todo!()
    }

    #[test]
    fn rejects_missing_separator() {
        assert!(parse_size("1020").is_err());
    }

    #[test]
    fn rejects_non_number() {
        assert!(parse_size("10xabc").is_err());
        assert!(parse_size("x20").is_err());
    }
}
