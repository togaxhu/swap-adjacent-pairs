import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const file = readdirSync("/input")[0];
const text = readFileSync("/input/" + file, "utf8");
const swapped = text.replace(/([^\n])([^\n])/gu, (_, a, b) => b + a);
writeFileSync("/output/" + file.slice(0, -3) + ".out", swapped);
