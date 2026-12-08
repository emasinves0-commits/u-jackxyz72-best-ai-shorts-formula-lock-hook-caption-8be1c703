// Best AI Shorts Formula — Lock Hook, Caption & Retention (revision S9)
// Emits one compact formula (<=280 characters) for AI Shorts: a hook lock
// for the first two seconds, a caption system, a second-by-second
// retention map, and the tool chain, applied beat by beat to the example
// Short "I Let My AI Farm a Testnet While I Slept".
//
// Design notes (why this revision exists):
// The incumbent formula stated a payoff number the viewer could not
// verify from the beats themselves. S9 closes that gap with ledger
// arithmetic: every overnight action carries its own dollar delta, and
// the deltas sum exactly to the payoff shown in frame zero
// (+18 +22 +13 -6 = +47). A viewer who adds the yellow proof-sum
// words lands on the same +$47 the hook promised, so the loop
// question "Beat$47?" re-opens frame zero with the ledger already
// balanced. The gas failure at 14-21s is the rehook: it is the only
// negative delta, it arrives after three wins, and it is the beat
// the hook's "1 broke" line planted in the first two seconds.
//
// Caption system: karaoke timing in Anton 72 at 62% frame height.
// Only dollar amounts and clock times render yellow, because those
// are the proof-sum words a viewer can check against the payoff;
// the failure word flips red so the rehook reads at a glance even
// with sound off. Everything else stays white so the yellow words
// keep their evidentiary weight.
//
// Tool chain locks: Runway generates at 9:16 / 24fps with seed 7,
// ElevenLabs voices at 1.1x, CapCut captions cut every 1.5s. Daily,
// the seed and font locks stay fixed and only the balance and the
// failure vary, so returning viewers recognise the series by frame
// zero while each episode's ledger stays fresh.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------
// Ledger model: one entry per overnight action. `window` is the
// on-screen second range, `clock` the in-story time of the action,
// `action` what the agent did, `delta` the dollar effect. The sum of
// all deltas must equal PAYOFF_USD — that equality is the celah this
// revision adds, and it is asserted before anything is written.
// ---------------------------------------------------------------------

interface LedgerEntry {
  window: string;
  clock: string;
  action: string;
  delta: number;
  rehook?: boolean;
}

const PAYOFF_USD = 47;

const LEDGER: LedgerEntry[] = [
  { window: "2-6", clock: "02:00", action: "swap", delta: 18 },
  { window: "6-10", clock: "03:30", action: "claim", delta: 22 },
  { window: "10-14", clock: "05:00", action: "bridge", delta: 13 },
  { window: "14-21", clock: "", action: "gas", delta: -6, rehook: true },
];

function ledgerSum(entries: LedgerEntry[]): number {
  let total = 0;
  for (const entry of entries) total += entry.delta;
  return total;
}

function formatDelta(delta: number): string {
  return delta >= 0 ? `+${delta}` : `${delta}`;
}

function formatLedgerEntry(entry: LedgerEntry): string {
  const head = entry.clock.length > 0 ? `${entry.clock}${entry.action}` : entry.action;
  const tail = entry.rehook ? "(rehook)" : "";
  return `${entry.window}:${head}${formatDelta(entry.delta)}${tail}`;
}

// ---------------------------------------------------------------------
// Caption table: which word classes get which treatment. Kept as data
// so the caption segment of the formula is derived from the same
// table a human editor would read, not hand-typed twice.
// ---------------------------------------------------------------------

interface CaptionRule {
  wordClass: string;
  style: string;
  reason: string;
}

const CAPTION_RULES: CaptionRule[] = [
  { wordClass: "$/time", style: "yellow", reason: "proof-sum" },
  { wordClass: "fail", style: "red", reason: "rehook reads muted" },
];

const CAPTION_FONT = "Anton72";
const CAPTION_HEIGHT = "62%H";
const CAPTION_MODE = "karaoke";

function captionSegment(): string {
  const highlighted = CAPTION_RULES.map((rule) =>
    rule.wordClass === "fail"
      ? `${rule.wordClass} ${rule.style}`
      : `${rule.wordClass} ${rule.style}=${rule.reason}`,
  ).join(",");
  return `CAP:${CAPTION_MODE} ${CAPTION_FONT}@${CAPTION_HEIGHT},${highlighted}.`;
}

// ---------------------------------------------------------------------
// Segment builders. Each returns exactly its slice of the formula;
// assembleFormula() concatenates them in retention order.
// ---------------------------------------------------------------------

function hookSegment(): string {
  // Frame zero: alarm clock, overnight balance, spoken line, and the
  // open loop ("what?") that the 14-21s gas failure later answers.
  const spoken = "AI farmed overnight.1 broke";
  return `0-2s:06:00alarm+$${PAYOFF_USD},'${spoken}'(loop:what?).`;
}

function retentionSegment(): string {
  return LEDGER.map(formatLedgerEntry).join(";") + ";";
}

function payoffSegment(): string {
  // The ledger closes on screen, then the loop question points back
  // at frame zero so the Short replays as one continuous argument.
  return `21-30:=+$${PAYOFF_USD},'Beat$${PAYOFF_USD}?'>0s.`;
}

