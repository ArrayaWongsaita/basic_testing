import { afterEach, expect, test } from "vitest";
import { addNote, clearNotes, getNotes } from "./02_noteStore.js";

afterEach(() => {
  clearNotes();
});

test("noteStore should keep a note during one test", () => {
  addNote("read the lesson");
  expect(getNotes()).toEqual(["read the lesson"]);
});

test.todo("noteStore should clean up a second note after the test");
test.todo("noteStore should keep two different notes");
test.todo("noteStore should not duplicate the same note");
test.todo("noteStore should start empty after cleanup");
