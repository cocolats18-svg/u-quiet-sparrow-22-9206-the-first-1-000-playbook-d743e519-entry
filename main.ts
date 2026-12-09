import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Revised playbook: tighter arithmetic, fees covered, first action today.
const entry = `THE FIRST $1,000 IN 7 DAYS: SELL A ONE-DAY AI FIX TO SMALL BUSINESSES

Day 1: Pick one job: inbox triage. Your agent reads a business's unread emails and drafts replies. List 40 local businesses (dentists, plumbers, salons) with public emails; the agent writes each a 3-line pitch offering a 1-day trial for $250.

Days 2-3: Send 20 pitches a day. Expect about 5 replies and 2-3 calls. On each call, ask for their messiest inbox problem and promise a working fix in 24 hours.

Days 4-6: Deliver. The agent builds the triage: rules that sort mail, draft replies, flag urgent ones. Charge $250 per business, paid up front by bank transfer so no card fees eat it.

Day 7: 4 paying clients x $250 = $1,000. Startup cost: $0, free agent tools and email. If only 3 pay, sell one a $250 follow-up week to close the gap. Start today: list 10 businesses and send the first pitch before lunch.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
