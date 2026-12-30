//! Bài 11.1 – Viết test cho code có sẵn.
//! Code phía trên đã đúng. Nhiệm vụ: thay từng `todo!()` trong `mod tests`.

#[derive(Debug)]
pub struct Guess {
    value: i32,
}

impl Guess {
    pub fn new(value: i32) -> Guess {
        if value < 1 {
            panic!("Số phải lớn hơn hoặc bằng 1, nhận được {value}");
        } else if value > 100 {
            panic!("Số phải nhỏ hơn hoặc bằng 100, nhận được {value}");
        }
        Guess { value }
    }

    pub fn value(&self) -> i32 {
        self.value
    }
}

// Hàm private: unit test trong cùng file vẫn gọi được.
fn is_even(n: i32) -> bool {
    n % 2 == 0
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn keeps_valid_value() {
        // Tạo Guess với 50, dùng assert_eq! kiểm tra value().
        todo!()
    }

    #[test]
    fn private_is_even() {
        // Dùng assert! cho một số chẵn và một số lẻ, kèm thông báo lỗi tùy chỉnh.
        todo!()
    }

    #[test]
    #[should_panic(expected = "nhỏ hơn hoặc bằng 100")]
    fn rejects_too_large() {
        // Gọi Guess::new sao cho panic đúng thông báo ở trên.
        todo!()
    }

    #[test]
    #[should_panic(expected = "lớn hơn hoặc bằng 1")]
    fn rejects_too_small() {
        todo!()
    }
}
