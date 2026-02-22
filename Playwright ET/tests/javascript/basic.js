import{test,expect,request} from '@playwright/test';

test('Java script basic ', async ({}) => {

     //Variable -- no need to delcare java script will take care
            //var declaratio let  and const
            let a = 4
            let c = "String"
            let d = true
            let e = null    //no value is presendt
            let g = undefined   //
   //declaring contant
               const flag = true

//Data type -- typeof
     console.log(typeof(a)) 
     console.log(typeof(c))

//not equal to operator     !=

//if else
     //multipel condition else if
      if (a==4){
        console.log(true)
      }
        else
        {
            console.log(false)
        }
 //while loop -- direct satar executng code
        while(a >5){


        }

   //first execute the code then check the contiona 
        do {
            i++
    }while(a > 10); //semicolon is mandatory

 //assignemtn    =
        //comparing value ==
        // And &&    : whne both and condition is tru then only it will work     (if a==2  $&& b==3)
        //Or operator ||
//break //  break the loop


let marks = [1,2,5,6,77,88,99] //creating array
  cy.log(marks[0])  //Retreiv value based on index
  marks[0] = 11  //adding value to an array
  cy.log(marks[0])
  marks.length      //getting the length of an array
  marks.push (100)      //adds new elent to an array at end
  marks.pop         //deleting last element from an array
  marks.unshift(11)     //add element at the begning


  marks.indexOf(100)       //checking index of value
  marks.includes(100)       //check if element exists in an array
  let subMarks = marks.slice(2,4)          //new array from eleemtns 2 to 4 will be created


  for(let i=0; i <marks.length-1;i++){
    cy.log(marks[i])


  }


  //map function modifies each value from the array
  //create array -- find even number and multiple with 3
  var mapArray = subMarks.map(a=>a*3)
  cy.log(mapArray)


  //Filter map and reduce u can write in 1 line


  //sorting an array
  //sorting string array
  var strArray = ['banan','apple','orrange']
  strArray.sort()
  cy.log(strArray)


  let subMarks1 = [100,2,4]
  
let k = subMarks1.sort((a,b)=> a-b)
cy.log(k)

Strings
describe("Test Suite", ()=>{


let a = "rahul tatya dhoke"
a.toLowerCaseCase()      //converting to lower case
a.toUpperCase()      //converting to upper case
let arry1 = a.split('l')      //splitting the string

a.charAt(5)      //retreiving char at index 5
a.concat("Builders")      //concat two strings
a.concat("Builders").concat("again merged  ")      //concat two strings
let b = "rahul tatya dhoke"
console.log(b.replace("tatya","tatyabuilders"))   //replacing string
b.substring(3,7)      //retreiving substring
b.trim()      //removing spaces before and after string


//numbers
let x = 100
let y = 200.55
let z = 55e2    
let k = "100"//exponential value
Number.isInteger(x)      //checking integer or not
//parseint
Number.parseInt(k)      //converting string to integer
Number.parseFloat(y)      //converting string to float
x.toString()      //converting number to string
y.toFixed(1)      //rounding the number after decimal point 
k.typeof()      //checking data type
k.length      //getting lenght of the string
k.toString().length      //converting number to string and getting length of string


//to string
let aj = 100
aj.typeof()      //checking data type

//functions returning a value
function sum(a,b){
    return a+b
}
let sum1 = add(100,200)






a.length        //getting lenght of the string
let substrings = a.slice(3,7)
a(5)           //retreiving value of string
a.split('s')        //splitting the string
 


//  converting string to numer
let b1 = "100"
let c = parseInt(b1)

})
})