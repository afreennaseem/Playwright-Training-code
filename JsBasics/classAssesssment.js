//Program 1: Create a Student Class 

class Student{
    name;
    age;
    course;

    constructor(sname,sage,scourse)
    {
    
        this.name=sname;
        this.age=sage;
        this.course=scourse
    }

    displayDetails()
    {
        console.log("Student Name is "+ this.name);
         console.log("Student Age is "+ this.age);
          console.log("Student Course is "+ this.course);   
    }

}

let S1=new Student("Haris",15,"Playwright");
S1.displayDetails();
let S2=new Student("Neils",30,"Selenium");
S2.displayDetails();

//Program 2: Bank Account Class 

class BankAccount{
    accountHolder;
    balance;
    deposit;


    //Constructor

    constructor(BaccountHolder,Bbalance){
        this.accountHolder=BaccountHolder;
        this.balance=Bbalance;
    }

    deposit()
    {
        console.log("The ammount deposited is");
        
    }

    withdraw()
    {
         console.log("The ammount withdrawn is");
    }

    checkBalance()
    {

    console.log("Account Holder is " + this.accountHolder);
    console.log("The balance is "+this.balance);
        
    }
}

let B1=new BankAccount("Mahira",5000)
B1.checkBalance();

//Program 3: Employee Class 

class Employee{
    name;
    salary;
    department;
   

    constructor(Ename,Esalary,Edepartment)
    {
        this.name=Ename;
        this.salary=Esalary;
        this.department=Edepartment;
    }

    totalSalary()
    {
        let bonus=this.salary*0.1
        let totalsalary=this.salary+bonus;
        console.log("The total salary of "+ this.name +totalsalary);

    }
}

let E1=new Employee("Mahira",5000,"QA");
E1.totalSalary();