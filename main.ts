// The Cold-Email Subject Line Formula — entry program.
// Writes the formula and example to /output/entry.txt and prints them.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Formula: [Name], [their trigger] + [specific outcome] in [timeframe]?
Example: "Priya, hiring 3 reps — pipeline reviews in half the time?"`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
