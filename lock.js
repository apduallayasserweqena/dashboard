/* ===== lock.js — بوابة القفل + تحميل المحتوى المشفّر ===== */
/* يُحمَّل من <head> قبل أي محتوى. المحتوى نفسه مشفّر في enc-*.bin ولا يُفك إلا بالباسورد. */
(function () {
  "use strict";

  var MANIFEST = "content.json";
  var LS_KEY = "dash.lock.key.v1";      /* مفتاح الجهاز (المفتاح المشتق) */
  var APP_FILES = ["app-lessons.js", "games.js"];

  /* ---------- overlay ---------- */
  var CSS = ''
    + '#lockWrap{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;'
    + 'background:radial-gradient(120% 90% at 50% 0%,#14203a 0%,#0a0f1c 55%,#070b14 100%);color:#e7eefc;'
    + 'font-family:"Segoe UI","Noto Naskh Arabic","Noto Sans Arabic",Tahoma,Arial,system-ui,sans-serif}'
    + '#lockWrap .lw-card{width:100%;max-width:370px;background:#111a2b;border:1px solid #22304d;border-radius:20px;'
    + 'padding:22px 20px 18px;box-shadow:0 20px 60px rgba(0,0,0,.55)}'
    + '#lockWrap .lw-ic{width:52px;height:52px;border-radius:15px;display:flex;align-items:center;justify-content:center;'
    + 'font-size:25px;background:#16233a;border:1px solid #26364f;margin-bottom:14px}'
    + '#lockWrap h1{font-size:18px;font-weight:800;margin:0 0 6px;line-height:1.4}'
    + '#lockWrap p{font-size:13px;line-height:1.7;color:#94a2bb;margin:0 0 16px}'
    + '#lockWrap input[type=password]{width:100%;box-sizing:border-box;background:#0b1424;border:1px solid #26364f;'
    + 'border-radius:13px;color:#e7eefc;font-size:15px;padding:13px 14px;outline:none;direction:ltr;text-align:left;'
    + 'font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.3px}'
    + '#lockWrap input[type=password]:focus{border-color:#3b82f6;box-shadow:0 0 0 3px rgba(59,130,246,.18)}'
    + '#lockWrap .lw-rem{display:flex;align-items:center;gap:8px;margin:12px 2px 0;font-size:12.5px;color:#b9c6dd;cursor:pointer;user-select:none}'
    + '#lockWrap .lw-rem input{width:16px;height:16px;accent-color:#22c55e;margin:0}'
    + '#lockWrap button{width:100%;margin-top:14px;border:0;border-radius:13px;padding:13px;font-size:14.5px;font-weight:800;'
    + 'background:#22c55e;color:#04140a;cursor:pointer;font-family:inherit}'
    + '#lockWrap button:disabled{opacity:.6;cursor:default}'
    + '#lockWrap .lw-err{font-size:12.5px;line-height:1.6;color:#fca5a5;margin-top:10px;min-height:1px;display:none}'
    + '#lockWrap .lw-err.on{display:block}'
    + '#lockWrap .lw-note{font-size:11px;line-height:1.6;color:#63728d;margin-top:12px}'
    ;

  function injectCSS() {
    var s = document.createElement("style");
    s.id = "lockCss";
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function buildOverlay() {
    var w = document.createElement("div");
    w.id = "lockWrap";
    w.setAttribute("dir", "rtl");
    w.innerHTML = ''
      + '<form class="lw-card" id="lockForm" autocomplete="on">'
      + '  <div class="lw-ic">🔒</div>'
      + '  <h1>الداشبورد مقفول</h1>'
      + '  <p>المحتوى مشفّر. اكتب الباسورد عشان تفتح الدروس والألعاب.</p>'
      + '  <input type="password" id="lockPass" name="dash-pass" placeholder="الباسورد" autocomplete="current-password" spellcheck="false" autocapitalize="off" autocorrect="off">'
      + '  <label class="lw-rem"><input type="checkbox" id="lockRem" checked> افتح على الجهاز ده دايمًا</label>'
      + '  <button type="submit" id="lockGo">فتح</button>'
      + '  <div class="lw-err" id="lockErr"></div>'
      + '  <div class="lw-note">لو الباسورد ضاع، المحتوى مايتفتحش غير بباسورد جديد من صاحب الداشبورد.</div>'
      + '</form>';
    document.documentElement.appendChild(w);
    document.documentElement.style.overflow = "hidden";
    return w;
  }

  /* ---------- helpers ---------- */
  function b64ToBytes(b64) {
    var s = atob(b64), a = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
    return a;
  }
  function bytesToB64(u8) {
    var s = "", CH = 0x8000;
    for (var i = 0; i < u8.length; i += CH) s += String.fromCharCode.apply(null, u8.subarray(i, i + CH));
    return btoa(s);
  }
  function enc(str) { return new TextEncoder().encode(str); }
  function errText(e) { return (e && (e.message || e.name)) ? (e.message || e.name) : String(e); }

  function subtle() {
    var c = (typeof crypto !== "undefined" && (crypto.subtle || (crypto.webkitSubtle))) ? crypto : null;
    return c && c.subtle ? c.subtle : null;
  }

  function deriveKey(pass, saltB64, iter) {
    var st = subtle();
    return st.importKey("raw", enc(pass), { name: "PBKDF2" }, false, ["deriveKey", "deriveBits"])
      .then(function (base) {
        return st.deriveKey(
          { name: "PBKDF2", salt: b64ToBytes(saltB64), iterations: iter, hash: "SHA-256" },
          base, { name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]
        );
      });
  }
  function importRawKey(rawB64) {
    return subtle().importKey("raw", b64ToBytes(rawB64), { name: "AES-GCM" }, true, ["encrypt", "decrypt"]);
  }
  function exportRawKey(key) {
    return subtle().exportKey("raw", key).then(function (b) { return bytesToB64(new Uint8Array(b)); });
  }

  function getManifest() {
    return fetch(MANIFEST, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("content.json " + r.status);
      return r.json();
    });
  }

  function decryptFile(key, entry) {
    var url = entry.bin + "?v=" + encodeURIComponent(entry.v || "1");
    return fetch(url, { cache: "force-cache" }).then(function (r) {
      if (!r.ok) throw new Error(entry.bin + " " + r.status);
      return r.arrayBuffer();
    }).then(function (buf) {
      return subtle().decrypt(
        { name: "AES-GCM", iv: b64ToBytes(entry.iv), additionalData: enc(entry.name) },
        key, buf
      );
    }).then(function (pt) {
      return new TextDecoder("utf-8").decode(pt);
    });
  }

  function runSource(src, name) {
    /* المصدر نفسه بيتنفّذ في النطاق العام زي ما كان <script> بيعمل */
    (new Function(src + "\n//# sourceURL=" + name))();
  }

  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () { res(); };
      s.onerror = function () { rej(new Error("script " + src)); };
      (document.body || document.documentElement).appendChild(s);
    });
  }

  function storeKey(rawB64, m) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ k: rawB64, s: m.kdf.salt, i: m.kdf.iter, at: Date.now() }));
    } catch (e) { /* private mode */ }
  }
  function readStoredKey() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || !o.k) return null;
      return o;
    } catch (e) { return null; }
  }
  function clearStoredKey() { try { localStorage.removeItem(LS_KEY); } catch (e) {} }

  /* ---------- state ---------- */
  var overlay = null, manifest = null, booting = false, unlocked = false;

  function showErr(msg) {
    var el = document.getElementById("lockErr");
    if (!el) return;
    el.textContent = msg;
    el.className = "lw-err on";
  }
  function clearErr() {
    var el = document.getElementById("lockErr");
    if (el) { el.textContent = ""; el.className = "lw-err"; }
  }
  function setBusy(on) {
    var b = document.getElementById("lockGo"), p = document.getElementById("lockPass");
    if (b) { b.disabled = !!on; b.textContent = on ? "بفتح…" : "فتح"; }
    if (p) p.readOnly = !!on;
  }

  function finish() {
    unlocked = true;
    document.documentElement.style.overflow = "";
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null;
    if (!document.getElementById("lockBtn")) {
      var b = document.createElement("button");
      b.id = "lockBtn";
      b.type = "button";
      b.title = "اقفل الصفحة وانسَ الجهاز ده";
      b.setAttribute("aria-label", "اقفل الداشبورد على الجهاز ده");
      b.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/></svg>';
      b.onclick = function () {
        if (!confirm("تقفل الصفحة وتنسى الجهاز ده؟ هتحتاج تكتب الباسورد تاني.")) return;
        clearStoredKey();
        location.reload();
      };
      /* زر القفل جوه الهيدر جنب زرار الوضع الليلي، عشان مايتغطّاش على المحتوى */
      var host = document.querySelector(".hero-right");
      if (host) {
        b.className = "icon-btn";
        b.style.marginTop = "8px";
        host.appendChild(b);
      } else {
        b.className = "";
        b.style.cssText = "position:fixed;left:10px;bottom:80px;z-index:61;width:38px;height:38px;border-radius:12px;"
          + "border:1px solid rgba(148,163,184,.35);background:rgba(15,23,42,.88);color:#e7eefc;cursor:pointer;";
        (document.body || document.documentElement).appendChild(b);
      }
    }
  }

  function boot(key, remember) {
    if (booting) return Promise.resolve();
    booting = true;
    var chain = Promise.resolve();
    manifest.files.forEach(function (entry) {
      chain = chain.then(function () {
        return decryptFile(key, entry).then(function (src) { runSource(src, entry.name); });
      });
    });
    return chain.then(function () {
      window.__PACKS_PRELOADED__ = true;
      var q = Promise.resolve();
      var v = manifest.ver ? "?v=" + encodeURIComponent(manifest.ver) : "";
      APP_FILES.forEach(function (f) {
        q = q.then(function () { return loadScript(f + v); });
      });
      return q;
    }).then(function () {
      if (remember) {
        exportRawKey(key).then(function (raw) { storeKey(raw, manifest); }).catch(function () {});
      }
      booting = false;
      finish();
    }).catch(function (e) {
      booting = false;
      throw e;
    });
  }

  function unlockWithPass(pass, remember) {
    clearErr();
    setBusy(true);
    var p = getManifest().then(function (m) {
      manifest = m;
      return deriveKey(pass, m.kdf.salt, m.kdf.iter);
    });
    return p.then(function (key) { return boot(key, remember); })
      .then(function () { setBusy(false); })
      .catch(function (e) {
        setBusy(false);
        var msg = errText(e);
        if (/OperationError|DataError|decrypt/i.test(msg)) showErr("الباسورد غلط. جرب تاني.");
        else if (/fetch|Failed|NetworkError|content\.json|\.bin/i.test(msg)) showErr("مش قادر أحمّل المحتوى. اتأكد من النت وجرب تاني.");
        else showErr("حصلت مشكلة: " + msg);
        var inp = document.getElementById("lockPass");
        if (inp) { inp.value = ""; inp.focus(); }
      });
  }

  function tryRemembered() {
    var o = readStoredKey();
    if (!o) return Promise.resolve(false);
    return getManifest().then(function (m) {
      manifest = m;
      /* لو الباسورد اتغير (salt مختلف) المفتاح القديم مايفتحش */
      if (o.s && m.kdf.salt && o.s !== m.kdf.salt) { clearStoredKey(); return false; }
      return importRawKey(o.k).then(function (key) {
        return boot(key, false).then(function () { return true; });
      }).catch(function () { clearStoredKey(); return false; });
    }).catch(function () { return false; });
  }

  function wire() {
    var form = document.getElementById("lockForm");
    if (!form) return;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var inp = document.getElementById("lockPass");
      var rem = document.getElementById("lockRem");
      var pass = (inp && inp.value) ? inp.value : "";
      if (!pass) { showErr("اكتب الباسورد الأول."); return; }
      unlockWithPass(pass, !!(rem && rem.checked));
    });
    var inp = document.getElementById("lockPass");
    if (inp) setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60);
  }

  /* ---------- start ---------- */
  /* القفل بيظهر فورًا وقت تحليل الـ<head> — قبل ما أي حاجة من الصفحة تتشاف */
  injectCSS();
  overlay = buildOverlay();
  if (!subtle()) {
    showErr("المتصفح ده مش بيدعم فك التشفير. جرّب Chrome أو Safari حديث.");
    var f0 = document.getElementById("lockForm");
    if (f0) f0.addEventListener("submit", function (e) { e.preventDefault(); });
  } else {
    wire();
    /* بعد ما الصفحة تجهز: لو فيه مفتاح محفوظ للجهاز، افتح بيه على طول */
    var trySaved = function () {
      if (unlocked || booting) return;
      if (!readStoredKey()) return;
      tryRemembered().then(function (ok) {
        if (ok || unlocked) return;
        if (!overlay) { overlay = buildOverlay(); wire(); }
      });
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", trySaved);
    else setTimeout(trySaved, 0);
  }
})();
