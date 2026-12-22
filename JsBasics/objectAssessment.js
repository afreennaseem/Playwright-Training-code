//Program 1. Student Object 
let student={
    id :100,
    Name:"John",
    Age: 22,
    Course:"Playwright",
    Marks:55   
}

//1. Print the complete object. 
console.log(student);

//2. Print the student's name
console.log(student.Name);

//3.Print the student's marks. 
console.log(student.Marks);

//4. Change the student's course.
student.Course="Selenium";
console.log(student.Course);

//5.Update the student's marks. 
student.Marks="99";
console.log(student.Marks);

//6.Add a new property city.  
student.City="Aarhus";
console.log(student.City);

//7. Delete the age property
delete student.Age;
console.log(student);

//Program 2. Employee Object 

let Employee={
    id:200,
    Name:"Kevin",
    Department:"Core",
    Designation :"Lead Tech",
    Salary:"5000kr",
}

//Access each property using dot notation.
console.log(Employee.id);
console.log(Employee.Name);
console.log(Employee.Department);
console.log(Employee.Designation);
console.log(Employee.Salary);

//Access each property using bracket notation
console.log (Employee[`id`]);
console.log (Employee[`Name`]);
console.log (Employee[`Department`]);
console.log (Employee[`Designation`]);
console.log (Employee[`Salary`]);

//3. Update the salary.  
let updatedSalary=Employee.Salary="6000kr";
console.log(updatedSalary);

//4. Add a location property.  
console.log(Employee.Location="Copenhagen");


//5. Delete the designation property. 
delete Employee.Designation;
console.log(Employee);

//program 3.Create a testData object 

let testData={
    userName:"Kylie",
    password:"Admin123",
    browser:"Chrome",
    environment:"Staging",
    timeout:"5000ms"
}
let properties=Object.keys(testData);
console.log(properties);
console.log(properties.length);

if(properties.includes("userName"))
{
    console.log("UserName exists");
    
}

//Program 4.Create an object containing test configuration: 

let testConfiguration={
browser: "chromium" ,
headless: true ,
timeout: 30000 ,
retries: 2 
}

let configValues=Object.values(testConfiguration)
console.log(configValues);
console.log(configValues.length);

if(configValues.includes("chromium"))
{
    console.log("chromium exists")
}

//Program 5.Create a user object: 

let userH={
username :"standard_user",
role :"tester",
department :"QA",
experience :5
}

let allEntries=Object.entries(userH);

console.log(allEntries);

//Program 6
const userA = { 
name: "John", 
role: "Tester", 
city: "Pune" 
}; 

let userB={...userA}
userB.role="Automation Engineer";
userB.experineces=5;

console.log(userA);
console.log(userB);

//Program 7.Playwright Configuration Object 
let configObject={
browser: "chromium", 
baseURL: "https://example.com", 
headless: true, 
timeout: 30000, 
retries: 2 
}

let allConfigEntries=Object.entries(configObject);
console.log(allConfigEntries);

console.log(configObject.browser="WebKit");
console.log(configObject.timeout=40000);
console.log(configObject.addScreenhot="only-on-failure");

let configProperty=Object.keys(configObject);
console.log("retries" in configObject)
if(configProperty.includes("retries"))
{
    console.log("Retries exists");
}

let copyConfig={...configObject}
copyConfig.baseURL="https://example123.com";
console.log(copyConfig);
















