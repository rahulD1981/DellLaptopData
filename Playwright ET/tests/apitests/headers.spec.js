import { test, expect } from '@playwright/test';

test("Headers ", async ({ request}) => {
  const response = await request.post('https://reqres.in/api/users', {
    headers: {
          "Accept": "application/json"
      },  
    data: {
          "name": "kumar",
          "job": "trainer"
      } 
  });
  expect(response.status()).toBe(201);
  expect(response.ok()).toBeTruthy();
 
 })
