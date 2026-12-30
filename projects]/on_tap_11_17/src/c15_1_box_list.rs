//! Bài 15.1 – Kiểu đệ quy với `Box<T>`: danh sách cons.

#[derive(Debug, PartialEq)]
pub enum List {
    Cons(i32, Box<List>),
    Nil,
}

use List::{Cons, Nil};

impl List {
    /// Thêm phần tử vào đầu, lấy ownership danh sách cũ.
    pub fn push_front(self, value: i32) -> List {
        todo!()
    }

    /// [1, 2] thành Cons(1, Cons(2, Nil)).
    pub fn from_slice(values: &[i32]) -> List {
        todo!()
    }

    /// Tổng các phần tử, viết bằng đệ quy và `match`.
    pub fn sum(&self) -> i32 {
        todo!()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn pushes_to_front() {
        let list = Nil.push_front(2).push_front(1);
        assert_eq!(list, Cons(1, Box::new(Cons(2, Box::new(Nil)))));
    }

    #[test]
    fn builds_in_order() {
        assert_eq!(List::from_slice(&[1, 2]), Nil.push_front(2).push_front(1));
        assert_eq!(List::from_slice(&[]), Nil);
    }

    #[test]
    fn sums_without_consuming() {
        let list = List::from_slice(&[1, 2, 3]);
        assert_eq!(list.sum(), 6);
        assert_eq!(list.sum(), 6);
    }
}
