import { readFile, writeFile } from "fs/promises";

const input = process.argv[2];
const mode = (process.argv[3] || "").toLowerCase();
const out = process.argv[4];

(async () => {
  if (!input || !mode) return;
  if (mode === "encode") {
    const buf = await readFile(input);
    const base64 = buf.toString("base64");
    await writeFile(out || "cypher.txt", base64, "utf-8");
  } else if (mode === "decode") {
    const b64 = await readFile(input, "utf-8");
    const clear = Buffer.from(b64, "base64");
    await writeFile(out || "clear.txt", clear);
  }
})();
