import { readdir, readFile, writeFile } from "fs/promises";
import { join } from "path";

const dirPath = process.argv[2] ?? ".";

(async () => {
  let files = [];
  try {
    files = await readdir(dirPath);
  } catch {
    await writeFile("vip.txt", "");
    return;
  }

  const guests = (
    await Promise.all(
      files
        .filter(f => /\.json$/i.test(f))
        .map(async f => {
          try {
            const raw = await readFile(join(dirPath, f), "utf-8");
            const json = JSON.parse(raw);
            if (String(json.answer ?? "").trim().toLowerCase() !== "yes") return null;
            const base = f.replace(/\.json$/i, "");
            const [firstname, ...rest] = base.split("_");
            const lastname = rest.join("_");
            if (!firstname || !lastname) return null;
            return { firstname, lastname };
          } catch {
            return null;
          }
        })
    )
  ).filter(Boolean);

  guests.sort(
    (a, b) =>
      a.lastname.localeCompare(b.lastname) ||
      a.firstname.localeCompare(b.firstname)
  );

  const lines = guests.map((g, i) => `${i + 1}. ${g.lastname} ${g.firstname}`);
  await writeFile("vip.txt", lines.join("\n"));
})();
