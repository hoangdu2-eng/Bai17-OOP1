 let product = { //object
    name: "Appple",
    price: 15000,
    base_price: 20000,
    description: "Táo tàu",

    // Phương thức
    info(txt){
        let str = txt + ":Sản phẩm "+ this.name + " có thông tin là "+this.description;
        return str;
    },

    calPercent(){
        let percent = product.price/product.base_price * 100;
        return "Giảm giá " + percent + "%"     
    }
}

// function calPercent(){
//     let percent = product.price/product.base_price * 100;
//     return "Giảm giá " + percent + "%" 
// }

// console.log(product["name"]); //thuộc tính
// console.log(product.calPercent())
console.log(product.info("ABC"))