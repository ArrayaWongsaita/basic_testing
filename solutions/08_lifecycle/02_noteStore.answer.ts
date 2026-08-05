import { afterEach, expect, test } from "vitest";
import { addNote, clearNotes, getNotes } from "../../src/08_lifecycle/playground/02_noteStore.js";

afterEach(clearNotes);
test("noteStore should keep a note during one test", () => { addNote("read the lesson"); expect(getNotes()).toEqual(["read the lesson"]); });
test("noteStore should clean up a second note after the test", () => { addNote("second"); expect(getNotes()).toContain("second"); });
test("noteStore should keep two different notes", () => { addNote("read"); addNote("write"); expect(getNotes()).toEqual(["read", "write"]); });
test("noteStore should not duplicate the same note", () => { addNote("repeat"); addNote("repeat"); expect(getNotes()).toHaveLength(1); });
test("noteStore should start empty after cleanup", () => expect(getNotes()).toEqual([]));
