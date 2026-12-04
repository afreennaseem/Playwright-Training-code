//Assignment 1 - Write a JavaScript program to check whether a number is even or odd. 

let number=5;
if(number%2 === 0)
{
    console.log("The number is EVEN");
    
}
else{
    console.log("The number is ODD")
}


//Assignment 2 - Print the day of the week based on number (1–7). 
let day=5;

switch (day) {
    case 1:
        {
            console.log("Its Sunday")
        }
        
        break;

         case 2:
        {
            console.log("Its Monday")
        }
        
        break;
         case 3:
        {
            console.log("Its Tuesday")
        }
        
        break;
          case 4:
        {
            console.log("Its Wednesday")
        }
        
        break;
           case 5:
        {
            console.log("Its Thursday")
        }
        
        break;
            case 6:
        {
            console.log("Its Friday")
        }
        
        break;
              case 7:
        {
            console.log("Its Saturday")
        }
        
        break;
    default:
        break;
}

