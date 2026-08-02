import { test, expect, request } from "@playwright/test";
const bookingDetails = require("../test-data/create_booking_response.json");

export function runGetBookingIdsTest() {
  test("Get Booking IDs", async ({ request }) => {
    const firstname = bookingDetails.firstname;
    const getResponse = await request.get("/booking", {
      params: {
        firstname: firstname,
      },
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    const getResponseBody = await getResponse.json();
    console.log(getResponseBody);
    expect(getResponse.ok()).toBeTruthy();
    expect(getResponse.status()).toBe(200);
  });
}
