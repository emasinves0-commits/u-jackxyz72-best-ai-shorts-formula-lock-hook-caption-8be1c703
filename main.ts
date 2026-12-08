// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Emits one compact formula (<=280 characters) for AI Shorts: a hook lock
// for the first two seconds, a caption system, a second-by-second
// retention map, and the tool chain, applied beat by beat to the example
// Short "I Let My AI Farm a Testnet While I Slept".
//
// Design: the hook opens on the 06:00 alarm with the overnight balance
// blurred to "+$41" and the spoken line "AI farmed,I slept", planting a
// two-part loop (how much, what broke). Captions run karaoke-style in
// Anton 64 low on frame; numbers and verbs go yellow because they are
// the proof words eyes trust, and the failure beat flips red. The map
// spends 2-20s on the agent's three overnight actions (02:00 swap,
// 03:30 claim, 05:00 bridge), re-hooks at 20-26s with "then it broke",
// then pays the loop off at 26-30s by unblurring the balance and asking
// "beat $41 tmrw?", which loops back into frame zero. Veo 3.1 Lite
// generates, ElevenLabs Janu voices, CapCut captions, and every cut
// lands on a word boundary. Daily, the same three locks stay fixed and
// only the balance and the failure swap.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "0-2s alarm6:00 blur+$41; 'AI farmed,I slept'; loop:$?/broke. karaoke Anton64 low; yellow=nums+verbs(proof),red=fail. 2-20:02:00swap 03:30claim 05:00bridge,20-26'then it broke',26-30 unblur'beat $41 tmrw?'>0s. Veo3.1Lite,ElevenLabs Janu,CapCut,cut@word. Daily same locks,swap$/fail";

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
