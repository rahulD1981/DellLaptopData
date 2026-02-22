import{test,expect} from "@playwright/test"
import { request } from "http"
//firstname=Mark&

test.skip("Query Paramter - Single Record Only", async({request})=>{
const firstname = "Smith";
const lastname = "Smith";

const response = await request.get('/booking',
    {
        params: 
        {
            firstname,
            lastname
        }
    });
    const responseBody = await response.json();
    console.log(responseBody);
    expect(response.status()).toBe(200);

})

test("Query Paramter - Multiple Record Only", async({request})=>{
//const firstname = "Smith";
const lastname = "Smith";

const response = await request.get('/booking',
    {
        params: 
        {
            //firstname,
            lastname
        }
    });
    const responseBody = await response.json();
    console.log(responseBody);
    expect(response.status()).toBe(200);
    expect(responseBody.length).toBeGreaterThan(1);

    for(const item of responseBody) {
    expect(item).toHaveProperty('bookingid');
    expect(typeof item.bookingid).toBe('number');
    expect(item.bookingid).toBeGreaterThan(0);
   }
})

