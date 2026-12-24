import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse: string =
  "Sorry I'm late — my cat hijacked my laptop for standup, so I let her present.";
const outputPath: string = "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${excuse}\n`, "utf8");
