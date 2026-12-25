#![allow(unused_must_use)]

mod error_handle;
mod custom_type;

use custom_type::*;
use error_handle::*;

fn main() {
    // expect_fn();

    // q_mark_operator_2();

    let g = Guess::new(12).value();

    println!("{g}");
}

