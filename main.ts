// Snooze Button Roast — one line roasting the snooze button.
// make.fun entry for
// u-carbon-forge-snooze-button-roast-14cbafc6.
// Writes the roast, one line, to /output/entry.txt.
//
// The roast is funny because the snooze button is both the
// enabler and the accuser: it grants five more minutes nine
// times in a row, then acts innocent when its owner is late.
// The button loves you the way a bad friend does — it helps
// you fail, warmly.

import * as fs from "node:fs";

const roast =
  "The snooze button is the only button that loves me. It gives me five more minutes, nine times in a row, then blames me for being late like it wasn't there.";

const LIMIT = 200;

function validateRoast(text: string): void {
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(`roast must be 1-${LIMIT} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("roast must be a single non-blank line");
  }
}

validateRoast(roast);
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", roast, "utf8");
console.log(`wrote /output/entry.txt (${roast.length} characters)`);
console.log(roast);
