import { test, expect, request } from "@playwright/test";
const authResponseBody = require("../test-data/auth_token.json");
const bookingDetails = require("../test-data/create_booking_response.json");
const patchRequestBody = require("../test-data/partial_update_booking_request_body.json");

export function runPartialUpdateBookingTest() {
  test("Partial Update Booking Details", async ({ request }) => {
    const token = authResponseBody.token;
    const bookingId = bookingDetails.bookingid;
    const patchResponse = await request.patch(`/booking/${bookingId}`, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: `token=${token}`,
      },
      data: patchRequestBody,
    });

    const patchResponseBody = await patchResponse.json();
    console.log(patchResponseBody);
    expect(patchResponse.ok()).toBeTruthy();
    expect(patchResponse.status()).toBe(200);
    expect(patchResponseBody.firstname).toBe("Torsa");
    expect(patchResponseBody.lastname).toBe("M");
    expect(patchResponseBody.totalprice).toBe(2325);
    expect(patchResponseBody.depositpaid).toBe(true);
    expect(patchResponseBody.bookingdates.checkin).toBe("2026-07-20");
    expect(patchResponseBody.bookingdates.checkout).toBe("2026-07-25");
    expect(patchResponseBody.additionalneeds).toBe("Breakfast & Dinner");
  });
}
