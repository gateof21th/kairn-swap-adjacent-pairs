import { readdirSync, readFileSync, writeFileSync } from "fs";
let name = readdirSync("/input")[0];
let text = readFileSync("/input/" + name, "utf8");
writeFileSync("/output/" + name.replace(".in", ".out"), text.replace(/([^\n])([^\n])/gu, "$2$1"));
