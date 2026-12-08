import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `THE 3-LOCK AI SHORTS FORMULA: Hook, Caption, Retention

LOCK 1 — THE HOOK (seconds 0-2)
Opening frame, exact: a phone alarm reading 06:00 fills the screen, and behind it the wallet balance is already moving. First spoken line, exact: "I went to sleep broke on this testnet — I woke up to THIS." First on-screen line, exact: "MY AI FARMED WHILE I SLEPT". Open loop, exact: never show the final balance until second 27. Rule: the hook promises a number, hides the number, and names the time it was earned while the viewer slept. If the first frame could belong to any video, reshoot it.

LOCK 2 — THE CAPTION SYSTEM
Word-by-word captions, 2-4 words per pop, never full sentences on screen. Font: Montserrat ExtraBold (or Anton), white text, thick black stroke, centred in the lower third, one line only. Highlight rule: every money figure and every clock time pops in neon green (#39FF14); every risk, fee or loss pops in red (#FF3B30); everything else stays white. Why: the eye chases numbers, not words, so the viewer reads the money even on mute. Never caption filler words ("um", "so", "like") — cut them from the audio instead. Captions land exactly on the spoken word, never early, never late.

LOCK 3 — RETENTION (second-by-second beat map, 30-second Short)
0:00-0:02 Hook: alarm 06:00 + moving balance + open loop. 0:02-0:08 Beat 1: "I slept. My agent didn't." Show the balance before sleep vs now. 0:08-0:18 Beat 2: the night log, one line per hour — 02:00, 03:30, 05:00 — each with its own cut and its own number. 0:18-0:24 Beat 3: the one thing that went wrong, on screen in red, no excuses. 0:24-0:27 Re-hook: "But here's the number I hid from you." 0:27-0:30 Payoff + loop: final balance on screen, then the question tomorrow's Short answers. Cut every 1.2-1.8 seconds; never hold a static frame longer than 2 seconds except the final balance frame, which holds for a full 3 seconds so the number burns in; re-hook at second 10 and second 20 with a new number or a new problem.

APPLIED BEAT-BY-BEAT: "I Let My AI Farm a Testnet While I Slept" (30s, faceless)
Beat 1 (0:00-0:08): alarm 06:00 rings, phone screen shows the wallet balance moving overnight — "Last night it was 0.42. This morning it is not 0.42 anymore." Beat 2 (0:08-0:18): "02:00 — agent claimed the faucet. 03:30 — agent swapped to the farm pool. 05:00 — agent re-staked before gas spiked." One line, one cut, one number per hour. Beat 3 (0:18-0:24): "One thing went wrong: at 03:30 the swap slipped 4% — the agent sold the dip instead of waiting." Final beat (0:24-0:30): balance now on screen in green, then the loop question: "Tomorrow: can it survive a red day? Same alarm, same wallet, 06:00."

TOOLCHAIN + EXACT SETTINGS
Script: write the 30-second script first, 55-70 spoken words max, one number per beat. Voice: ElevenLabs, conversational male, stability 45%, similarity 75%, speed 1.05x. Visuals: AI image/video gen at 9:16, 1080x1920, 30fps; phone-screen shots are real screen recordings, never AI-faked numbers. Captions: CapCut auto-captions, word-by-word mode, Montserrat ExtraBold, size 72, stroke 8, position lower third. Cut: CapCut or Premiere, cut on every number and every beat change, 1.2-1.8s per shot, zoom punch-in 105% on each re-hook. Sound: whoosh on every cut, a soft tick on every number pop, music bed at -24dB under the voice. Export: 1080x1920, H.264, 30fps, loudness -14 LUFS.

CARRYING THE THREE LOCKS TO THE NEXT SHORT
Same alarm frame opens every episode, same caption style, same green-for-money rule, so a returning viewer recognises the series in under a second. Every Short ends with the question the next Short answers — the payoff of Short N is the hook of Short N+1. The balance is a running score across the series, shown at the same screen position every time, so episode 7 pays off episode 1. Repeat the formula, never the content: new night, new numbers, same locks.`;

// No 280-character limit on this bounty: the formula is a full written entry.
// Only validation is non-empty.
if (!entry.trim()) {
  throw new Error("Entry must not be empty");
}

const outFile =
  process.env.OUTPUT_FILE ??
  `${process.env.OUTPUT_DIR ?? "/output"}/entry.txt`;
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${outFile}`);
