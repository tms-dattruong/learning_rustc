//! Bài 13.1 – Trả về closure, nhận closure, và ba trait Fn / FnMut / FnOnce.

/// Trả về closure cộng thêm `n` vào tham số của nó.
pub fn make_adder(n: i32) -> impl Fn(i32) -> i32 {
    |x| 0 // TODO: thay closure này
}

/// Gọi `f` đúng `times` lần.
pub fn call_n_times<F: FnMut()>(times: usize, f: F) {
    todo!()
}

/// Trả về giá trị trong `cached` nếu có, nếu không thì mới gọi `compute`.
/// Viết bằng một phương thức của Option, không dùng match hay if.
pub fn get_or_compute<F: FnOnce() -> String>(cached: Option<String>, compute: F) -> String {
    todo!()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn adder_captures_n() {
        let add_five = make_adder(5);
        assert_eq!(add_five(10), 15);
        assert_eq!(add_five(-5), 0);
    }

    #[test]
    fn calls_closure_that_mutates() {
        let mut count = 0;
        call_n_times(3, || count += 1);
        assert_eq!(count, 3);
    }

    #[test]
    fn computes_only_when_missing() {
        let hit = get_or_compute(Some("cache".to_string()), || panic!("không được gọi"));
        assert_eq!(hit, "cache");

        let owned = String::from("mới tính");
        assert_eq!(get_or_compute(None, move || owned), "mới tính");
    }
}
