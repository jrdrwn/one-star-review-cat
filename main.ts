// one-star-review-cat — make.fun entry
// Writes a one-star review, in a house cat's voice, of its owner's
// work-from-home setup to /output/entry.txt. Fully deterministic:
// the same review bytes on every run, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "One star. He moved me off the warm keyboard mid-call so his boss could see his face. The cardboard box is now my lawyer.";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function gateHolds(text: string): boolean {
  const chars = [...text].length;
  const words = wordCount(text);
  return (
    chars >= 1 &&
    chars <= 130 &&
    text.trim().length > 0 &&
    text === text.trim() && // no leading/trailing whitespace
    !text.includes("\n") &&
    words >= 15 &&
    words <= 30
  );
}

function main(): void {
  const outPath = "/output/entry.txt";
  if (process.argv.includes("--verify")) {
    const chars = [...REVIEW].length;
    const words = wordCount(REVIEW);
    const bytes = Buffer.byteLength(REVIEW, "utf8");
    console.log(`review: ${REVIEW}`);
    console.log(`chars: ${chars}`);
    console.log(`bytes: ${bytes}`);
    console.log(`words: ${words}`);
    console.log(`single line: ${!REVIEW.includes("\n")}`);
    console.log(`gate: ${gateHolds(REVIEW) ? "PASS" : "FAIL"}`);
    process.exit(gateHolds(REVIEW) ? 0 : 1);
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, REVIEW, "utf8");
  console.log(`wrote ${outPath} (${[...REVIEW].length} chars)`);
}

main();
