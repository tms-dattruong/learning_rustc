#![allow(unused)]

use std::{fmt::format, iter::Sum};

pub trait Summary {
    fn summarize(&self) -> String {
        String::from("(Read more ...)")
    }
}

pub struct NewArticle {
    pub headline: String,
    pub location: String,
    pub author: String,
    pub content: String,
}

pub struct SocialPost {
    pub username: String,
    pub content: String,
}

impl Summary for NewArticle {
    fn summarize(&self) -> String {
        format!(
            "{}, by {} ({})",
            self.headline,
            self.author,
            self.location
        )
    }
}

impl Summary for SocialPost {
    fn summarize(&self) -> String {
        format!(
            "{}: {}",
            self.username,
            self.content,
        )
    }
}

// Su dung lam tham so 
pub fn notify_fn(item: &impl Summary) {
    println!("Breaking news! {}", item.summarize());
}

// Trait Bound
pub fn notify_fn_2<T: Summary>(item: &T) {
    println!("Breaking news! {}", item.summarize());
}

// Tra ve kieu du lieu Trait
pub fn return_summarizable() -> impl Summary {
    SocialPost {
        username: String::from("dat"),
        content: String::from("Learning")
    }
}
