import { test, expect, request } from "@playwright/test";
const authResponseBody = require("../test-data/auth_token.json");
const bookingDetails = require("../test-data/create_booking_response.json");
const putRequestBody = require("../test-data/update_booking_request_body.json");

export function runUpdateBookingTest() {
  test("Update Booking Details", async ({ request }) => {
    const token = authResponseBody.token;
    const bookingId = bookingDetails.bookingid;
    const putResponse = await request.put(`/booking/${bookingId}`, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: `token=${token}`,
      },
      data: putRequestBody,
    });

    const putResponseBody = await putResponse.json();
    console.log(putResponseBody);
    expect(putResponse.ok()).toBeTruthy();
    expect(putResponse.status()).toBe(200);
    expect(putResponseBody.firstname).toBe("Torsa");
    expect(putResponseBody.lastname).toBe("Mukherjee");
    expect(putResponseBody.totalprice).toBe(2500);
    expect(putResponseBody.depositpaid).toBe(true);
    expect(putResponseBody.bookingdates.checkin).toBe("2026-07-20");
    expect(putResponseBody.bookingdates.checkout).toBe("2026-07-25");
    expect(putResponseBody.additionalneeds).toBe("Breakfast & Dinner");
  });
}
