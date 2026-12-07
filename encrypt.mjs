#!/usr/bin/env node
/* =========================================================================
   encrypt.mjs — تشفير ملفات الدروس قبل النشر
   -------------------------------------------------------------------------
   كل حزمة دروس (lessons-*.js) بتتحوّل لملف مشفّر enc-<name>.bin
   ومفتاحها (iv) بيتسجل في content.json. الباسورد مش بيتخزن في الريبو أبدًا.

   الاستخدام (من جذر الريبو):
     DASH_PASS_FILE=/path/to/pass.txt node encrypt.mjs lessons-eng.js
     DASH_PASS_FILE=/path/to/pass.txt node encrypt.mjs lessons-*.js
     DASH_PASS_FILE=/path/to/pass.txt node encrypt.mjs --verify

   الخيارات:
     --key-file PATH   ملف فيه الباسورد في سطر واحد (أو استخدم DASH_PASS_FILE)
     --pass-stdin      اقرأ الباسورد من stdin
     --verify          فك تشفير كل الملفات في content.json وقارنها بالأصل
     --new-salt        اعمل salt جديد (لما الباسورد يتغير) — كل الملفات لازم تتشفّر من جديد
   ========================================================================= */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash, webcrypto as crypto } from "node:crypto";

const MANIFEST = "content.json";
const ITER = 300000;                 /* PBKDF2-SHA256 */
const KDF_HASH = "SHA-256";
const PREFIX = "enc-";
const SUFFIX = ".bin";

const argv = process.argv.slice(2);
const files = [];
let verify = false, newSalt = false, passStdin = false, keyFile = process.env.DASH_PASS_FILE || null;

for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "--verify") verify = true;
  else if (a === "--new-salt") newSalt = true;
  else if (a === "--pass-stdin") passStdin = true;
  else if (a === "--key-file") keyFile = argv[++i];
  else if (a === "-h" || a === "--help") { console.log(readFileSync(new URL(import.meta.url)).toString().split("*/")[0]); process.exit(0); }
  else files.push(a);
}

function die(msg) { console.error("خطأ: " + msg); process.exit(1); }

/* ---------- الباسورد ---------- */
let pass = "";
if (passStdin) {
  pass = readFileSync(0, "utf8").split("\n")[0];
} else if (keyFile) {
  if (!existsSync(keyFile)) die("مفيش ملف باسورد في " + keyFile);
  pass = readFileSync(keyFile, "utf8").split("\n")[0];
} else {
  die("محتاج الباسورد: DASH_PASS_FILE=/path/pass.txt أو --key-file PATH");
}
pass = pass.replace(/\r/g, "").trim();
if (!pass) die("الباسورد فاضي");

/* ---------- المانيفست ---------- */
const b64 = (u8) => Buffer.from(u8).toString("base64");
const unb64 = (s) => new Uint8Array(Buffer.from(s, "base64"));
const enc = (s) => new TextEncoder().encode(s);

let m;
if (existsSync(MANIFEST)) {
  m = JSON.parse(readFileSync(MANIFEST, "utf8"));
} else {
  m = { v: 1, kdf: { name: "PBKDF2", hash: KDF_HASH, iter: ITER, salt: b64(crypto.getRandomValues(new Uint8Array(16))) }, cipher: { name: "AES-GCM", len: 256 }, files: [] };
}
if (newSalt) {
  m.kdf.salt = b64(crypto.getRandomValues(new Uint8Array(16)));
  m.kdf.iter = ITER;
  m.files = [];
  console.log("• salt جديد — كل الحزم لازم تتشفّر من الأول");
}

/* ---------- المفتاح ---------- */
const baseKey = await crypto.subtle.importKey("raw", enc(pass), { name: "PBKDF2" }, false, ["deriveKey"]);
const key = await crypto.subtle.deriveKey(
  { name: "PBKDF2", salt: unb64(m.kdf.salt), iterations: m.kdf.iter, hash: m.kdf.hash },
  baseKey, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]
);

const sha8 = (u8) => createHash("sha256").update(u8).digest("hex").slice(0, 8);

async function encryptOne(file) {
  if (!existsSync(file)) die("مفيش ملف اسمه " + file);
  const name = file.split("/").pop();
  const plain = readFileSync(file);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt(
    { name: "AES-GCM", iv, additionalData: enc(name) }, key, plain
  ));
  const bin = PREFIX + name.replace(/\.js$/, "") + SUFFIX;
  writeFileSync(bin, ct);
  const entry = { name, bin, iv: b64(iv), v: sha8(ct), plain: plain.length, enc: ct.length };
  const idx = m.files.findIndex((f) => f.name === name);
  if (idx >= 0) m.files[idx] = entry; else m.files.push(entry);
  console.log(`✓ ${name.padEnd(20)} → ${bin.padEnd(26)} ${plain.length} → ${ct.length} بايت`);
  return entry;
}

async function verifyAll() {
  let bad = 0;
  for (const e of m.files) {
    if (!existsSync(e.bin)) { console.log(`✗ ${e.bin} مش موجود`); bad++; continue; }
    const ct = readFileSync(e.bin);
    let pt;
    try {
      pt = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(e.iv), additionalData: enc(e.name) }, key, ct));
    } catch { console.log(`✗ ${e.bin} — فك التشفير فشل (الباسورد غلط؟)`); bad++; continue; }
    if (existsSync(e.name)) {
      const orig = readFileSync(e.name);
      const same = orig.length === pt.length && Buffer.compare(orig, Buffer.from(pt)) === 0;
      console.log(`${same ? "✓" : "✗"} ${e.bin} — ${same ? "مطابق للأصل" : "مختلف عن الأصل"} (${pt.length} بايت)`);
      if (!same) bad++;
    } else {
      console.log(`✓ ${e.bin} — اتفك (${pt.length} بايت، الأصل مش موجود للمقارنة)`);
    }
  }
  if (bad) die(`${bad} مشكلة`);
  console.log("التحقق خلص: كل الملفات اتفكت صح");
}

if (verify) {
  await verifyAll();
} else {
  if (!files.length) die("قولي أنهي ملفات تتشفّر، مثال: node encrypt.mjs lessons-eng.js");
  for (const f of files) await encryptOne(f);
  /* ترتيب التحميل: lessons-data الأول وبعده الباقي */
  const order = ["lessons-data.js", "lessons-econ.js", "lessons-math.js", "lessons-social.js", "lessons-eng.js", "lessons-ar.js", "lessons-rel.js", "lessons-g3.js"];
  m.files.sort((a, b) => {
    const ia = order.indexOf(a.name), ib = order.indexOf(b.name);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  m.built = new Date().toISOString().slice(0, 16);
  m.ver = String(Date.now());
  writeFileSync(MANIFEST, JSON.stringify(m, null, 2) + "\n");
  console.log(`✓ ${MANIFEST} اتحدّث (${m.files.length} حزمة، salt ${m.kdf.salt.slice(0, 6)}…, ${m.kdf.iter} دورة)`);
  const total = m.files.reduce((s, f) => s + f.enc, 0);
  console.log(`  الحجم الكلي المشفّر: ${(total / 1024).toFixed(0)} كيلوبايت`);
}