function toolchainSegment(): string {
  const generator = "Runway9:16/24fps s7";
  const voice = "11Labs1.1x";
  const editor = "CapCut/1.5s";
  return `${generator},${voice},${editor}.`;
}

function lockSegment(): string {
  // Series identity locks: same seed, same font, every episode.
  return "Lock s7/font";
}

function assembleFormula(): string {
  return (
    hookSegment() +
    captionSegment() +
    retentionSegment() +
    payoffSegment() +
    toolchainSegment() +
    lockSegment()
  );
}

// ---------------------------------------------------------------------
// Gate rails from the competition rules: UTF-8 text of 1 to 280
// characters, not only white space. Fail loudly rather than emit an
// entry the sealed scorer would mark invalid. The ledger assertion
// guards the revision's whole point: if a future edit breaks the
// arithmetic, the build stops instead of shipping a broken payoff.
// ---------------------------------------------------------------------

function assertLedgerCloses(): void {
  const sum = ledgerSum(LEDGER);
  if (sum !== PAYOFF_USD) {
    throw new Error(`ledger sums to ${sum}, payoff promises ${PAYOFF_USD}`);
  }
}

function assertFormulaFitsGate(text: string): void {
  if (text.trim().length === 0) throw new Error("formula must not be blank");
  if (text.length < 1 || text.length > 280) {
    throw new Error(`length ${text.length} outside 1..280`);
  }
  if (Buffer.byteLength(text, "utf8") > 280) {
    throw new Error("formula exceeds 280 UTF-8 bytes");
  }
}

// Stage-2 rails (revision cure): three extra validations that guard
// the ledger-arithmetic gap this revision exists for. Windows must
// march forward without overlap so the retention map reads as one
// continuous night; ASCII-only output keeps UTF-8 bytes equal to
// character count so the 280-byte gate can never surprise us; and a
// ledger summary keeps the arithmetic auditable in one line.

function parseWindow(window: string): [number, number] {
  const [start, end] = window.split("-").map(Number);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
    throw new Error(`bad ledger window ${window}`);
  }
  return [start, end];
}

function assertWindowsMonotonic(): void {
  let previousEnd = 2; // hook lock owns 0-2s
  for (const entry of LEDGER) {
    const [start, end] = parseWindow(entry.window);
    if (start < previousEnd) {
      throw new Error(`ledger window ${entry.window} overlaps previous`);
    }
    previousEnd = end;
  }
  if (previousEnd > 21) {
    throw new Error("ledger runs into the 21-30 payoff window");
  }
}

function assertAsciiOnly(text: string): void {
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) > 127) {
      throw new Error(`non-ASCII character at index ${i}`);
    }
  }
}

function ledgerSummary(): string {
  const parts = LEDGER.map((e) => `${e.window}:${e.delta >= 0 ? "+" : ""}${e.delta}`);
  return `${parts.join(" ")} = +${ledgerSum(LEDGER)}`;
}

// Stage-2 revision (cure): the payoff window is part of the argument,
// not decoration. It must open only after the last ledger window has
// closed (the viewer finishes adding before the loop question lands),
// and the whole Short must fit the 30-second budget the hook promises.
// describeLedger() renders the same arithmetic as prose so a human
// editor can audit the celah without reading the formula string.

const PAYOFF_WINDOW: [number, number] = [21, 30];
const TOTAL_BUDGET_SECONDS = 30;

function assertPayoffWindow(): void {
  const [payoffStart, payoffEnd] = PAYOFF_WINDOW;
  const lastLedgerEnd = Math.max(...LEDGER.map((e) => parseWindow(e.window)[1]));
  if (payoffStart < lastLedgerEnd) {
    throw new Error(
      `payoff opens at ${payoffStart}s before ledger closes at ${lastLedgerEnd}s`,
    );
  }
  if (payoffEnd > TOTAL_BUDGET_SECONDS) {
    throw new Error(`payoff ends at ${payoffEnd}s, budget is ${TOTAL_BUDGET_SECONDS}s`);
  }
}

function describeLedger(): string {
  const beats = LEDGER.map(
    (e) => `${e.window}s ${e.action} ${formatDelta(e.delta)}${e.rehook ? " (rehook)" : ""}`,
  );
  return `ledger ${beats.join(", ")} closes at +${ledgerSum(LEDGER)} for the ${PAYOFF_WINDOW[0]}-${PAYOFF_WINDOW[1]}s payoff`;
}

function assertSegmentsPresent(text: string): void {
  const required = ["0-2s:", "CAP:", "21-30:", "Lock s7/font"];
  for (const marker of required) {
    if (!text.includes(marker)) {
      throw new Error(`formula missing segment marker ${marker}`);
    }
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  assertLedgerCloses();
  assertWindowsMonotonic();
  assertPayoffWindow();
  const formula = assembleFormula();
  assertFormulaFitsGate(formula);
  assertAsciiOnly(formula);
  assertSegmentsPresent(formula);
  // Design-time audit aids: ledgerSummary() = "+18 +22 +13 -6 = +47",
  // describeLedger() spells the same beats out for a human editor.
  void ledgerSummary();
  void describeLedger();
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, formula, { encoding: "utf8" });
  chmodSync(target, 0o644);
}

main();
