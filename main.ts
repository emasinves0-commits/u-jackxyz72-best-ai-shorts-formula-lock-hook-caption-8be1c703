// Best AI Shorts Formula — Lock Hook, Caption & Retention (revision 2)
// Emits one compact formula (<=280 characters) for AI Shorts: a hook lock
// for the first two seconds, a caption system, a second-by-second
// retention map, and the tool chain, applied beat by beat to the example
// Short "I Let My AI Farm a Testnet While I Slept".
//
// Design: the hook opens on the 06:00 alarm with the wallet blurred, so
// the balance itself is the open loop ("bal?") alongside the spoken line
// "AI farmed.1 broke". Captions run karaoke-style in Anton 72 at 62%
// frame height; only dollar amounts and times go yellow because they are
// the proof a viewer can check against the payoff, and the failure word
// flips red. The map gives each overnight action its own window (02:00
// swap +18, 03:30 mint +22, 05:00 send +16), re-hooks at 12-20s with the
// gas failure (-9) executed as a freeze frame with a red flash, then
// pays both loops off at 20-30s: the wallet unblurs on the on-screen
// arithmetic 56-9=$47 and "Beat$47?" loops back into frame zero. Runway
// generates at 9:16 seed 7, ElevenLabs voices at 1.1x, CapCut captions
// with a 1.5s cut interval. Daily, the font and seed locks stay fixed
// and only the balance and failure vary.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "0-2:6:00alarm,wallet blur,'AI farmed.1 broke'loop:bal?karaoke Anton72@62%H,$/time yellow=proof,fail red.2-6:02:00swap+18;6-9:03:30mint+22;9-12:05:00send+16;12-20:gas-9,freeze+red(rehook);20-30:unblur56-9=$47,'Beat$47?'>0sRunway9:16 s7,11Labs1.1x,CapCut1.5s.Lock font,vary$/fail";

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
