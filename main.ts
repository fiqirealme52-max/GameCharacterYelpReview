// Dave here: nine skipped pleas for my family, four reloads, one hug — two stars.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review: string =
  "★★☆☆☆ He named me Dave, skipped all 9 cutscenes where I pleaded for my family's lives, then cried at the ending, reloaded it 4 times, and chose the hug every time.";

const outputDirectory: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${review}\n`, "utf8");
