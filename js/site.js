{
// ===== Site settings: change these =====
const CONFIG = { whatsapp: "97400000000", price: 89, currency: { en: "QAR", ar: "ر.ق" } };

const ING = ["Aqua","Paraffinum Liquidum","Daucus Carota Sativa Seed Oil","Honey","Hydroxyethyl Cellulose","Parfum","Phenoxyethanol","Ethylhexylglycerin","Coffee Powder","DL-alpha-Tocopheryl Acetate","Geraniol","Isoeugenol","Benzyl Alcohol","CI 14720","CI 26100","CI 60725"];
const KEY = ["Daucus Carota Sativa Seed Oil","Honey","DL-alpha-Tocopheryl Acetate"];

const T = {
 en:{faq:[["How do I order?","Tap any “Order on WhatsApp” button. Your order message is written for you, so just press send and we'll confirm the delivery time."],
   ["How do I pay?","You pay on delivery, by cash or card. There's no online payment."],
   ["Where do you deliver?","Across Qatar. We'll confirm the delivery time and fee for your area on WhatsApp."],
   ["Why do I need to shake it?","The formula has an oil phase and a water phase. Shaking mixes them so every application is even."],
   ["How long does it last after opening?","Use it within 24 months of opening."],
   ["Does it protect me from the sun?","No. Tanning Oil Sunset contains no sunscreen (no SPF) and does not protect against sunburn. Limit your time in the sun, avoid the midday sun and use a sunscreen if you burn easily."]],
  al:{},
  msg:(q,n,a,t)=>`Hello The Key Beauty! I'd like to order:\n• Tanning Oil Sunset 200 ml × ${q}\nTotal: ${t}${n?`\nName: ${n}`:""}${a?`\nArea: ${a}`:""}`},
 ar:{navOrder:"اطلب",navProduct:"الزيت",navUse:"الطقوس",navIng:"المكونات",navFaq:"أسئلة",navContact:"اطلب",
  heroLabel:"زيت التسمير · صن ست",heroTitle:"الساعة الذهبية على بشرتك",heroSub:"زيت بذور الجزر والعسل وفيتامين E لتوهّج ذهبي لامع.",skip:"انتقل إلى المحتوى",newTab:"يفتح واتساب في نافذة جديدة",
  ctaDiscover:"اكتشف الزيت",ctaOrder:"اطلب عبر واتساب",tagNew:"جديد",pLabel:"ذا كي بيوتي",pTitle:"زيت التسمير <i>صن ست</i>",pSize:"٢٠٠ مل",
  pText:"زيت تسمير بالعسل وزيت بذور الجزر وفيتامين E. يترك بشرتك ناعمة الملمس بتوهّج ذهبي لامع. لا يحتوي على واقٍ من الشمس (بدون SPF).",
  n1:"الدفع عند الاستلام",n2:"توصيل في جميع أنحاء قطر",n3:"صُنع في تركيا",sampleNote:"السعر ورقم واتساب للعرض التجريبي فقط.",
  trioLabel:"التركيبة",trioTitle:"ثلاثة مكونات، وتوهّج ذهبي واحد",
  b1t:"زيت الجزر",b1p:"يمنح زيت بذور الجزر التركيبة لونها الذهبي الدافئ وملمساً حريرياً على البشرة.",
  b2t:"لمعة العسل",b2p:"يضيف العسل لمسة ناعمة ومضيئة إلى بشرتك.",
  b3t:"فيتامين E",b3p:"يساعد فيتامين E على إبقاء البشرة ناعمة ومرنة الملمس.",
  bandTitle:"صُنع للأيام الطويلة على البحر",ctaRitual:"اكتشف طريقة الاستخدام",
  ritLabel:"طريقة الاستخدام",ritTitle:"الطقوس",
  s1t:"رُجّ العبوة",s1p:"رُجّها جيداً لتمتزج طبقتا الزيت والماء.",s2t:"ضعه",s2p:"ضع كمية كافية على جسمك قبل الخروج إلى الشمس.",
  s3t:"انتظر الامتصاص",s3p:"انتظر بضع دقائق حتى يمتص الزيت.",s4t:"أعد الاستخدام",s4p:"أعد وضعه بعد السباحة أو التجفيف أو التعرّق.",
  ingLabel:"التركيب",ingTitle:"ماذا يحتوي",ingNote:"المكونات الأساسية مُعلَّمة بـ ✦",warnTitle:"تحذيرات",
  warnText:"<b>لا يحتوي على واقٍ من الشمس ولا يحمي من حروق الشمس.</b> قلّل وقت التعرض للشمس وتجنّب شمس الظهيرة. جرّبه أولاً على مساحة صغيرة وأوقف الاستخدام عند حدوث تهيّج. للاستخدام الخارجي فقط. تجنّب ملامسة العينين، وفي حال التلامس اغسلهما بكمية كبيرة من الماء. يُحفظ بعيداً عن متناول الأطفال. يُستخدم خلال ٢٤ شهراً من الفتح.",
  faqLabel:"أسئلة",faqTitle:"قبل أن تطلب",ordLabel:"الطلب",ordTitle:"اطلب في دقيقة",
  ordLead:"اختر الكمية وأضف اسمك ومنطقتك وأرسل الطلب إلينا عبر واتساب. نؤكد موعد التوصيل وتدفع عند الاستلام.",
  qtyLabel:"الكمية",nameLabel:"الاسم الأول (اختياري)",areaLabel:"المنطقة في قطر (اختياري)",dataHint:"نطلب فقط اسمك الأول ومنطقتك، ونؤكد العنوان الكامل عبر واتساب. لا تشارك بيانات بطاقتك أبداً.",consent:"أوافق على إرسال اسمي ومنطقتي وطلبي إلى ذا كي بيوتي عبر واتساب لتنفيذ طلبي، كما هو موضّح في <a href=\"policies.html?lang=ar#privacy\">سياسة الخصوصية</a>، وأقبل <a href=\"policies.html?lang=ar#terms\">الشروط</a>.",totalLabel:"المجموع",sendWa:"أرسل الطلب عبر واتساب",
  t1:"الطلب عبر واتساب",t1s:"نرد خلال ساعات العمل",t2:"التوصيل",t2s:"في جميع أنحاء قطر",t3:"الدفع عند الاستلام",t3s:"نقداً أو بالبطاقة عند الباب",t4:"صُنع في تركيا",t4s:"إنتاج L'ACTONE",
  fc1:"الخدمات",fl1:"اطلب عبر واتساب",fl2:"أسئلة شائعة",fl3:"التوصيل",fc2:"الزيت",fl4:"زيت التسمير صن ست",fl5:"المكونات",fl6:"طريقة الاستخدام",fc3:"تابعنا",fc4:"السياسات",
  foot:"© ٢٠٢٦ ذا كي بيوتي",nt2:" (يفتح في نافذة جديدة)",nt3:" (يفتح في نافذة جديدة)",lg1:"سياسة الخصوصية",lg2:"الشروط والأحكام",lg3:"سياسة ملفات تعريف الارتباط",lg4:"الاسترجاع والإرجاع",lg5:"إمكانية الوصول",lg6:"إعدادات ملفات تعريف الارتباط",biz:"[الاسم القانوني للشركة] · سجل تجاري رقم [الرقم] · [العنوان]، قطر · <a class=\"pl\" href=\"policies.html#business\" style=\"display:inline;color:inherit\">بيانات النشاط</a>",areaPh:"اللؤلؤة، الوكرة…",
  faq:[["كيف أطلب؟","اضغط على أي زر «اطلب عبر واتساب». رسالة الطلب جاهزة، فقط اضغط إرسال وسنؤكد موعد التوصيل."],
   ["كيف أدفع؟","الدفع عند الاستلام، نقداً أو بالبطاقة. لا يوجد دفع إلكتروني."],
   ["أين توصلون؟","في جميع أنحاء قطر. نؤكد موعد التوصيل والرسوم لمنطقتك عبر واتساب."],
   ["لماذا يجب رجّ العبوة؟","تحتوي التركيبة على طبقة زيت وطبقة ماء، والرج يمزجهما ليكون كل استخدام متجانساً."],
   ["كم يدوم بعد الفتح؟","يُستخدم خلال ٢٤ شهراً من الفتح."],
   ["هل يحميني من الشمس؟","لا. زيت التسمير صن ست لا يحتوي على واقٍ من الشمس (بدون SPF) ولا يحمي من حروق الشمس. قلّل وقت التعرّض للشمس، وتجنّب شمس الظهيرة، واستخدم واقياً إذا كانت بشرتك تحترق بسهولة."]],
  al:{alOrder:"اطلب عبر واتساب",alQty:"الكمية",alLess:"إنقاص الكمية",alMore:"زيادة الكمية",alLegal:"السياسات"},
  msg:(q,n,a,t)=>`مرحباً ذا كي بيوتي! أرغب بطلب:\n• زيت التسمير صن ست ٢٠٠ مل × ${q}\nالمجموع: ${t}${n?`\nالاسم: ${n}`:""}${a?`\nالمنطقة: ${a}`:""}`}
};

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const EN = {}; $$("[data-i]").forEach(e => EN[e.dataset.i] = e.innerHTML);
const ENAL = {}; $$("[data-al]").forEach(e => ENAL[e.dataset.al] = e.getAttribute("aria-label"));
const ENPH = $("#oArea").placeholder;
let paused = false;
let lang = new URLSearchParams(location.search).get("lang") === "ar" ? "ar" : "en", qty = 1;
const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = n => lang === "ar" ? `${n} ${CONFIG.currency.ar}` : `${CONFIG.currency.en} ${n}`;

function render(){
  const d = T[lang];
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $$("[data-i]").forEach(e => { const k = e.dataset.i; e.innerHTML = lang === "ar" && d[k] ? d[k] : EN[k]; });
  const ar = lang === "ar", lb = $("#langBtn");
  lb.textContent = ar ? "English" : "عربي"; lb.lang = ar ? "en" : "ar";
  lb.setAttribute("aria-label", ar ? "التبديل إلى الإنجليزية" : "Switch to Arabic");
  $$("[data-al]").forEach(e => e.setAttribute("aria-label", ar && d.al[e.dataset.al] ? d.al[e.dataset.al] : ENAL[e.dataset.al]));
  $("#oArea").placeholder = ar ? T.ar.areaPh : ENPH;
  $(".logo").alt = ar ? "ذا كي بيوتي، العودة إلى الأعلى" : "The Key Beauty, back to top";
  ppLabel();
  $$("a.pl").forEach(a => { const h = a.getAttribute("href").replace("?lang=ar", ""); a.href = ar ? h.replace("policies.html", "policies.html?lang=ar") : h; });
  const u = new URL(location); ar ? u.searchParams.set("lang", "ar") : u.searchParams.delete("lang"); history.replaceState(null, "", u);
  window.TKBConsent?.relabel();
  $("#faqList").innerHTML = d.faq.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
  update();
}
function update(){
  $$(".qty output").forEach(o => o.textContent = qty);
  const t = money(CONFIG.price * qty);
  $("#price").textContent = money(CONFIG.price);
  $("#total").textContent = t;
  // Name and area only travel in the message once the visitor has agreed
  const ok = $("#oConsent").checked;
  const msg = T[lang].msg(qty, ok ? $("#oName").value.trim() : "", ok ? $("#oArea").value.trim() : "", t);
  $("#preview").textContent = msg;
  waHref = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  $$(".wa").forEach(a => a.href = waHref);
  $("#sendBtn").setAttribute("aria-disabled", ok ? "false" : "true");
  if (ok) $("#oErr").textContent = "";
}
let waHref = "#";
$("#ingList").innerHTML = ING.map(i => `<li class="${KEY.includes(i) ? "k" : ""}">${esc(i)}</li>`).join("");
$$("[data-q]").forEach(b => b.addEventListener("click", () => { qty = Math.min(20, Math.max(1, qty + +b.dataset.q)); update(); }));
["#oName","#oArea"].forEach(s => $(s).addEventListener("input", update));
$("#oConsent").addEventListener("change", update);
// Enter in a field or the button submits; nothing is sent until the box is ticked
$("#orderForm").addEventListener("submit", e => {
  e.preventDefault();
  if (!$("#oConsent").checked) {
    $("#oErr").textContent = lang === "ar" ? "يرجى الموافقة أولاً حتى نتمكن من إرسال طلبك عبر واتساب." : "Please tick the box first so we can send your order on WhatsApp.";
    $("#oConsent").focus(); return;
  }
  window.tkbTrack?.("whatsapp_order", { quantity: qty });
  window.open(waHref, "_blank", "noopener");
});
$$(".wa").forEach(a => a.addEventListener("click", () => window.tkbTrack?.("whatsapp_click", { link: a.className })));
$("#langBtn").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; render(); });

