// Coditional Implementation

use std::fmt::Display;

struct Pair<T> {
    x: T,
    y: T,
}

impl<T> Pair<T> {
    fn new(x: T, y: T) -> Self {
        Self {x, y}
    }
}

impl<T: Display + PartialOrd> Pair<T> {
    fn cmp_display(&self) {
        if self.x >= self.y {
            println!("largest: {}", self.x)
        } else {
            println!("largest: {}", self.y)
        }
    }
}

// Rust còn có thể tự động triển khai một số Trait phổ biến bằng derive
#[derive(Debug, Clone, PartialEq)]
struct User {
    id: u32,
    name: String,
}