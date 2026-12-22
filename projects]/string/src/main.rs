fn main() {
    let mut s = String::new();
    let s = String::from("Hello Rust");
    let s = "Hello".to_string();

    let mut s = String::from("Hello");
    let s2 = String::from(" D");

    s.push_str(" Rust");

    s.push_str(&s2);

    s.push('T');

    let s3 = String::from(" tms");
    s += &s3;

    let full = format!("{s} {s2}");

    let slice = &full[0..5];

    println!("{s}");
    println!("{full}");
    println!("{slice}");

}
