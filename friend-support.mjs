import http from "http";
import { readFile } from "fs/promises";
import { join } from "path";

const port = 5000;

const send = (res, code, body) => {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
};

const server = http.createServer(async (req, res) => {
  try {
    if (req.method !== "GET") {
      return send(res, 404, { error: "guest not found" });
    }

    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    let name = decodeURIComponent(url.pathname).replace(/^\/+|\/+$/g, "");
    if (!name) return send(res, 404, { error: "guest not found" });

    if (name.endsWith(".json")) name = name.slice(0, -5);
    if (name.includes("..") || name.includes("/") || name.includes("\\")) {
      return send(res, 404, { error: "guest not found" });
    }

    const filePath = join(process.cwd(), "guests", `${name}.json`);
    const data = await readFile(filePath, "utf-8");

    try {
      const json = JSON.parse(data);
      return send(res, 200, json);
    } catch {
      return send(res, 500, { error: "server failed" });
    }
  } catch (err) {
    if (err && err.code === "ENOENT") {
      return send(res, 404, { error: "guest not found" });
    }
    return send(res, 500, { error: "server failed" });
  }
});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
