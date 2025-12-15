import http from "http";
import { mkdir, writeFile } from "fs/promises";
import { join } from "path";

const port = 5000;

const send = (res, code, body) => {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
};

const server = http.createServer((req, res) => {
  if (req.method !== "POST") return send(res, 500, { error: "server failed" });

  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    let name = decodeURIComponent(url.pathname).replace(/^\/+|\/+$/g, "");
    if (!name) return send(res, 500, { error: "server failed" });
    if (name.endsWith(".json")) name = name.slice(0, -5);
    if (name.includes("..") || name.includes("/") || name.includes("\\")) {
      return send(res, 500, { error: "server failed" });
    }

    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", async () => {
      try {
        const dir = join(process.cwd(), "guests");
        await mkdir(dir, { recursive: true });
        await writeFile(join(dir, `${name}.json`), raw);
        let out;
        try {
          out = JSON.parse(raw);
        } catch {
          out = raw;
        }
        send(res, 201, out);
      } catch {
        send(res, 500, { error: "server failed" });
      }
    });
    req.on("error", () => send(res, 500, { error: "server failed" }));
  } catch {
    send(res, 500, { error: "server failed" });
  }
});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
