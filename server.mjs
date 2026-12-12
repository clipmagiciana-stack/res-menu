import http from "node:http";
import fs from "node:fs";
import { randomUUID, createHash } from "node:crypto";
import { extname } from "node:path";
const file = "public/menu.json",
  read = () => fs.readFileSync(file),
  rev = () => createHash("sha256").update(read()).digest("hex");
const types = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".json": "application/json",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".glb": "model/gltf-binary",
  ".svg": "image/svg+xml",
};
for (const port of [8080]) {
  const owner = port === 8081;
  http
    .createServer(async (req, res) => {
      const fail = (n) => {
        res.writeHead(n);
        res.end();
      };
      try {
        if (req.headers.host !== "127.0.0.1:" + port) return fail(403);
        res.setHeader("Cache-Control", "no-store");
        let p = decodeURIComponent(req.url.split("?")[0].slice(1));
        if (!/^(assets\/)?[^/\\]*$/.test(p) || p.includes(".."))
          return fail(404);
        if (req.method !== "GET") return fail(405);
        if (p === "menu.json") {
          res.setHeader("Content-Type", "application/json");
          if (owner) res.setHeader("ETag", rev());
          return res.end(
            owner
              ? read()
              : JSON.stringify(JSON.parse(read()).filter((d) => !d.hidden)),
          );
        }
        const path = !p
          ? owner
            ? "admin.html"
            : "site/index.html"
          : owner && p === "labels.json"
            ? p
            : p.startsWith("assets/")
              ? "site/" + p
              : "public/" + p;
        if (!types[extname(path)] || !fs.existsSync(path)) return fail(404);
        res.setHeader("Content-Type", types[extname(path)]);
        fs.createReadStream(path).pipe(res);
      } catch {
        fail(400);
      }
    })
    .listen(port, "127.0.0.1", () =>
      console.log(owner ? "Studio" : "Menu", "http://127.0.0.1:" + port),
    );
}
