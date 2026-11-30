import { createServer, type Server } from "node:http";
import { test, expect } from "@playwright/test";
import { BrowserController } from "../src/browser.ts";

let httpServer: Server;
let baseUrl: string;

test.beforeAll(async () => {
  httpServer = createServer((_request, response) => {
    response.writeHead(200, {
      "content-type": "text/html; charset=utf-8",
    });

    response.end(`<!doctype html>
      <html>
        <head><title>Playwright test page</title></head>
        <body>
          <p id="message">Ready</p>
          <button id="change"
            class="change"
            onclick="document.querySelector('#message').textContent = 'Clicked'">
            Change
          </button>
          <button
            class="change"
            onclick="document.querySelector('#message').textContent = 'Wrong button'">
            Change second
          </button>
        </body>
      </html>`);
  });

  await new Promise<void>((resolve) => {
    httpServer.listen(0, "127.0.0.1", resolve);
  });

  const address = httpServer.address();

  if (!address || typeof address === "string") {
    throw new Error("Unable to determine HTTP server address");
  }

  baseUrl = `http://127.0.0.1:${address.port}`;
});

test.afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    httpServer.close((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
});

test.describe("BrowserController", () => {
  let controller: BrowserController;

  test.beforeEach(async () => {
    controller = new BrowserController();
  });

  test.afterEach(async () => {
    await controller.close();
  });

  test("navigates to a page and reads its title and visible text", async () => {
    const result = await controller.navigate(baseUrl);

    expect(result.title).toBe("Playwright test page");
    expect(await controller.getText("#message")).toBe("Ready");
  });

  test("clicks the first matching element and captures a PNG screenshot", async () => {
    await controller.navigate(baseUrl);

    await controller.click(".change");

    expect(await controller.getText("#message")).toBe("Clicked");

    const screenshot = await controller.screenshot();

    expect(screenshot).toBeInstanceOf(Buffer);
    expect(screenshot.subarray(0, 8).toString("hex"))
      .toBe("89504e470d0a1a0a");
  });

  test("rejects unsupported URL protocols", async () => {
    await expect(
      controller.navigate("file:///etc/passwd")
    ).rejects.toThrow(
      /Only HTTP and HTTPS URLs are supported/
    );
  });
});
