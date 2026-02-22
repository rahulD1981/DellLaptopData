import{test,expect} from "@playwright/test";
import { request } from "http";

test.skip("Get booking details by ID path parameter", async({request})=>{
    const bookingId = 1;
    const response = await request.get(`/booking/${bookingId}`);
    const responseBody = await response.json();

    //Assertions
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
}) // request fixture need to pass here

test("Get booking details with query parmeter", async({request})=>{
    const firstname = "Mark";
    const lastname = "Smith";
    const response = await request.get("/booking",{
        params:{
            firstname,
            lastname
        }
    });
              const responseBody = await response.json();
              console.log(responseBody);

    //Assertions
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    //check response should notbe empty
    expect(responseBody.length).toBeGreaterThan(0);

    //validate booking id should be number and > 0 and exists
    for(const item of responseBody){
       expect(item).toHaveProperty("bookingid");
       expect(typeof item.bookingId).toBe("number");
       expect(item.bookingid).toBeGreaterThan(0);
    }

}) 
