// <'a>	Khai báo Lifetime tổng quát 'a
// x: &'a str	Reference x có Lifetime 'a
// y: &'a str	Reference y có Lifetime 'a
// -> &'a str	Reference trả về có Lifetime 'a

pub fn longest<'a>(
    x: &'a str,
    y: &'a str,
) -> &'a str {
    if x.len() > y.len() {
        x
    } else {
        y
    }
}

// Cách giải quyết phù hợp là trả về dữ liệu sở hữu (Owned Data) thay vì Reference.
pub fn longest_2(
    x: &str,
    y: &str,
) -> String {
    if x.len() > y.len() {
        x.to_string()
    } else {
        y.to_string()
    }
}

// Lifetime trong Method & Struct

struct ImportantExcerpt<'a> {
    part: &'a str,
}

impl <'a> ImportantExcerpt<'a> {
    pub fn get_part(&self) -> &str {
        self.part
    }
}
// impl<'a> khai báo Lifetime sử dụng trong phần triển khai.
// ImportantExcerpt<'a> liên kết Struct với Lifetime đó.
// &self tham chiếu đến đối tượng hiện tại.
// -> &str được suy luận có Lifetime gắn với self.


// Static Lifetime – 'static
// Vi du: String Literal có Lifetime 'static vì nội dung của nó được 
// lưu trực tiếp trong file thực thi của chương trình.
let s: &'static str = "Hello";