import { test, expect } from '@playwright/test';

test("Delete user", async ({ request}) => {
  const response = await request.delete('https://reqres.in/api/users/'+userid);
  expect(response.status()).toBe(204);
  })
