//! Bài 15.3 – Cây có parent/children với `Rc`, `RefCell`, `Weak` (không tạo reference cycle).
use std::cell::RefCell;
use std::rc::{Rc, Weak};

#[derive(Debug)]
pub struct Node {
    pub value: i32,
    pub parent: RefCell<Weak<Node>>,
    pub children: RefCell<Vec<Rc<Node>>>,
}

impl Node {
    pub fn new(value: i32) -> Rc<Node> {
        Rc::new(Node {
            value,
            parent: RefCell::new(Weak::new()),
            children: RefCell::new(vec![]),
        })
    }
}

/// Nối hai chiều: parent sở hữu child (Rc), child chỉ trỏ yếu về parent (Weak).
pub fn add_child(parent: &Rc<Node>, child: &Rc<Node>) {
    todo!()
}

/// Giá trị của parent, hoặc None nếu không có / đã bị drop.
pub fn parent_value(node: &Node) -> Option<i32> {
    todo!()
}

/// Tổng giá trị của node và toàn bộ con cháu.
pub fn total(node: &Node) -> i32 {
    todo!()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn links_both_ways() {
        let (branch, leaf) = (Node::new(5), Node::new(3));
        assert_eq!(parent_value(&leaf), None);
        add_child(&branch, &leaf);
        assert_eq!(parent_value(&leaf), Some(5));
        assert_eq!(branch.children.borrow().len(), 1);
    }

    #[test]
    fn parent_is_held_weakly() {
        let leaf = Node::new(3);
        {
            let branch = Node::new(5);
            add_child(&branch, &leaf);
            assert_eq!((Rc::strong_count(&branch), Rc::weak_count(&branch)), (1, 1));
            assert_eq!(Rc::strong_count(&leaf), 2);
        }
        assert_eq!(parent_value(&leaf), None); // branch đã drop, không bị leak
        assert_eq!(Rc::strong_count(&leaf), 1);
    }

    #[test]
    fn totals_whole_tree() {
        let (root, mid, leaf) = (Node::new(1), Node::new(10), Node::new(100));
        add_child(&root, &mid);
        add_child(&mid, &leaf);
        assert_eq!(total(&root), 111);
    }
}
