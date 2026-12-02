import fs from "fs";
import path from "path";

const folders = {
  square: "public/Gaming SQ",
  portrait: "public/Gaming Portrait",
  landscape: "public/Gaming Landscape",
};

function codePoints(s) {
  return [...s].map((c) => c + ":" + c.codePointAt(0).toString(16)).join(" ");
}

const gamesSrc = fs.readFileSync("src/data/games.ts", "utf8");
const squareMatches = [...gamesSrc.matchAll(/"square": "([^"]+)"/g)].map((m) => m[1]);

let missing = 0;
let checked = 0;
for (const rel of squareMatches.slice(0, 80)) {
  if (!rel.startsWith("/Gaming")) continue;
  const filePath = path.join("public", ...rel.slice(1).split("/"));
  checked++;
  if (!fs.existsSync(filePath)) {
    missing++;
    const base = path.basename(rel);
    const dir = path.dirname(filePath);
    const close = fs.readdirSync(dir).filter((f) =>
      f.toLowerCase().includes(base.slice(0, 8).toLowerCase())
    );
    console.log("MISSING", rel);
    console.log("  looking for codes:", codePoints(base.slice(0, 40)));
    if (close[0]) console.log("  disk file:", close[0], codePoints(close[0].slice(0, 40)));
  }
}
console.log({ checked, missing });

// Featured adventure names
const featured = [
  "Goldie & Bear - Fairy Tale Forest Adventures",
  "Kung Fu Panda - Paw'Some Panda",
  "Kung Fu Panda - Paw'Some Panda",
];
for (const name of [
  "Goldie & Bear - Fairy Tale Forest Adventures.jpg",
  "Kung Fu Panda - Paw'Some Panda.jpg",
  "Henry Danger - Who's Your Enemy.jpg",
  "Henry Danger - Who\u2019s Your Enemy.jpg",
]) {
  const p = path.join("public/Gaming SQ", name);
  console.log(fs.existsSync(p), JSON.stringify(name));
}
const files = fs.readdirSync("public/Gaming SQ").filter((f) => /Goldie|Paw|Who.s Your/.test(f));
for (const f of files) console.log("disk", JSON.stringify(f), codePoints(f.replace(/.*Who/, "Who").slice(0, 15)));
