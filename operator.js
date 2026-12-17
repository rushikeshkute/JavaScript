/*LEVEL 2 — Variables + Operators: Shopping Bill
Tasks:
• Create variables for product price and quantity.
• Calculate the subtotal.
• Calculate a 10% discount.
• Calculate 18% GST after applying the discount.
• Display subtotal, discount, GST and final amount.
Focus: Variables, arithmetic operators, percentage calculations */

let product_price=1500;
let quantity=5;

let subtotal=product_price * quantity;

let discount=subtotal * 10/100;

let ammountAfterDiscount=subtotal - discount;

let gst = ammountAfterDiscount * 18/100;

let finalAmount =ammountAfterDiscount + gst;

console.log("Shopping Bill");
console.log("Product Price :Rs ", product_price);
console.log("Product Quantity :", quantity);
console.log("Subtotal: Rs" ,subtotal);
console.log("Discount (10%): Rs " , discount);
console.log("GST (18%): Rs " , gst);
console.log("Final Amount: Rs " , finalAmount);




