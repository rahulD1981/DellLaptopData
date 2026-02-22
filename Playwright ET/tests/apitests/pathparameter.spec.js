import{test,expect} from "@playwright/test";

test.skip("Path Parameter with simple GET",async({request})=>{
    const bookingId = 913;                                
const response = await request.get(`/booking/${bookingId}`);
expect(response.status()).toBe(200);// Assert that the response status is 200 (OK)


})

test("Path Parameter with simple DELETE",async({request})=>{
    const bookingId = 2228;                                
const response = await request.delete(`/booking/${bookingId}`);
expect(response.status()).toBe(204);// Assert that the response status is 200 (OK)


})