// Header turns solid after the banner
const top = $("#top"), onScroll = () => top.classList.toggle("solid", scrollY > innerHeight * 0.6);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Banner video: fades in when it can play; the sunset scene shows until then
const vid = $("#vid"), pp = $("#pp");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
// The video only starts loading once the rest of the page is in; big screens get the sharp 1080p file
const startVid = () => { if (!vid.isConnected) return; if (!vid.getAttribute("src")) vid.src = matchMedia("(min-width: 1024px)").matches ? "art/hero-1080.mp4" : "art/hero.mp4"; vid.play().catch(() => {}); };
function ppLabel(){ const ar = lang === "ar"; pp.setAttribute("aria-label", paused ? (ar ? "تشغيل الفيديو والحركة" : "Play video and animations") : (ar ? "إيقاف الفيديو والحركة" : "Pause video and animations")); }
function setPaused(p){ paused = p; document.body.classList.toggle("still", p); pp.setAttribute("aria-pressed", p); p ? vid.pause() : startVid(); ppLabel(); }
vid.addEventListener("canplay", () => { vid.classList.add("on"); if (paused) vid.pause(); });
vid.addEventListener("error", () => vid.remove());
pp.addEventListener("click", () => setPaused(!paused));
if (reduce) { paused = true; document.body.classList.add("still"); pp.setAttribute("aria-pressed", "true"); }
const onLoad = () => { if (!paused) startVid(); };
document.readyState === "complete" ? onLoad() : addEventListener("load", onLoad);

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
$$(".rv").forEach(el => io.observe(el));
render();
}
