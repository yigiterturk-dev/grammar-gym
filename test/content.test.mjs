// İçerik bütünlüğü testi — `node test/content.test.mjs`
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
globalThis.window = {};
(0, eval)(readFileSync(join(here, "..", "content.js"), "utf8"));
const G = globalThis.window.GRAMMAR;

const KINDS = new Set(["type", "choice", "build", "fix"]);
let bad = 0;
const fail = (...a) => { console.error("✗", ...a); bad++; };

if (!G || !Array.isArray(G.topics) || !G.topics.length) fail("GRAMMAR.topics yok");
const ids = new Set();
for (const t of G.topics || []) {
  if (!t.id || ids.has(t.id)) fail("konu id eksik/tekrar:", t.id);
  ids.add(t.id);
  if (!t.rule || !t.coach || !t.goal || !t.title) fail("konu meta eksik:", t.id);
  if (!Array.isArray(t.drills) || !t.drills.length) fail("konu drill yok:", t.id);
  (t.examples || []).forEach((e, i) => { if (!e.from || !e.to) fail("example eksik", t.id, i); });
  (t.drills || []).forEach((d, i) => {
    if (!KINDS.has(d.kind)) fail("kötü kind", t.id, i, d.kind);
    if (!d.q) fail("q yok", t.id, i);
    if (d.kind === "choice") {
      if (!Array.isArray(d.choices) || d.choices.length < 2) fail("choice seçenek az", t.id, i);
      if (!(Number.isInteger(d.correct) && d.correct >= 0 && d.correct < (d.choices || []).length)) fail("correct index", t.id, i, d.correct);
    } else {
      if (!d.a || !String(d.a).trim()) fail("cevap yok", t.id, i);
      if (d.kind === "build" && String(d.a).split(/\s+/).length < 2) fail("build tek kelime", t.id, i);
    }
  });
}
const drills = (G.topics || []).reduce((a, t) => a + t.drills.length, 0);
console.log(`konu: ${(G.topics || []).length} · drill: ${drills} · hata: ${bad}`);
process.exit(bad ? 1 : 0);
