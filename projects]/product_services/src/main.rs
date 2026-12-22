mod product;
mod services;

use product::Product;
use services::product_service::print_product;

fn main() {
    let product = Product {
        name: String::from("Laptop"),
        price: 1500.0,
    };
    
    print_product(&product);
}
