use std::collections::HashMap;

fn main() {
    let mut scores= HashMap::new();

    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);

    let team = String::from("Blue");
    let score = scores.get(&team);
    
    match score {
        Some(item) => println!("{item}"),
        None => println!("Not found"),
    }

    // for(k ,v) in &scores {
    //     println!("{k}: {v}");
    // }

    // ghi de gia tri
    scores.insert(String::from("Blue"), 15);
    scores.insert(String::from("Blue"), 20);


    // chi them khi key ch ton tai
    scores.entry(String::from("Red")).or_insert(60);
    scores.entry(String::from("Blue")).or_insert(60);

    // cap nhat dua tren gia tri cu
    let score = scores
        .entry(String::from("Blue"))
        .or_insert(0);

    *score += 10;

    
    for(k ,v) in &scores {
        println!("{k}: {v}");
    }

    count_word();
}


fn count_word() {
    let text = "hello world hello rust world hello";

    let mut map = HashMap::new();

    for word in text.split_whitespace() {
        let count = map.entry(word).or_insert(0);

        *count +=1;
    }

    println!("{map:?}");
}
