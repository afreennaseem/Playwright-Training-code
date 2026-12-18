//1. Employee Management System 

let employeeNames=["Rahul","Priya","Amit"];
employeeNames.push("Sneha");
console.log(employeeNames);
employeeNames.pop();
console.log(employeeNames);//Sneha will be removed
employeeNames.unshift("Manager");//Manager will be added in the beginning of the array list
console.log(employeeNames);
employeeNames.shift();//Manager will be removed from the array list
console.log(employeeNames);

//2. Shopping Cart Application 
let products=["Mobile","Laptop","Mouse"];
products.push("Keyboard");
console.log(products);//Keyboard will be added
products.reverse();
console.log(products);//Reverse the product names
let fullString=products.join("|"); 
console.log(fullString);//Converted to single string 

//3. Browser Tabs Automation 
let Tabs=["Google","Youtube","ChatGPT"];
Tabs.pop();
console.log(Tabs);
Tabs.unshift("Github");
console.log(Tabs);
Tabs.reverse();
console.log(Tabs);

//4. Food Delivery Orders 
let foodProducts=["Pizza","Burger","Pasta"];
foodProducts.unshift("Sandwich");
console.log(foodProducts);
foodProducts.shift();
console.log(foodProducts);
let orderString=foodProducts.join(",")
console.log("The orders are "+orderString);

//5. Student Attendance System 
let attendance=["Ankit","Riya","Karan"];
attendance.unshift("Neha");
console.log(attendance);
attendance.pop();
console.log(attendance);
let attendanceCopy=[...attendance];
console.log(attendanceCopy);

//6.QA Test Case Management 
let testcases=["LoginTest","PaymentTest","SearchTest"];
let testcasesCopy=[...testcases];
console.log(testcasesCopy);
let testcase1=testcases[0];
let testcase2=testcases[1];
console.log("First 2 testcases are "+ testcase1 , testcase2);
testcases.reverse();
console.log(testcases);

//7. Movie Recommendation App 
let movieRecommendation=["Inception","Avatar","Titanic"];
movieRecommendation.unshift("Interstellar");
console.log(movieRecommendation);
movieRecommendation.splice(3,1,"Jawan");
console.log(movieRecommendation);
let movieString=movieRecommendation.join("-");
console.log(movieString);

//8. Product Inventory Management 
let productInventory=["Mobile","Laptop","Tablet","Camera"];
productInventory.splice(2,1,"SmartWatch");
console.log(productInventory);
let productInventoryCopy=[...productInventory];
console.log(productInventoryCopy);

//9.Online Course Platform 
let onlineCourse=["Javascript", "Playwright" , "Cypress"];
onlineCourse.shift();
console.log(onlineCourse);//Remmove first course
onlineCourse.unshift("Typescript"); //Add typescript
let deletedCouse=onlineCourse.slice(1)
console.log(deletedCouse);

//10. Music Playlist Application 
let songsList=new Array("Song1","Song2","Song3");
songsList.pop();
console.log(songsList);
songsList.unshift("NewSong");
console.log(songsList);
let songString=songsList.join("");
console.log(songString);

//11. Bug Tracking System 
let bugList=["Bug101" , "Bug102","Bug103"];
bugList.unshift("Bug104");
console.log(bugList);
let deletedBug=bugList.splice(2,1);
console.log(bugList);
let bugListCopy=[...bugList];
console.log(bugListCopy);

//12.Daily Tasks Planner 
let tasks=["Wakeup","Exercise","Study"];
tasks.unshift("Meeting");
console.log(tasks);
tasks.shift();
console.log(tasks);
tasks.reverse();
console.log(tasks);
let taskString=tasks.join("->");
console.log(taskString);

//13. Mobile Contacts List 
let contactList=["Ram","Shyam","Mohan"];
contactList.unshift("Sita");
console.log(contactList);
contactList.pop();
console.log(contactList);
let extractedValue=contactList.slice(0,2)
console.log(extractedValue);

//14. Sports Team Selection 
let sportsTeam=["Virat","Rohit","Gill"];
sportsTeam.unshift("Hardik");
sportsTeam.splice(3,1,"KlRahul");
sportsTeam.reverse();
console.log(sportsTeam);

//15. Real-Time Automation Framework Scenario 
let failedTestcases=["LoginFail","CheckoutFail","SearchFail"];
failedTestcases.unshift("ProfileFail");
console.log(failedTestcases);
failedTestcases.shift();
console.log(failedTestcases);
let failedTestcasesCopy=[...failedTestcases];
console.log(failedTestcasesCopy);
let extractedTestcases=failedTestcases.slice(0,2);
console.log(extractedTestcases);
failedTestcases.splice(1,1,"PaymentFailed");
let testcaseString=failedTestcases.join(",");
console.log(testcaseString);






























