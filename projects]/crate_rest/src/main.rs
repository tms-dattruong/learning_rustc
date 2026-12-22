// mod front_of_house {
//     pub mod hosting {
//         pub fn add_to_waitlist() {
//             println!("add_to_waitlist")
//         }
//     }

//     mod serving {
//         fn take_order() {}
//         fn serve_order() {}
//     }
// }

// fn serve_order() {
//     println!("Serving order");
// }

// mod kitchen {
//     pub fn cook() {
//         super::serve_order()
//     }
// }

// pub struct User {
//     pub user_name: String,
//     age: u32,
// }

// pub enum Status {
//     Pending,
//     Completed,
// }

// use crate::front_of_house::hosting;
// use crate::front_of_house::hosting as Housting;

// // re-export 
// pub use crate::front_of_house::hosting


// fn main() {
//     crate::front_of_house::hosting::add_to_waitlist();
//     front_of_house::hosting::add_to_waitlist();

//     hosting::add_to_waitlist();

//     Housting::add_to_waitlist();
// }


mod front_of_house;

pub use crate::front_of_house::hosting;

pub fn eat_at_restaurant() {
    hosting::add_to_waitlist();
}