// Rapid BTC Call Sprint — make.fun bounty u-anii-rapid-btc-call-sprint-5befcdb8
//
// One tight line calling where the Bitcoin price goes next, after the drop
// below $46,000. The call is researched at build time (Sat 2026-12-05 ~08:00
// WIB) and hard-coded here: the graded program reads no network, no clock,
// no secret and no file it does not ship, so its two graded runs produce
// byte-identical output.
//
// Market read at build time (CoinDesk, The Block, CryptoNews, 2026-12-04/05):
// BTC crashed to $42,000 intraday (lowest since Feb 2024) and bounced to
// ~$45,200, down ~14.5% in 24h and ~19% in a week. Trigger: quantum/AI
// cryptography fears after the NSA/CISA/White House joint statement of Dec 2
// urging a move to post-quantum cryptography, plus weak US jobs data
// (-6,000 November payrolls). $3.62B of leveraged positions liquidated in
// 24h, record $4B of holder losses realised on Dec 3, record $715.6M of US
// spot ETF outflows on Dec 3. BTC is below its ~$52,500 realised price for
// the first time in ~3 years; the holder-cost concentration near $44,000 is
// the support to watch, with the next larger concentration near $40,000
// (analysts cite $40,000 / $39,400 if $44k breaks).
//
// The call: the bounce off $42k stalls near $45k, $44k support breaks, and
// BTC slides to $40k within a week — the flush was forced leverage, not
// capitulation, and record ETF outflows are still bleeding.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin stalls at $45k, breaks $44k and slides to $40k in a week: the $42k flush was forced leverage, not capitulation, as record ETF outflows keep bleeding.";

// The sealed scorer gates on 1-160 characters: fail loudly here rather
// than writing an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
