use crate::product::Product;

pub fn print_product(product: &Product) {
    println!("{} - {}", product.name, product.price);
}