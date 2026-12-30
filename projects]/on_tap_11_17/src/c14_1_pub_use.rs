//! Bài 14.1 – Thư viện pha màu: re-export bằng `pub use` và viết doc test.
//!
//! Ví dụ dưới đây là doc test. Nó chỉ biên dịch khi API được re-export:
//!
//! ```
//! use on_tap_11_17::c14_1_pub_use::{PrimaryColor, SecondaryColor, mix};
//!
//! let color = mix(PrimaryColor::Red, PrimaryColor::Yellow);
//! assert_eq!(color, Some(SecondaryColor::Orange));
//! ```

// TODO 1: re-export PrimaryColor, SecondaryColor và mix ở đây.

pub mod kinds {
    #[derive(Debug, PartialEq, Clone, Copy)]
    pub enum PrimaryColor {
        Red,
        Yellow,
        Blue,
    }

    #[derive(Debug, PartialEq, Clone, Copy)]
    pub enum SecondaryColor {
        Orange,
        Green,
        Purple,
    }
}

pub mod utils {
    use super::kinds::{PrimaryColor, SecondaryColor};

    // TODO 2: viết doc comment (///) có mục `# Examples` chứa một doc test cho mix.
    pub fn mix(a: PrimaryColor, b: PrimaryColor) -> Option<SecondaryColor> {
        use PrimaryColor::*;
        match (a, b) {
            (Red, Yellow) | (Yellow, Red) => Some(SecondaryColor::Orange),
            (Yellow, Blue) | (Blue, Yellow) => Some(SecondaryColor::Green),
            (Red, Blue) | (Blue, Red) => Some(SecondaryColor::Purple),
            _ => None,
        }
    }
}
