class EmployeeClass
{
    //data
    eid;
    eemployeeName;

    //constructor

    constructor(id,employeeName){
        this.eid=id;
        this.eemployeeName=employeeName;
    }

    //Method
   getemployeeData()
   {
    console.log("Studentname "+this.eemployeeName);
    console.log("StudentId is " + this.eid)
   }

}

let E1=new EmployeeClass(100,"John");
E1.getemployeeData();
