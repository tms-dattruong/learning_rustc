#![allow(unused)]

// Muc  dich Generic
    // Giam code trung lap
    // Tang kha nang tai su dung
    // Tang tinh linh hoat khi thiet ke ham, struct, enum
    // Van dam bao kiem tra du lieu tai thoi diem bien dich

pub fn largest<T: std::cmp::PartialOrd>(list: &[T]) -> &T {
    // Tim phan tu lon nhat
    let mut largest = &list[0];

    for item in list {
        if item > largest {
            largest = item;
        }
    }
    
    largest
}


// Tao struct voi nhieu kieu du lieu
pub struct Point<T> {
    x: T,
    y: T,
}

impl<T> Point<T> {
    pub fn setter(x: T, y: T) -> Self{
        Self{x,y}
    }

    pub fn getter(&self) -> (&T, &T) {
        (&self.x, &self.y)
    }

    pub fn x(&self) -> &T {
        &self.x
    }

    pub fn y(&self) -> &T {
        &self.y
    }
}

impl Point<f64> {
    pub fn distance_from_origin(&self) -> f64 {
        (self.x.powi(2) + self.y.powi(2)).sqrt()
    }
}

pub struct Point2<T, U> {
    pub x: T,
    pub y: U
}

