import { test, expect, request } from "@playwright/test";
import * as fs from "fs";
const bookingRequestBody = require("../test-data/create_booking_request_body.json");

export function runCreateBookingTest() {
  test("Create Booking", async ({ request }) => {
    const response = await request.post("/booking", {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      data: bookingRequestBody,
    });
    const responseBody = await response.json();
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    expect(responseBody.booking.firstname).toBe("Suman");
    expect(responseBody.booking.lastname).toBe("Mallick");
    expect(responseBody.booking.totalprice).toBe(1500);
    expect(responseBody.booking.depositpaid).toBe(true);
    expect(responseBody.booking.bookingdates.checkin).toBe("2026-07-10");
    expect(responseBody.booking.bookingdates.checkout).toBe("2026-07-12");
    expect(responseBody.booking.additionalneeds).toBe("Breakfast");
    console.log(responseBody);
    console.log(
      "Booking created successfully with ID:",
      responseBody.bookingid,
    );
    fs.writeFileSync(
      "./test-data/create_booking_response.json",
      JSON.stringify(responseBody),
    );
  });
}
