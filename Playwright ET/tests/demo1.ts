let message : string = "Hello World"; //string type

let age : number = 22;      //number type

let isActive : boolean = true; //boolean type

let numbers : number   [] = [1,2,3,4,5]; //array of numbers

let data : any = "accept any data type"; //any type

//function
function add(a:number, b:number) : number
{
return a+b;
}
add(5,10);

//object
let person : {name:string, age:number} = {name:"Ra", age:22};
console.log(person.name);