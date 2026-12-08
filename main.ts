// Best AI Shorts Formula — Lock Hook, Caption & Retention
//
// Entry point for the make.fun bounty run: validate one locked
// formula string, then write it verbatim to entry.txt. Nothing
// here renders video — the formula is the deliverable, so the
// code protects its exact bytes.
//
// Reading the formula: 0-2s opens with a 6:00 alarm over a
// blurred wallet ("AI farmed, 1 broke"); the hidden balance is
// the open loop that keeps viewers watching. Captions run as
// karaoke Anton 72 at 62% of frame height, with money-over-time
// figures in yellow as proof and failures flipped red. Three
// ledger beats follow — 02:00 swap +18, 03:30 mint +22, 05:00
// send +16 — then 12-20s absorbs the gas -9 cost with a freeze
// frame turned red, the rehook that pulls drifting viewers back.
// At 20-30s the wallet unblurs to 56-9=$47 and challenges the
// viewer to beat $47, looping back to second zero. Runway
// renders 9:16 at seed 7, ElevenLabs voices at 1.1x, CapCut
// holds captions to 1.5s; the font stays locked across episodes
// while only dollar figures and failure marks vary.
//
// Runtime contract: Node 22.18+ or Bun, node:fs + node:path
// only, no Bun-specific APIs — byte-identical output either way.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The locked formula. Every character is load-bearing: segment
// timings, ledger figures, tool settings, and the vary rule all
// live in this one line, so it must never be reformatted.
const FORMULA =
  "0-2:6:00alarm,wallet blur,'AI farmed.1 broke'loop:bal?karaoke Anton72@62%H,$/time yellow=proof,fail red.2-6:02:00swap+18;6-9:03:30mint+22;9-12:05:00send+16;12-20:gas-9,freeze+red(rehook);20-30:unblur56-9=$47,'Beat$47?'>0sRunway9:16 s7,11Labs1.1x,CapCut1.5s.Lock font,vary$/fail";

// Gate limits for a valid entry. The bounty accepts a single
// short line, so the formula must stay inside this envelope.
const MIN_CHARACTERS = 1;
const MAX_CHARACTERS = 280;
const OUTPUT_FILE_NAME = "entry.txt";
const OUTPUT_MODE = 0o644;

// Count Unicode code points rather than UTF-16 units. Spreading
// a string iterates by code point, which keeps the length check
// honest if a future formula ever carries an astral character.
function countCharacters(text: string): number {
  return [...text].length;
}

// Reject any embedded line break: the gate counts one line, so
// a stray newline or carriage return invalidates the formula.
function assertSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("formula must be a single line without line breaks");
  }
}

// Guard the load-bearing anchors — hook opener, payoff window,
// $47 reveal. An edit that drops one fails loudly here.
const REQUIRED_ANCHORS = ["0-2:", "12-20:", "20-30:", "$47"];

function validateAnchors(text: string): void {
  for (const anchor of REQUIRED_ANCHORS) {
    if (!text.includes(anchor)) {
      throw new Error(`formula is missing its required anchor: ${anchor}`);
    }
  }
}

// Enforce the entry gate before anything touches disk. A formula
// that fails here must produce no output file at all, so every
// problem throws instead of returning a soft warning.
function validateFormula(text: string): void {
  const length = countCharacters(text);
  if (length < MIN_CHARACTERS) {
    throw new Error("formula is empty");
  }
  if (length > MAX_CHARACTERS) {
    throw new Error(
      `formula is ${length} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("formula is only whitespace");
  }
  assertSingleLine(text);
  validateAnchors(text);
}

// Decide where entry.txt belongs. The runner normally sets
// MAKEFUN_OUTPUT_DIR; without it, fall back to the conventional
// absolute output mount first and a local output folder second.
function outputTargets(): string[] {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured !== undefined && configured.length > 0) {
    return [join(configured, OUTPUT_FILE_NAME)];
  }
  return ["/output/entry.txt", "output/entry.txt"];
}

// Write the formula to one target path. The parent directory is
// created recursively so a fresh output mount never needs manual
// setup, and permissions are pinned to 0644 after the write.
function writeEntry(target: string, text: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, "utf8");
  chmodSync(target, OUTPUT_MODE);
}

// One short failure phrase per path, so the final error tells
// the runner's log exactly what went wrong at each target.
function describeFailure(target: string, error: unknown): string {
  const reason = error instanceof Error ? error.message : String(error);
  return `${target} (${reason})`;
}

// Validate first, then try every target. Individual write
// failures are tolerated as long as at least one copy lands;
// zero successful writes is a hard failure worth throwing over,
// with every target's failure reason attached to the error.
function main(): void {
  validateFormula(FORMULA);

  let written = 0;
  const failures: string[] = [];
  for (const target of outputTargets()) {
    try {
      writeEntry(target, FORMULA);
      written += 1;
    } catch (error) {
      failures.push(describeFailure(target, error));
    }
  }

  if (written === 0) {
    throw new Error(
      `could not write entry.txt to any output target: ${failures.join("; ")}`,
    );
  }
}

main();
