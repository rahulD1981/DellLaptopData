import {test,expect} from "@playwright/test";

test("create booking",async({request})=>{ // request fixture need to pass here

    //creating request body
    const requestBody = { //requestbody is rrepresnting data which we are creating

       firstname: "rahul",
             
       bookingdates: {
            checkin: "2019-11-26",
           
        },
        
    }

    //sending request body to the server
     //below will rturn one response hence we are saving in vairable   
    const response = await request.post("/booking",{data : requestBody}); // this will return 
    const responseBody = await response.json(); // to convert response to json format
        
    //validation
    expect(response.ok()).toBeTruthy(); // to check response is 200 or not
    expect(response.status()).toBe(200); // to check response code is 200 or not

    //validate keys in response body
    expect(responseBody).toHaveProperty("bookingid");
    
    //validate booking details
    const booking = responseBody.booking; // responseBody.booking is object hence we are storing in variable
    expect(booking).toMatchObject({
        firstname: "rahul",
       
   })

   expect(booking.bookingdates).toMatchObject({
        checkin: "2019-11-26",
       
    })

//baseurl logic from config file
 
})