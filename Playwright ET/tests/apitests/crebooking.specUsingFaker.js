import {test,expect} from "@playwright/test";
import { faker, Faker } from "@faker-js/faker";
import {DateTime} from 'luxon';

test("create booking",async({request})=>{ // request fixture need to pass here

    // install faker library -- npm install @faker-js/faker
       firstname =  faker.person.firstName()
       lastname =  faker.person.lastName()
       totalprice = faker.number.int({min:50,max:500})
       depositpaid = faker.datatype.boolean()
       
            const checkin =  DateTime.now().minus({days:1}).toISODate() // to get current date use DateTime.now() and to convert in yyyy-mm-dd format use toISODate()  
            const checkout = DateTime.now().plus({days:1}).toISODate() // to get future date use plus method of DateTime and to convert in yyyy-mm-dd format use toISODate()
       
       

    //creating request body
    const requestBody = { 

       firstname: firstname,
       lastname: lastname,
       totalprice:totalprice,
       depositpaid: faker.datatype.boolean(),
       bookingdates: {
            checkin: checkin, // to get current date use DateTime.now() and to convert in yyyy-mm-dd format use toISODate()  
            checkout: checkout // to get future date use plus method of DateTime and to convert in yyyy-mm-dd format use toISODate()
        },
        
    }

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
        // checkout: "2020-05-27"  // hard coded value will fail here as we are using dynamic date
        //
        
    })

//baseurl logic from config file
 
})