#![allow(unused)]

mod generic;
mod trait_lesson;
mod trait_coditional;
mod life_time;

use std::result;

use generic::largest;
use generic::Point;
use generic::Point2;

use trait_lesson::{Summary, SocialPost};
use trait_lesson::{notify_fn, return_summarizable};

use life_time::{longest, longest_2};

fn main() {
    // generic();

    // trait_lesson();

    life_time();
}


fn generic() {
    let number = [1,2,3,4];
    let result = largest(&number);

    println!("{result}");

    let chars = vec!['a', 'b', 'c', 'd'];
    let result = largest(&chars);

    println!("{result}");

    let flt = Point::setter(1.0, 1.2);
    let value= flt.getter();
    println!("value: {}, {}",value.0, value.1);
    println!("value: {}, {}",flt.x(), flt.y());


    let point2 = Point2 {
        x: "da",
        y: 1
    };

    println!("x: {}, y: {}", point2.x, point2.y);

    println!("distance_from_origin {}", flt.distance_from_origin());
}

fn trait_lesson() {
    let post = SocialPost {
        username: String::from("Dat"),
        content: String::from("learning rust"),
    };

    println!("{}", post.summarize());

    println!("{:?}", notify_fn(&post));
}

fn life_time() {
    let string1 = String::from("long string");

    {
        let string2 = String::from("xyz");

        let result = longest(
            string1.as_str(),
            string2.as_str(),
        );

        let r2 = longest_2(
            string1.as_str(),
            string2.as_str(),    
        );

        println!("{result}");
        println!("{r2}");
    }

}