import { test, expect, request } from "@playwright/test";
const requestBody = require("../test-data/auth_token_request_body.json");
import * as fs from "fs";

export function runAuthTokenTest() {
  test("Generate Auth Token", async ({ request }) => {
    const response = await request.post("/auth", {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      data: requestBody,
    });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody.token).toBeDefined();
    console.log(responseBody);
    console.log("Auth Token generated successfully:", responseBody.token);
    fs.writeFileSync(
      "./test-data/auth_token.json",
      JSON.stringify(responseBody),
    );
  });
}
