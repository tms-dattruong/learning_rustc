#![allow(dead_code)]
#![allow(unused_variables)]
#![allow(unused_imports)]
#![allow(unused_must_use)]

use std::{env::temp_dir, fs::File, io::{self, ErrorKind, Read}};


pub fn panic_error() {
    // Loi khong the phuc hoi
    let v = vec![1,2,3];

    v[99];
    // thread 'main' (17600) panicked at src\main.rs:9:6:
    // index out of bounds: the len is 3 but the index is 99
    // note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace

    // error: process didn't exit successfully: `target\debug\error_handling.exe` (exit code: 101)
}

pub fn recoverable_error() {
    // Result
    // Khong phai loi nghiem trong dung chuong trinh
    
    // enum Result<T, E> {
    //     Ok(T),
    //     Err(E),
    // }

    let result = File::open("path.txt");
    let file = match result {
        Ok(item) => item,
        Err(error) => panic!("Cannot open file: {error:?}"),        
    };
}

pub fn error_handling() {
    let file = match  File::open("hello.txt") {
        Ok(file) => file,
        Err(error) => match error.kind() {
            ErrorKind::NotFound => {
                File::create("hello.txt")
                .unwrap_or_else(|error| {
                    panic!("Cannot create file: {error:?}");
                })
            }
            _ => {
                panic!("Cannot open file: {error:?}");
            }
        },
    };
}

pub fn unwarp_fn() {
    // Neu Ok lay gia tri, Err tu goi panic!
    let file = File::open("hello.md").unwrap();
}

pub fn expect_fn() {
    // Hoạt động tương tự unwrap(), nhưng cho phép tự viết thông báo lỗi.
    File::open("home.md").expect("Cannot open file");
}

fn read_username_from_file() -> Result<String, io::Error> {
    let mut file = match File::open("hello.txt") {
        Ok(file) => file,
        Err(error) => return Err(error),
    };

    let mut username = String::new();

    match file.read_to_string(&mut username) {
        Ok(_) => Ok(username),
        Err(error) => Err(error),
    }
}

pub fn question_mark_operator() -> Result<String, io::Error> {
    let mut file = File::open("hello.txt")?;

    let mut username = String::new();

    file.read_to_string(&mut username)?;

    Ok(username)

    // Cach hoat dong cua ?
    // Khi gap enum Result
    // neu Ok(value) - Lay gia tri ben trong Ok va tiep tuc chay 
    // neu Err(value) - Tra loi ve ham goi ngay lap tuc, khong chay cac cau lenh phia sau
}

pub fn q_mark_operator_2() -> Result<String, io::Error>{
    let mut username = String::new();

    File::open("hello.txt")?
        .read_to_string(&mut username)?;

    Ok(username)
}


pub fn q_mark_with_option(text: &str) -> Option<char> {
    text.lines().next()?.chars().last()
}