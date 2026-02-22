import { cy } from '@faker-js/faker';
import { test, expect } from '@playwright/test';
import { exec } from 'child_process';
import { request } from 'http';

test.skip('GET API - Validate response data', async ({ request }) => {
  // Send a GET request to an example API
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

  // Assert that the response status is 200 (OK)
  expect(response.status()).toBe(200);

  // Parse JSON response
  const data = await response.json();

  // Log response (optional)
  console.log(data);

  // Assertions
  expect(data).toHaveProperty('id', 1);
  expect(data).toHaveProperty('userId');
  expect(data).toHaveProperty('title');
});

test.skip("Get Request",async({request})=>{
const response = await request.get("https://restful-booker.herokuapp.com")
expect(response.status()).toBe(200);// Assert that the response status is 200 (OK)


})

test("Get Request1",async({request})=>{
const response = await request.get("https://restful-booker.herokuapp.com/booking/")
expect(response.status()).toBe(200);// Assert that the response status is 200 (OK)
expect(response.ok()).toBeTruthy();
expect(response.statusText()).toBe("OK");
expect(response.headers()['content-type']).toBe("application/json; charset=utf-8");
expect(response.headers()).toHaveProperty("content-length");

//IN order to validate body we have to create responseJson Object
const responseBody = await response.json();
expect(responseBody).toHaveProperty("bookingid");
expect(responseBody.length).toBeGreaterThan(0);

})

