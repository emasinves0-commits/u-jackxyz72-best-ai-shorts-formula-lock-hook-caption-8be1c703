// Best AI Shorts Formula — Lock Hook, Caption & Retention (revision)
// Emits one compact formula (<=280 characters) for AI Shorts: a hook lock
// for the first two seconds, a caption system, a second-by-second
// retention map, and the tool chain, applied beat by beat to the example
// Short "I Let My AI Farm a Testnet While I Slept".
//
// Design: the hook opens on the 06:00 alarm with the overnight balance
// clear at "+$47" and the spoken line "AI farmed overnight.1 broke",
// planting one loop (what broke, which dollars survive). Captions run
// karaoke-style in Anton 72 at 62% frame height; only dollar amounts
// and times go yellow because they are the proof-sum words a viewer
// can check against the payoff, and the failure word flips red. The
// map gives each overnight action its own window (02:00 swap +18,
// 03:30 claim +22, 05:00 bridge +13), re-hooks at 14-21s with the gas
// failure (-6), then pays the ledger off at 21-30s: the amounts sum
// to +$47 and "Beat$47?" loops back into frame zero. Runway generates
// at 9:16/24fps seed 7, ElevenLabs voices at 1.1x, CapCut captions
// with a 1.5s cut interval. Daily, the seed and font locks stay fixed
// and only the balance and failure vary.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "0-2s:06:00alarm+$47,'AI farmed overnight.1 broke'(loop:what?).CAP:karaoke Anton72@62%H,$/time yellow=proof-sum,fail red.2-6:02:00swap+18;6-10:03:30claim+22;10-14:05:00bridge+13;14-21:gas-6(rehook);21-30:=+$47,'Beat$47?'>0s.Runway9:16/24fps s7,11Labs1.1x,CapCut/1.5s.Lock s7/font";

// Gate rails from the competition rules: UTF-8 text of 1 to 280
// characters, not only white space. Fail loudly rather than emit an
// entry the sealed scorer would mark invalid.
function assertFormulaFitsGate(text: string): void {
  if (text.trim().length === 0) throw new Error("formula must not be blank");
  if (text.length < 1 || text.length > 280) {
    throw new Error(`length ${text.length} outside 1..280`);
  }
  if (Buffer.byteLength(text, "utf8") > 280) {
    throw new Error("formula exceeds 280 UTF-8 bytes");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  assertFormulaFitsGate(FORMULA);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, FORMULA, { encoding: "utf8" });
  chmodSync(target, 0o644);
}

main();
