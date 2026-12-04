// Problem 1 — UI Price and Quantity

let price = "500" ; 
let quantity = "3" ; 
let totalPrice = price * quantity ; 
console.log ("Total price of the product is " + totalPrice);
console.log(typeof totalPrice)

//Problem 2 — UI Price + Tax

let price1 = "1000";
let tax = "200";
let sum=price + tax;
console.log("The total value is " + sum);

//Problem 3 — Understand + Coercion
let actual = "100";
let expected = 20;
console.log(actual + expected);
//Output will be 10020

//Problem 4 — Understand - Coercion
let actual1 = "100";
let expected1 = 20;

console.log(actual1 - expected1);
//80 (100 will be implicitly converted to number from string , since its with the arithmatic operator -)

//Problem 5 — UI Value and Assertion

let actualPrice = "100";
let expectedPrice = 100;

console.log(actualPrice == expectedPrice);
//Output will be TRUE since its loose equality 
console.log(actualPrice === expectedPrice);
//Output will be FALSE since its a strict equality. Number and String are not the same in actualPrice and Expected price 

//Problem 6 — Fix the Assertion
let actualPrice1 = "500";
let expectedPrice1 = 500;
console.log(actualPrice1 === expectedPrice1);
let newactualPrice =Number(actualPrice1); 
console.log(typeof newactualPrice)
console.log(newactualPrice === expectedPrice1);

//Problem 7 — Environment Variable
//An automation framework reads the timeout from an environment variable:

let timeout = "30000";
let convertedTimeoutValue=Number(30000);
console.log(typeof convertedTimeoutValue);

//Problem 8 — Order ID
let orderId = 12345;
let newOrderId=String(12345);
console.log("ORDER-"+newOrderId);
console.log(typeof newOrderId);

//Problem 9 — Boolean API Value
let status1 = "true";
console.log(typeof status1);
let convertedStatus=Boolean(status1);
console.log("Actual Boolean Value: " + convertedStatus);
console.log(typeof convertedStatus);

//Problem 10 — Input Field Value
let quantity1 = "5";
let newQuantity1= Number(quantity1);
console.log("The quantity is " + newQuantity1);

//Problem 11 — Calculate Cart Total

let price2 = "799";
let quantity2 = "2";
let discount2 = "100";
let result=((price2*quantity2)-discount2);
console.log(result);








