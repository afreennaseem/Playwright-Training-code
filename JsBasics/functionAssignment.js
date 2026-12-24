//1. Calculate Test Score 
 function calculateScore(num1,num2,num3){

    let addedScore=num1+num2+num3;
    return addedScore
 }

let receivedScore=calculateScore(10,10,10);
console.log("The addition of 3 numbers are "+receivedScore);

//2.Check Test Status 
function testStatus(score){

    if(score>=40)
    {
        console.log("The staudent has passed");
        
    }else
    {
        console.log("The student has failed")
    }

}

testStatus(78);

//3.Validate Username 


function validateUsername(username)
{
    if(typeof username !== "string")
    {
        return false
    }
    else if (username === "")
    {
        return false
    }
    else if (username.length<5)
    {
        return false
    }
    else 
    {
        return true
    }

}

if (validateUsername("john"))
{
    console.log("Its is a valid username")
}
else
{
    console.log("Its an invalid username");
    
}

//4. Validate Login Credentials 
let login=function(username,password)
{
    if(username==="admin" && password==="admin123")
    {
        return true;
}else
{
    return false;

}
}

if (login("admi","admin123"))
{
    console.log("Its a valid username")
}
else 
{
    console.log("Its an invalid username")
}

//5. Validate Password
function hasDigit(text) {
  for (let i = 0; i < text.length; i++) {
    if (text[i] >= "0" && text[i] <= "9") {
      return true;   // found a digit
    }
  }
  return false;      // loop finished, no digit found
}

function validatePassword(password) {
  if (typeof password !== "string") {
    return false;
  } else if (password.length < 8) {
    return false;
  } else if (!hasDigit(password)) {
    // No digit found, so the password is invalid
    return false;
  } else {
    return true;
  }
}

if (validatePassword("12378999"))
{
    console.log("The password is valid");
    
}
else
{
    console.log("Password is invalid");
    
}


//6.Browser Test Using Callback 

 function browserSimulation(browserName)
 {

    switch(browserName)
    {
        case "chromium":
            return "Test is passed in Chromium"
            break;

            case "webkit":
               return "Test is passed in webkit"
                break;

                default:
                   return "Unknown browser"

    }
    
 }


 function runBrowserTest(browserName,callBack)
 {

   let testResult= browserSimulation(browserName)
   callBack(browserName,testResult)

 }
 //call
 runBrowserTest("chromium",function(browser,result)
 {
    console.log("The browser is"+browser)
    console.log("The result is "+ result)

 })

 //7. Display Browser Names Using forEach() 
 let arr=["chromium","firefox","webkit"];

 arr.forEach((element)=>
 {
    {
    console.log("The browser is "+element)
    }

 }
)

//Calculate Final Prices Using map() 
 let productPrices=[1000,2000,3000,4000];
 let newArr=productPrices.map((element)=>
 {
 
   let updatedPrices=[];
   let  gstCalculatedValue=element*0.18;
    let total=element+gstCalculatedValue;
    updatedPrices=updatedPrices+total;
    return updatedPrices;
 }
 )
 console.log(newArr);
 console.log(productPrices);

 //Filter Failed Test Cases 
 let testCases=[  
{ name: "Login Test", statuss: "PASS" }, 
{ name: "Search Test", statuss: "FAIL" }, 
{ name: "Checkout Test", statuss: "PASS" }, 
{ name: "Payment Test", statuss: "FAIL" } 
] 

let filteredvalue=testCases.filter(function(n)
{
return n.statuss==="FAIL"   
}
);
console.log(filteredvalue);

 






