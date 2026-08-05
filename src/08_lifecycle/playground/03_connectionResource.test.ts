import { afterAll, beforeAll, expect, test } from "vitest";
import { closeConnection, isConnectionOpen, openConnection } from "./03_connectionResource.js";

beforeAll(() => {
  openConnection();
});

afterAll(() => {
  closeConnection();
});

test("connectionResource should be open for the suite", () => {
  expect(isConnectionOpen()).toBe(true);
});

test.todo("connectionResource should stay open for another test");
test.todo("connectionResource should report an open resource");
test.todo("connectionResource should use one suite setup");
test.todo("connectionResource should stay open for the final test");
