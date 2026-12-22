#[derive(Debug)]

struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn can_hold(&self, react2: &Rectangle) -> bool {
        self.width > react2.width && self.height > react2.height
    }

    fn square(size: u32) -> Self {
        Self {
            width: size,
            height: size,
        }
    }
}

fn main() {
    let react1 = Rectangle {
        width: 30,
        height: 40,
    };

    println!(
        "The area of the reactangle is {} square pixels.",
        react1.area()
    );
    // dbg!(&react1);

    let react2 = Rectangle {
        width: 20,
        height: 30,
    };

    let react3 = Rectangle {
        width: 30,
        height: 50,
    };

    println!(
        "Can react1 hold react2 {}",
        react1.can_hold(&react2)
    );

    println!(
        "Can react1 hold react2 {}",
        react1.can_hold(&react3)
    );

    let sq = Rectangle::square(3);
}