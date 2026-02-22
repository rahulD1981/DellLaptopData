import { test, expect } from '@playwright/test';

test('IQ question ', async ({ page }) => {
//sum all the values in an array
    let arr = [1,2,3,4,5];
    let sum = 0;
for(let i = 0; i < 5; i++) {
    sum = sum + arr[i]
     }

        console.log("value of sum is ========" + sum );
//sum all the values in an array using lamda function
let total = arr.reduce((sum,marks) => sum + marks,0) //0 is starting 
console.log("value of total is ========" + total );

    })

    test('Even Numbers', async ({ page }) => {
//print even numbers in an array

    let arr1 = [1,2,3,4,5];
    let arr2=[] //creating a blank aarray
for(let i = 0; i < arr1.length; i++) {
    if(arr1[i]%2==0){
        arr2.push(arr1[i])
    }
} 
   console.log("value of even numbers is ========" + arr2 );

   //using lamda function
    let evenArray = arr1.filter(marks => marks%2==0)
    console.log("value of even numbers using lamda function is ========" + evenArray );
})

test('map', async ({ page }) => {
//map means for every element it will perform some operation
//q1 -- multipls each element by 3
let arr3 = [1,2,3,4,5];
let arr4 = arr3.map(marks => marks*3)
console.log("value of map function is ========" + arr4 );
})


test('sort an stringarray', async ({ page }) => {
//map means for every element it will perform some operation
//q1 -- multipls each element by 3
let arstrArray = ["orance","banana","chilli","apple","mango"];
arstrArray.sort() //sort in ascending order
console.log("value of sorted string array in ascending order is ========" + arstrArray );

})