/* The Key Beauty: cookie consent + consent-gated analytics.
   Nothing non-essential loads until the visitor says yes.
   ===== Settings: change these ===== */
const TKB_ANALYTICS_ID = ""; // Google Analytics 4 ID, e.g. "G-XXXXXXX". Leave empty = no analytics at all.
const TKB_CONSENT_VERSION = 1; // raise this when the cookie policy changes, to ask everyone again

(() => {
  const KEY = "tkb-consent";
  const TXT = {
    en: {
      region: "Cookie choices",
      text: "We use one essential item to remember your choice. With your permission we also use analytics cookies to see which pages are visited, so we can improve the site. No advertising cookies.",
      policy: "Cookie policy", accept: "Accept analytics", reject: "Essential only", settings: "Choose",
      dTitle: "Cookie settings", nec: "Essential", necText: "Remembers your cookie choice. Always on, because the site needs it.",
      ana: "Analytics", anaText: "Google Analytics counts visits and pages viewed. Your IP address is not stored.",
      anaOff: "Analytics is not set up on this site yet, so nothing is collected.",
      save: "Save choices", close: "Close"
    },
    ar: {
      region: "خيارات ملفات تعريف الارتباط",
      text: "نستخدم عنصراً أساسياً واحداً لتذكّر اختيارك. وبإذنك نستخدم ملفات تحليلية لمعرفة الصفحات التي تُزار حتى نحسّن الموقع. لا نستخدم ملفات إعلانية.",
      policy: "سياسة ملفات تعريف الارتباط", accept: "قبول التحليلات", reject: "الأساسية فقط", settings: "اختر",
      dTitle: "إعدادات ملفات تعريف الارتباط", nec: "أساسية", necText: "تتذكّر اختيارك. مفعّلة دائماً لأن الموقع يحتاجها.",
      ana: "تحليلات", anaText: "يحسب Google Analytics الزيارات والصفحات التي تمت مشاهدتها. لا يُخزَّن عنوان IP الخاص بك.",
      anaOff: "التحليلات غير مفعّلة على هذا الموقع بعد، لذلك لا يُجمع أي شيء.",
      save: "حفظ الاختيارات", close: "إغلاق"
    }
  };

  const read = () => { try { const c = JSON.parse(localStorage.getItem(KEY)); return c && c.v === TKB_CONSENT_VERSION ? c : null; } catch { return null; } };
  const write = analytics => { try { localStorage.setItem(KEY, JSON.stringify({ v: TKB_CONSENT_VERSION, analytics, date: new Date().toISOString() })); } catch {} };

  let loaded = false;
  function loadAnalytics() {
    if (loaded || !TKB_ANALYTICS_ID) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", TKB_ANALYTICS_ID, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(TKB_ANALYTICS_ID);
    document.head.appendChild(s);
  }
  function clearAnalyticsCookies() {
    document.cookie.split(";").map(c => c.split("=")[0].trim()).filter(n => /^_ga/.test(n)).forEach(n => {
      const host = location.hostname;
      [host, "." + host, "." + host.split(".").slice(-2).join(".")].forEach(d => { document.cookie = `${n}=; Max-Age=0; path=/; domain=${d}`; });
      document.cookie = `${n}=; Max-Age=0; path=/`;
    });
  }

  // Track an event only when analytics is allowed and loaded
  window.tkbTrack = (name, params) => { if (loaded && window.gtag) gtag("event", name, params || {}); };

  const css = `
.ck{position:fixed;inset-inline:16px;bottom:16px;z-index:60;max-width:560px;background:#262421;color:#f3eee6;padding:22px 22px 18px;box-shadow:0 18px 40px rgba(0,0,0,.25);font:300 15px/1.6 "Josefin Sans","Tajawal",system-ui,sans-serif}
.ck p{margin:0 0 14px;color:#f3eee6}.ck a{color:#f3eee6}
.ck .row{display:flex;flex-wrap:wrap;gap:10px}
.ck button,.ckd button{min-height:44px;padding:0 18px;font:500 12px/1 "DM Mono","Tajawal",monospace;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;border:1px solid #f3eee6;background:transparent;color:#f3eee6}
.ck button.pri{background:#f3eee6;color:#262421}
html[lang=ar] .ck button,html[lang=ar] .ckd button{letter-spacing:0;font-size:14px}
.ck button:focus-visible,.ckd button:focus-visible,.ckd input:focus-visible{outline:2px solid #55C297;outline-offset:3px}
.ckd{border:0;padding:28px;max-width:520px;width:calc(100% - 32px);background:#FBF8F3;color:#262421;font:300 16px/1.6 "Josefin Sans","Tajawal",system-ui,sans-serif}
.ckd::backdrop{background:rgba(20,18,16,.55)}
.ckd h2{font:italic 400 30px/1.1 "Cormorant Garamond","Amiri",serif;margin:0 0 18px}
.ckd .opt{display:grid;grid-template-columns:1fr auto;gap:4px 16px;padding:14px 0;border-top:1px solid #e0d8cb}
.ckd .opt b{font-weight:600}.ckd .opt span{grid-column:1;color:#5E5850;font-size:14px}.ckd p{color:#3d3933}
.ckd input{width:24px;height:24px;accent-color:#1F7A5A;grid-row:1/3;grid-column:2;align-self:center}
.ckd .row{display:flex;gap:10px;justify-content:flex-end;margin-top:18px}
.ckd button{border-color:#262421;color:#262421}.ckd button.pri{background:#262421;color:#fff}
@media(max-width:520px){.ck .row button{flex:1 1 auto}}`;

  let banner, dialog;
  const t = () => TXT[document.documentElement.lang === "ar" ? "ar" : "en"];
  const policyHref = () => "policies.html" + (document.documentElement.lang === "ar" ? "?lang=ar" : "") + "#cookies";

  function decide(analytics) {
    const before = read();
    write(analytics);
    if (analytics) loadAnalytics();
    else if (before && before.analytics) { clearAnalyticsCookies(); if (loaded) location.reload(); }
    hideBanner();
  }
  function hideBanner() { if (banner) { banner.remove(); banner = null; } }

  function showBanner() {
    hideBanner();
    const d = t();
    banner = document.createElement("section");
    banner.className = "ck"; banner.setAttribute("aria-label", d.region);
    banner.innerHTML = `<p>${d.text} <a href="${policyHref()}">${d.policy}</a></p>
      <div class="row"><button type="button" class="pri" data-ck="yes">${d.accept}</button><button type="button" data-ck="no">${d.reject}</button><button type="button" data-ck="set">${d.settings}</button></div>`;
    banner.addEventListener("click", e => {
      const a = e.target.closest("[data-ck]")?.dataset.ck;
      if (a === "yes") decide(true); else if (a === "no") decide(false); else if (a === "set") openSettings();
    });
    document.body.appendChild(banner);
  }

  function openSettings() {
    const d = t(), c = read();
    if (dialog) dialog.remove();
    dialog = document.createElement("dialog");
    dialog.className = "ckd"; dialog.setAttribute("aria-labelledby", "ckdT");
    dialog.innerHTML = `<h2 id="ckdT">${d.dTitle}</h2>
      <div class="opt"><b id="ckN">${d.nec}</b><input type="checkbox" checked disabled aria-labelledby="ckN" aria-describedby="ckNd"><span id="ckNd">${d.necText}</span></div>
      <div class="opt"><b id="ckA">${d.ana}</b><input type="checkbox" id="ckAna" aria-labelledby="ckA" aria-describedby="ckAd" ${c && c.analytics ? "checked" : ""} ${TKB_ANALYTICS_ID ? "" : "disabled"}><span id="ckAd">${TKB_ANALYTICS_ID ? d.anaText : d.anaOff}</span></div>
      <p style="font-size:14px;margin:14px 0 0"><a href="${policyHref()}">${d.policy}</a></p>
      <div class="row"><button type="button" data-ck="close">${d.close}</button><button type="button" class="pri" data-ck="save">${d.save}</button></div>`;
    dialog.addEventListener("click", e => {
      const a = e.target.closest("[data-ck]")?.dataset.ck;
      if (a === "save") { decide(dialog.querySelector("#ckAna").checked); dialog.close(); }
      if (a === "close") dialog.close();
    });
    dialog.addEventListener("close", () => { const opener = document.querySelector("[data-cookie-settings]"); dialog.remove(); dialog = null; if (!read()) showBanner(); else opener?.focus(); });
    document.body.appendChild(dialog);
    dialog.showModal();
  }

  window.TKBConsent = {
    open: openSettings,
    relabel: () => { if (banner) showBanner(); } // call after the page language changes
  };

  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const start = () => {
    document.querySelectorAll("[data-cookie-settings]").forEach(b => b.addEventListener("click", e => { e.preventDefault(); openSettings(); }));
    const c = read();
    if (c) { if (c.analytics) loadAnalytics(); } else showBanner();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();
