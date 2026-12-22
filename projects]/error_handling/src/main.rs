use std::{fs::File, io::ErrorKind};

fn main() {

    expect_fn();
}

fn panic_error() {
    // Loi khong the phuc hoi
    let v = vec![1,2,3];

    v[99];
    // thread 'main' (17600) panicked at src\main.rs:9:6:
    // index out of bounds: the len is 3 but the index is 99
    // note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace

    // error: process didn't exit successfully: `target\debug\error_handling.exe` (exit code: 101)
}

fn recoverable_error() {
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

fn error_handling() {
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

fn unwarp_fn() {
    // Neu Ok lay gia tri, Err tu goi panic!
    let file = File::open("hello.md").unwrap();
}

fn expect_fn() {
    // Hoạt động tương tự unwrap(), nhưng cho phép tự viết thông báo lỗi.
    File::open("home.md").expect("Cannot open file");
}

