# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\testRunner.spec.js >> End-to-End API Test Suite Sequence >> Get Booking Details After Creation
- Location: tests\04-get_booking_details.spec.js:5:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Suman"
Received: "Nikolas"
```

# Test source

```ts
  1  | import { test, expect, request } from "@playwright/test";
  2  | const bookingDetails = require("../test-data/create_booking_response.json");
  3  | 
  4  | export function runGetBookingDetailsTest() {
  5  |   test("Get Booking Details After Creation", async ({ request }) => {
  6  |     const bookingId = bookingDetails.bookingid;
  7  | 
  8  |     const response = await request.get(`/booking/${bookingId}`, {
  9  |       headers: {
  10 |         Accept: "application/json",
  11 |         "Content-Type": "application/json",
  12 |       },
  13 |     });
  14 | 
  15 |     const ResponseBody = await response.json();
  16 |     console.log(ResponseBody);
  17 |     expect(response.ok()).toBeTruthy();
  18 |     expect(response.status()).toBe(200);
> 19 |     expect(ResponseBody.firstname).toBe("Suman");
     |                                    ^ Error: expect(received).toBe(expected) // Object.is equality
  20 |     expect(ResponseBody.lastname).toBe("Mallick");
  21 |     expect(ResponseBody.totalprice).toBe(1500);
  22 |     expect(ResponseBody.depositpaid).toBe(true);
  23 |     expect(ResponseBody.bookingdates.checkin).toBe("2026-07-10");
  24 |     expect(ResponseBody.bookingdates.checkout).toBe("2026-07-12");
  25 |     expect(ResponseBody.additionalneeds).toBe("Breakfast");
  26 |   });
  27 | }
  28 | 
```