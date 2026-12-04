/*Operators 

1. Arithmetic Operators
Eg: +, -, *, /, %

2. Assignment Operators
Eg: =, +=, -=, *=, /=

3. Comparison Operators
Eg: ==, !=, ===, !==, <, >, <=, >=

4. Logical Operators
Eg: &&, ||, !

5. Bitwise Operators
Eg: &, |, ^, ~, <<, >>, >>>

6. Ternary Operator
Eg: condition ? expression1 : expression2

7. Typeof Operator
Eg: typeof variable

8. Delete Operator
Eg: delete object.property

9. Void Operator
Eg: void expression

10. In Operator
Eg: property in object

11. Instanceof Operator
Eg: variable instanceof Constructor

*/

//Arithmetic Operators
let num1=100;
let num2=20;

let result= num1+num2;
console.log(num1+num2);

console.log("The result")

console.log("The result is "+(num1+num2));
console.log("The result is "+(num1-num2));
console.log("The result is "+(num1*num2));
console.log("The result is "+(num1/num2));
console.log("The result is "+(num1%num2));

console.log(90/0);
console.log(0/0);
//Either assign the result to a variable or use it directly in the console.log statement or use () to group the expression and get the result.  

//UNARTY OPERATORS
let num3=10;
//PRE-INCREMENT
console.log(++num3);

//POST-INCREMENT
console.log(num3++);

//PRE-DECREMENT
console.log(--num3);

//POST-DECREMENT        
console.log(num3--);


//Relational Operators
let num4=10;
let num5=20;

console.log(num4<num5);
console.log(num4>num5);
console.log(num4<=num5);
console.log(num4>=num5);
console.log(num4==num5);
console.log(num4!=num5);

//Logical Operators
let a=true;
let b=false;

console.log(a && b);
console.log(a || b);
console.log(!a);

//Ternary Operator
let age=18;
let result1= (age>=18) ? "Eligible to vote" : "Not eligible to vote";
console.log(result1);

//Typeof Operator
let num6=100;
console.log(typeof num6);

let str="Hello";
console.log(typeof str);

let bool=true;
console.log(typeof bool);

let obj={name:"Afreen", age:25};
console.log(typeof obj);

let arr=[1,2,3,4,5];
console.log(typeof arr);

let func=function(){};
console.log(typeof func);

let und;
console.log(typeof und);

let nul=null;
console.log(typeof nul);

//Delete Operator
let person={name:"Afreen", age:25};
console.log(person);
delete person.age;
console.log(person);

//Void Operator
function myFunction() {
  console.log("Hello");
}
void myFunction();

//In Operator
let car={make:"Toyota", model:"Camry"};
console.log("make" in car);
console.log("year" in car);

//Instanceof Operator
function Person(name) {
  this.name=name;
}
let person1=new Person("Afreen");
console.log(person1 instanceof Person);     

console.log(null+1);

console.log(1 + "2" + 3);

console.log(10 > 5 > 1);

12341234512345678901123456789012323456789012345678990909090909qq123456789001234457767890
let a1 = 2;
let b1 = a1++ + ++a1;
    console.log(a1, b1);

    console.log(5 * 2 == "10");

    let x = 1;
let y = ++x + x++ + x;
console.log(x, y);
