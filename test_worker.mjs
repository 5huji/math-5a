import assert from "node:assert/strict";
import worker from "./worker.js";

const store = new Map();
const env = {
  HOMEWORK_KV: {
    async get(key, opts) {
      const v = store.get(key);
      if (v === undefined) return null;
      return opts?.type === "json" ? JSON.parse(v) : v;
    },
    async put(key, val) {
      store.set(key, String(val));
    },
  },
  ASSETS: {
    async fetch(req) {
      return new Response(`ASSET:${new URL(req.url).pathname}`, { status: 200 });
    },
  },
};

// 1. /api/health
const h = await (await worker.fetch(new Request("https://math.caerihupeng2026.bond/api/health"), env)).json();
assert.equal(h.ok, true);
assert.equal(h.app, "math-5a");
assert.equal(h.hasKv, true);

// 2. /api/state POST & GET
const sample = { updatedAt: 12345, stars: 8, wrongBook: [{ id: "w1" }] };
const postRes = await (
  await worker.fetch(
    new Request("https://math.caerihupeng2026.bond/api/state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state: sample }),
    }),
    env
  )
).json();
assert.equal(postRes.ok, true);

const getRes = await (await worker.fetch(new Request("https://math.caerihupeng2026.bond/api/state"), env)).json();
assert.deepEqual(getRes.state, sample);

// 3. static fallback
const assetText = await (await worker.fetch(new Request("https://math.caerihupeng2026.bond/index.html"), env)).text();
assert.equal(assetText, "ASSET:/index.html");

console.log("math-5a Worker 全部自测通过！");
