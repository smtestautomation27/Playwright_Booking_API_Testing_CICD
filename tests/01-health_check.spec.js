import { test, expect, request } from "@playwright/test";

export function runHealthCheckTest() {
  test("Health Check", async ({ request }) => {
    const response = await request.get("/ping");
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);
    console.log("Health Check successful. Response status:", response.status());
  });
}
