import test from "node:test";
import assert from "node:assert/strict";
import { PROJECTS, TERMINAL_COMMANDS } from "../data/portfolio";
import {
  filterProjectsByCategory,
  resolveTerminalCommand,
  validateContactForm,
} from "./portfolio-logic";

test("filterProjectsByCategory returns all projects for All", () => {
  const result = filterProjectsByCategory(PROJECTS, "All");
  assert.equal(result.length, 4);
});

test("filterProjectsByCategory filters by Hardware and AI & Systems", () => {
  const hardware = filterProjectsByCategory(PROJECTS, "Hardware");
  assert.equal(hardware.length, 1);
  assert.equal(hardware[0]?.title, "Arduino Bluetooth Car");

  const ai = filterProjectsByCategory(PROJECTS, "AI & Systems");
  assert.equal(ai.length, 1);
  assert.equal(ai[0]?.title, "Local AI Telegram Bot");

  const web = filterProjectsByCategory(PROJECTS, "Backend & Web");
  assert.equal(web.length, 2);
});

test("resolveTerminalCommand finds matching command and falls back to first", () => {
  const stackCmd = resolveTerminalCommand(TERMINAL_COMMANDS, "stack");
  assert.equal(stackCmd?.id, "stack");

  const fallback = resolveTerminalCommand(TERMINAL_COMMANDS, "nonexistent");
  assert.equal(fallback?.id, TERMINAL_COMMANDS[0].id);
});

test("validateContactForm catches invalid inputs and accepts valid submissions", () => {
  const invalid = validateContactForm({
    name: "A",
    email: "not-an-email",
    message: "Too short",
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: "Alex",
    email: "alex@example.com",
    message: "Interested in collaborating on a Linux backend service.",
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
