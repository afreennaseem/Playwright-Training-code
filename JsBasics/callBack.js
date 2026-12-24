console.log("------------------");

let add=(a,b)=>{console.log(a+b)}
let sub=(a,b)=>{console.log(a-b)}
let multiply=(a,b)=>{console.log(a*b)}
let division=(a,b)=>{console.log(a/b)}


function calculation(num1,num2,callBack)
{
callBack(num1,num2);
}

//call

calculation(100,100,add);
calculation(10,30,multiply);
calculation(100,20,division);



