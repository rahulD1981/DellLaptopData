import {test,expect} from "@playwright/test";

test("TO Match Objects",async({request})=>{ // request fixture need to pass here

const requestBody = {
    firstname: "rahul",
    lastname: "dhoke",
    totalprice: 171,
    depositpaid: true,
    bookingdates: {
       checkin: "2019-11-26",
       checkout: "2020-05-27"
    },
    additionalneeds: "Breakfast"
}

    //sending request body to the server
     //below will rturn one response hence we are saving in vairable   
    const response = await request.post("/booking/",{data : requestBody}); // this will return 
    const responseBody = await response.json(); // to convert response to json format
    
    //Validation    
    const booking = responseBody.booking
    expect(booking).toMatchObject({
        firstname: "rahul",
        lastname: "dhoke",  })
  })

