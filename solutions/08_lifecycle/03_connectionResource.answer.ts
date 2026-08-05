import { afterAll, beforeAll, expect, test } from "vitest";
import { closeConnection, isConnectionOpen, openConnection } from "../../src/08_lifecycle/playground/03_connectionResource.js";

beforeAll(openConnection);
afterAll(closeConnection);
test("connectionResource should be open for the suite", () => expect(isConnectionOpen()).toBe(true));
test("connectionResource should stay open for another test", () => expect(isConnectionOpen()).toBe(true));
test("connectionResource should report an open resource", () => expect(isConnectionOpen()).toBe(true));
test("connectionResource should use one suite setup", () => expect(isConnectionOpen()).toBe(true));
test("connectionResource should stay open for the final test", () => expect(isConnectionOpen()).toBe(true));
