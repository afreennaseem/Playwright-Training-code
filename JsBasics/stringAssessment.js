//Count the number of words in a sentence. 
let sentence = "I am learning javascript";
let words= sentence.split(" ");
console.log(words);
console.log(words.length);

//Remove duplicate characters from a string. 
let word="Programming";
  let uniqueword="";
for(let i=0;i<word.length;i++)
    {
   if(!uniqueword.includes(word[i]))
    {
    uniqueword=uniqueword+word[i]
  
   }
  }
  console.log(uniqueword);

//Capitalize the first letter of a string. 
let text="javascript";
let newText=text.replace("j","J");
console.log(newText);

//Remove all spaces from a string. 
let sentence1="Welcome to learn playwright";
let newSentence1=sentence1.replaceAll(" ","");
console.log(newSentence1);

//Find the number of characters in a string with and without using length. 
let text3="Playwright"
//with length property
console.log(text3.length);

//without length
let text4=text3.split("")
let count=0;
for(let i of text4)
{
  count=count+1
}
console.log(count)


//Count the number of vowels in a string. 
let originaltext="Javascript";
let vowellist="aeiou";
let count1=0;

for (let i of originaltext.toLowerCase())
{
  if(vowellist.includes(i))
  {

    count1=count1+1
    
  }
}
  console.log("count is "+ count1);

  //Reverse a string given string
  let givenString="Learn Playwright with Js";
  let reverseString=[];
  for (let i=givenString.length-1;i>=0;i--)
{

  reverseString=reverseString+givenString[i]

}
console.log(reverseString);


 



