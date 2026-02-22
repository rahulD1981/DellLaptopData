import { test, expect } from '@playwright/test';

test('java script examples', async ({ page }) => {

//declare aarray
let arr1 = [1,2,3,4,5];
let arr2 = ["String", "String2", "String3"];
let marks = Array(6)
console.log(arr1); //print entire array
console.log(arr1[1]);//print specific value
console.log(arr1.length); //length of array
arr1.push(6); //add value to  at the end
arr1.pop(); //remove value from the end
arr1.shift(); //remove value from the start
 arr1.unshift(0); //add value to the start   
 arr1.splice(2,0,1.5); //add value at specific index (2nd position, 0 means no deletion, 1.5 is value to be added)
arr1.indexOf(3); //get index of specific value
arr1.includes(3); //check if value is present in array - returns true/false
arrSub = arr1.slice(2,4); //get subset of array (from index 2 to 4-1)


//Interview qquestions
//print all elememts from an arrayt


})