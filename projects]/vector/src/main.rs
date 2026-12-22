fn main() {
    // like List<T>      
    let v1: Vec<i32> = Vec::new();

    let mut v2 = vec![1, 2, 3, 4, 5];

    let mut v3 = Vec::new();
    v3.push(10);
    v3.push(20);
    v3.push(30);
    v3.push(40);

    // let value = v1[1];

    match v2.get(1) {
        Some(value) => println!("{value}"),
        None => println!("None")
    };

    for item in &v2 {
        println!("{item}");
    };

    for item in &mut v2 {
        *item += 5;
        println!("{}", item);
    }

    enum Cell {
        Integer(i32),
        Float(f64),
        Text(String),
    }

    let row = vec![
        Cell::Integer(10),
        Cell::Float(3.14),
        Cell::Text(String::from("Hello")),
    ];

}
