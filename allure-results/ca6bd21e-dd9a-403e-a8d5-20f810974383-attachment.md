# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\testRunner.spec.js >> End-to-End API Test Suite Sequence >> Generate Auth Token
- Location: tests\02-create_token.spec.js:6:7

# Error details

```
Error: ENOENT: no such file or directory, open 'D:\Suman_Projects\test-data\auth_token.json'
```

# Test source

```ts
  1  | import { test, expect, request } from "@playwright/test";
  2  | const requestBody = require("../test-data/auth_token_request_body.json");
  3  | import * as fs from "fs";
  4  | 
  5  | export function runAuthTokenTest() {
  6  |   test("Generate Auth Token", async ({ request }) => {
  7  |     const response = await request.post("/auth", {
  8  |       headers: {
  9  |         "Content-Type": "application/json",
  10 |         Accept: "application/json",
  11 |       },
  12 |       data: requestBody,
  13 |     });
  14 |     expect(response.ok()).toBeTruthy();
  15 |     expect(response.status()).toBe(200);
  16 |     const responseBody = await response.json();
  17 |     expect(responseBody.token).toBeDefined();
  18 |     console.log(responseBody);
  19 |     console.log("Auth Token generated successfully:", responseBody.token);
> 20 |     fs.writeFileSync(
     |        ^ Error: ENOENT: no such file or directory, open 'D:\Suman_Projects\test-data\auth_token.json'
  21 |       "../test-data/auth_token.json",
  22 |       JSON.stringify(responseBody),
  23 |     );
  24 |   });
  25 | }
  26 | 
```