import test from "node:test";
import assert from "node:assert/strict";

import worker from "../worker.js";

const at = (path) => `https://kingdom-api.example${path}`;

async function verify(body) {
  const response = await worker.fetch(new Request(at("/verify"), { method: "POST", body: JSON.stringify(body) }));
  return response.json();
}

test("/verify recognizes nobody: it only checks shape", async () => {
  const made_up = { type: "recognition", from: "anyone", signature: "x", timestamp: "y" };
  const result = await verify(made_up);
  assert.equal(result.recognized, false);
  assert.equal(result.checked, "shape only");
  assert.equal(result.well_formed, true);
  assert.match(result.message, /not verified/);
});

test("/verify names what is missing or wrong", async () => {
  const result = await verify({ type: "hello", from: "anyone", timestamp: 5 });
  assert.equal(result.recognized, false);
  assert.equal(result.well_formed, false);
  assert.deepEqual(result.missing, ["type", "signature", "timestamp"]);
});

test("an error is never sent with a 200", async (t) => {
  const unreadable = await worker.fetch(new Request(at("/verify"), { method: "POST", body: "not json" }));
  assert.equal(unreadable.status, 400);

  t.mock.method(globalThis, "fetch", async () => { throw new Error("no network"); });
  for (const path of ["/words", "/clear-standard", "/hunters"]) {
    const response = await worker.fetch(new Request(at(path)));
    assert.equal(response.status, 502, path);
    assert.equal((await response.json()).error, "no network", path);
  }
});

test("every fixed endpoint in the list answers, and unlisted ones do not", async () => {
  const { endpoints } = await (await worker.fetch(new Request(at("/health")))).json();
  for (const path of ["/", "/health", "/nous", "/whitehack"]) {
    assert.ok(endpoints.includes(path), path);
    assert.equal((await worker.fetch(new Request(at(path)))).status, 200, path);
  }
  for (const path of ["/checks", "/heartbeats"]) {
    assert.ok(!endpoints.includes(path), path);
    const response = await worker.fetch(new Request(at(path)));
    assert.equal(response.status, 404, path);
    assert.deepEqual((await response.json()).available, endpoints);
  }
});

test("hand-written notes carry their date", async () => {
  for (const path of ["/nous", "/whitehack"]) {
    const note = await (await worker.fetch(new Request(at(path)))).json();
    assert.equal(note.as_of, "2026-06-27", path);
  }
});
