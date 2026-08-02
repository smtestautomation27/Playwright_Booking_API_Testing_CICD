import { test, expect, request } from "@playwright/test";
const bookingDetails = require("../test-data/create_booking_response.json");

export function runGetBookingDetailsTest() {
  test("Get Booking Details After Creation", async ({ request }) => {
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
    expect(ResponseBody.firstname).toBe("Suman");
    expect(ResponseBody.lastname).toBe("Mallick");
    expect(ResponseBody.totalprice).toBe(1500);
    expect(ResponseBody.depositpaid).toBe(true);
    expect(ResponseBody.bookingdates.checkin).toBe("2026-07-10");
    expect(ResponseBody.bookingdates.checkout).toBe("2026-07-12");
    expect(ResponseBody.additionalneeds).toBe("Breakfast");
  });
}
