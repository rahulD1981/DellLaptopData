
import { test, expect } from '@playwright/test';
import fs from 'fs';
    //create a booking
    //update a booking
    //create a token
    //api chaining
    //data is taken from json files

// Utility function to read JSON files
function readJson(filepath) {
    const content = fs.readFileSync(filepath, 'utf-8');
    return JSON.parse(content);
}


test('update booking',async ({ request}) =>{
const requestBody = readJson('testdata/postreqbody.json');

const createResponse = await request.post('/booking', {data: requestBody});
expect(createResponse.ok()).toBeTruthy();
const responseBody = await createResponse.json();
const bookingId = responseBody.bookingid;
console.log(bookingId); //extracting booking id from response body
console.log("booking id is  "   + bookingId);
//******************till here new booking is created */
//update booking
//token creation
const tokenrequestBody = readJson('testsddata/tokenreq.json');
const tokenResponse = await request.post('/auth', {data: tokenrequestBody});
expect(tokencreateResponse.ok()).toBeTruthy();

const tokenResponseBody = await tokenResponse.json();
const token = tokenResponseBody.token;
console.log("token is  " + token);

//sending update request
const updateRequestbody = fs.readJson(testsddata/putpayload.json);
const updateresponse = await request.put(`/booking/${bookingId}`, 
    {
    headers: {  
    'Cookie': `token=${token}`
    },

     data: updateRequestbody
    });

    expect(updateresponse.ok()).toBeTruthy();
    expect(updateresponse.status()).toBe(200);
    const updateResponseBody = await updateresponse.json();
    console.log(updateResponseBody);
    console.log("booking details updates successfully  ")
});





    