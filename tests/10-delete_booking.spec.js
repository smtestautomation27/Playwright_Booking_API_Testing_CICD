import { test, expect, request } from "@playwright/test";
const bookingDetails = require("../test-data/create_booking_response.json");
const authenticationBody = require("../test-data/auth_token.json");

export function runDeleteBookingTest() {
  test("Delete Booking", async ({ request }) => {
    const bookingId = bookingDetails.bookingid;
    const token = authenticationBody.token;

    const deleteResponse = await request.delete(`/booking/${bookingId}`, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: `token=${token}`,
      },
    });
    console.log(deleteResponse);
    expect(deleteResponse.ok()).toBeTruthy();
    expect(deleteResponse.status()).toBe(201);
    expect(deleteResponse.statusText()).toBe("Created");

    console.log(
      "================================GET BOOKING DETAILS AFTER DELETE============================================",
    );
    const getResponseAfterDelete = await request.get(`/booking/${bookingId}`, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
    console.log(getResponseAfterDelete);
    expect(getResponseAfterDelete.ok()).toBeFalsy();
    expect(getResponseAfterDelete.status()).toBe(404);
    expect(getResponseAfterDelete.statusText()).toBe("Not Found");
  });
}
