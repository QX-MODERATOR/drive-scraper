import { rm } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const targets = [
  "node_modules",
  "frontend/node_modules",
  "backend/node_modules",
  "frontend/dist",
  "backend/dist",
  "coverage",
];

await Promise.all(
  targets.map((target) =>
    rm(join(root, target), { recursive: true, force: true })
  )
);

console.log("Cleaned generated files.");
