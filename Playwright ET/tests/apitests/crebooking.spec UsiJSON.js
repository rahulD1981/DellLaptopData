import {test,expect} from "@playwright/test";
import fs from "fs"; // file system module


test("create booking using external json file ",async({request})=>{ // request fixture need to pass here

    //creating request body
   //this import is required to work with files         import fs from "fs"; // file system module
   
   //read data from file
    const jsonFile = "testdata/postreqbody.json"; // path of json file
    const requestBody = JSON.parse(fs.readFileSync(jsonFile,"utf-8")); // to read file we have to use readfilesync method of fs module

    //sending request body to the server
     //below will rturn one response hence we are saving in vairable   
    const response = await request.post("/booking",{data : requestBody}); // this will return 
    const responseBody = await response.json(); // to convert response to json format
    console.log(responseBody);
    
    //validation
    expect(response.ok()).toBeTruthy(); // to check response is 200 or not
    expect(response.status()).toBe(200); // to check response code is 200 or not

    //validate keys in response body
    expect(responseBody).toHaveProperty("bookingid");
    expect(responseBody).toHaveProperty("booking");
    expect(responseBody.booking).toHaveProperty("additionalneeds");

    //validate booking details
    const booking = responseBody.booking; // responseBody.booking is object hence we are storing in variable
    expect(booking).toMatchObject({

        firstname: requestBody.firstname,
       lastname: requestBody.lastname,
       totalprice: requestBody.totalprice,
       depositpaid: requestBody.depositpaid,
      
   })

   expect(booking.bookingdates).toMatchObject({
        checkin: requestBody.bookingdates.checkin,
        checkout: requestBody.bookingdates.checkout
    })

//baseurl logic from config file
 
})