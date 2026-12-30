//! Bài 13.2 – Tự implement Iterator và nối các adaptor.

/// Đếm từ 1 đến `max` (bao gồm `max`).
pub struct Counter {
    current: u32,
    max: u32,
}

impl Counter {
    pub fn new(max: u32) -> Counter {
        Counter { current: 0, max }
    }
}

impl Iterator for Counter {
    type Item = u32;

    fn next(&mut self) -> Option<Self::Item> {
        todo!()
    }
}

/// Tổng bình phương các số chẵn. Không dùng for/while.
pub fn sum_even_squares(numbers: &[i32]) -> i32 {
    todo!()
}

#[derive(Debug, PartialEq)]
pub struct Shoe {
    pub size: u32,
    pub style: String,
}

/// Lấy ownership của `shoes`, chỉ giữ lại giày đúng `size`.
pub fn shoes_in_size(shoes: Vec<Shoe>, size: u32) -> Vec<Shoe> {
    todo!()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn counter_stops_at_max() {
        let mut counter = Counter::new(2);
        assert_eq!(counter.next(), Some(1));
        assert_eq!(counter.next(), Some(2));
        assert_eq!(counter.next(), None);
        assert_eq!(counter.next(), None);
    }

    #[test]
    fn counter_gets_adaptors_for_free() {
        let total: u32 = Counter::new(5)
            .zip(Counter::new(5).skip(1))
            .map(|(a, b)| a * b)
            .sum();
        assert_eq!(total, 2 + 6 + 12 + 20);
    }

    #[test]
    fn sums_even_squares() {
        assert_eq!(sum_even_squares(&[1, 2, 3, 4]), 20);
        assert_eq!(sum_even_squares(&[]), 0);
    }

    #[test]
    fn filters_by_size() {
        let shoe = |size, style: &str| Shoe {
            size,
            style: style.to_string(),
        };
        let shoes = vec![shoe(40, "sneaker"), shoe(42, "sandal"), shoe(40, "boot")];
        assert_eq!(
            shoes_in_size(shoes, 40),
            vec![shoe(40, "sneaker"), shoe(40, "boot")]
        );
    }
}
