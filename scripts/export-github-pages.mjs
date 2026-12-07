import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const clientDirectory = join(root, "dist", "client");
const staticDirectory = join(root, "dist", "static");

const basePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

const { default: worker } = await import(join(root, "dist", "server", "index.js"));
const response = await worker.fetch(
  new Request("http://localhost/"),
  {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
  },
  {
    waitUntil() {},
    passThroughOnException() {},
  },
);

if (!response.ok) {
  throw new Error(`Could not render homepage: ${response.status}`);
}

let html = await response.text();
html = html.replace(/(\b(?:src|href)=["'])\/(?!\/)/g, `$1${basePath}/`);
html = html.replace(
  /(["'(])\/(assets\/|optimized\/|projects\/|contact\/|(?:favicon|file|globe|window)\.svg)/g,
  `$1${basePath}/$2`,
);

await rm(staticDirectory, { recursive: true, force: true });
await mkdir(staticDirectory, { recursive: true });
await cp(clientDirectory, staticDirectory, { recursive: true });
await writeFile(join(staticDirectory, "index.html"), html, "utf8");
await writeFile(join(staticDirectory, ".nojekyll"), "", "utf8");

console.log(`Exported GitHub Pages site to ${staticDirectory}`);

