{
    let lang = new URLSearchParams(location.search).get("lang") === "ar" ? "ar" : "en";
  function render(){
    const ar = lang === "ar", h = document.documentElement;
    h.lang = lang; h.dir = ar ? "rtl" : "ltr";
    document.title = ar ? "السياسات · ذا كي بيوتي" : "Policies · The Key Beauty";
    document.querySelectorAll("[data-l]").forEach(e => e.hidden = e.dataset.l !== lang);
    // the visible language owns the plain ids, so policies.html#privacy always lands on readable text
    document.querySelectorAll("[data-sec]").forEach(sec => { const mine = sec.closest("[data-l]").dataset.l === lang; sec.id = sec.dataset.sec + (mine ? "" : "-" + sec.closest("[data-l]").dataset.l); });
    const b = document.getElementById("langBtn");
    b.textContent = ar ? "English" : "عربي"; b.lang = ar ? "en" : "ar";
    b.setAttribute("aria-label", ar ? "التبديل إلى الإنجليزية" : "Switch to Arabic");
    document.querySelector(".toc").setAttribute("aria-label", ar ? "السياسات" : "Policies");
    document.querySelector("#logoLink img").alt = ar ? "ذا كي بيوتي، الصفحة الرئيسية" : "The Key Beauty, home page";
    ["backLink","logoLink"].forEach(i => document.getElementById(i).href = ar ? "index.html?lang=ar" : "index.html");
    document.querySelectorAll("a.shop").forEach(a => a.href = (ar ? "index.html?lang=ar" : "index.html") + a.hash);
    document.getElementById("footNav").setAttribute("aria-label", ar ? "السياسات" : "Policies");
    document.querySelector("#footLogo img").alt = ar ? "ذا كي بيوتي، الصفحة الرئيسية" : "The Key Beauty, home page";
    const u = new URL(location); ar ? u.searchParams.set("lang","ar") : u.searchParams.delete("lang"); history.replaceState(null, "", u);
    window.TKBConsent?.relabel();
  }
  document.getElementById("langBtn").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; render(); });
  render();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
}
