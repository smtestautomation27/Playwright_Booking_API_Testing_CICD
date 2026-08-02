import { test, expect, request } from "@playwright/test";
const bookingDetails = require("../test-data/create_booking_response.json");

export function runGetBookingDetailsAfterPartialUpdateTest() {
  test("Get Booking Details After Partial Update", async ({ request }) => {
    const bookingId = bookingDetails.bookingid;

    const response = await request.get(`/booking/${bookingId}`, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    const ResponseBody = await response.json();
    console.log(ResponseBody);
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    expect(ResponseBody.firstname).toBe("Torsa");
    expect(ResponseBody.lastname).toBe("M");
    expect(ResponseBody.totalprice).toBe(2325);
    expect(ResponseBody.depositpaid).toBe(true);
    expect(ResponseBody.bookingdates.checkin).toBe("2026-07-20");
    expect(ResponseBody.bookingdates.checkout).toBe("2026-07-25");
    expect(ResponseBody.additionalneeds).toBe("Breakfast & Dinner");
  });
}
