//! Bài 15.2 – Implement `Deref`, `DerefMut` và `Drop`.
use std::cell::RefCell;
use std::ops::{Deref, DerefMut};
use std::rc::Rc;

pub struct MyBox<T>(T);

impl<T> MyBox<T> {
    pub fn new(value: T) -> MyBox<T> {
        MyBox(value)
    }
}

impl<T> Deref for MyBox<T> {
    type Target = T;

    fn deref(&self) -> &T {
        todo!()
    }
}

impl<T> DerefMut for MyBox<T> {
    fn deref_mut(&mut self) -> &mut T {
        todo!()
    }
}

/// Khi bị drop, ghi `name` vào `log`.
pub struct Tracker {
    pub name: String,
    pub log: Rc<RefCell<Vec<String>>>,
}

impl Drop for Tracker {
    fn drop(&mut self) {
        // TODO: ghi self.name vào self.log (đừng để todo!() ở đây: panic trong drop có thể abort).
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn length(s: &str) -> usize {
        s.len()
    }

    #[test]
    fn dereferences() {
        assert_eq!(*MyBox::new(5), 5);
    }

    #[test]
    fn deref_coercion_to_str() {
        // &MyBox<String> -> &String -> &str
        assert_eq!(length(&MyBox::new(String::from("Rust"))), 4);
    }

    #[test]
    fn mutates_through_deref_mut() {
        let mut boxed = MyBox::new(vec![1]);
        boxed.push(2);
        *boxed = vec![boxed.len() as i32];
        assert_eq!(*boxed, vec![2]);
    }

    #[test]
    fn drops_in_reverse_order() {
        let log = Rc::new(RefCell::new(Vec::new()));
        let tracker = |name: &str| Tracker {
            name: name.to_string(),
            log: Rc::clone(&log),
        };
        {
            let _a = tracker("a");
            let b = tracker("b");
            let _c = tracker("c");
            drop(b); // drop sớm
        }
        assert_eq!(*log.borrow(), vec!["b", "c", "a"]);
    }
}
