import { test, expect } from '@playwright/test';

test('java script examples', async ({ page }) => {

       let a = 4
            let c = "String"
            let d = true
            let e = null    //no value is presendt
            let g = undefined   //
 
             console.log(typeof(a)); // number
    console.log(typeof(c)); // string
    console.log(typeof(d)); // boolean
    console.log(typeof(e)); // object (null is treated as object in JS)
    console.log(typeof(g)); // undefined

    //if else
        if(a==4) {
            console.log("value is 4");
        }
            else {
            console.log("value is not 4");
            }
      
            //while loop 
          
            d = 1
            while(d<5) {
                console.log("value of d is  ===" + d );
                d++;
            }

                //do while
                e = 1
                do {
                    
                    console.log("value of e in do while========" + e );
                    e++;

                }while(e<10);

                //for loop
                for(let i=0; i<5; i++) {
                    console.log("value of i in for loop========" + i );
                }

                //and operator
                if(a==4 && c=="String") {
                    console.log("and operator is working");
                }

                //or operator
                if(a==4 || c=="String") {
                    
                }
                    //not operator
                    if(!(a==5)) {   
                            console.log("not operator is working");
                    }
})
