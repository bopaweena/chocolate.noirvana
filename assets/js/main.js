/* Noirvana — EN/TH switcher + reveal-on-scroll. All copy is draft: edit here. */
const T = {
  en: {
    "nav.chapters":"Process","nav.shop":"Shop","nav.story":"Our Story","nav.contact":"Follow",
    "hero.title":"The taste of\na life well lived",
    "hero.sub":"Experience dark chocolate as nature intended. Sweetness only from dried fruits. Crafted in small batches weekly.",
    "hero.cta":"Shop now",
    "ch.eyebrow":"The Process","ch.title":"From bean to bar",
    "ch.intro":"Four steps, each done by hand and with patience. This is how a Noirvana bar comes to be.",
    "c1.t":"Bean sourcing","c1.d":"We choose cacao for its flavour first: fruit, flower, nut. Every lot is tasted before it is bought.",
    "c2.t":"Roast & Winnow","c2.d":"Gentle heat brings out the character of each bean. Winnowing then removes the husk, leaving pure nibs.",
    "c3.t":"Grind & Conch","c3.d":"Nibs are ground into liquor and conched for hours until the texture turns silky and the flavour rounds out.",
    "c4.t":"Temper & Mold","c4.d":"Careful heating and cooling gives the chocolate its snap and shine, before it is poured into the mold.",
    "shop.eyebrow":"Our shop","shop.title":"Made to be shared",
    "shop.intro":"Gift boxes, chocolate bars and ceremonial cacao. Order by Friday for Sunday delivery in Bangkok and nearby.",
    "story.eyebrow":"Our story","story.title":"A home kitchen, and a lot of patient experiments",
    "story.text":"Noirvana started as her way of sharing it with our family first — and now, with yours.",
    "story.cta":"Read our story",
    "story.soon":"Photo to come","story.cap1":"Paris, fashion design","story.cap2":"At home in the kitchen","story.cap3":"Sunlight, movement, rest","story.cap4":"Trying chocolate","story.page":"Our mother's journey",
    "story.p1":"For most of her life, our mother's work was about how people looked. Trained in Paris, she spent decades in luxury fashion design — dressing people so they'd feel confident, feel beautiful, feel good in the way clothes can make someone feel good. It was a career built entirely around the outside.",
    "story.p2":"Then came the years we all stayed home. Like a lot of families, ours got cautious — about what we touched, what we breathed, what we ate. Our mother, who had spent her life perfecting how people appeared, found herself instead in the kitchen more, asking a very different question: not how do I look good, but how do I actually feel good — not for a photograph, but in her own body.",
    "story.p3":"She'd grown cautious about everything that could make her age less gracefully — the food that determines how a heart holds up, how blood sugar behaves, how much energy a body has to give on an ordinary Tuesday. She taught herself the biology she'd never needed before: how the body actually converts food into energy, what a macronutrient really does once it's inside you, the difference between fats that work against a body and fats it actually needs, why cholesterol is something to understand rather than simply fear, and how something as simple as refined sugar can throw the body's whole internal balance off course. She learned to read ingredient labels the way she used to read fabric. She cut sugar entirely. She learned what real food — unprocessed, unaltered, nothing hidden inside it — does for a body that's been asking for that for years.",
    "story.p4":"Somewhere in that kitchen, something shifted that went beyond nutrition. She started to understand the body not as something to dress up, but as something to listen to — sunlight, movement, rest, and real food all working together to let it do what it already knows how to do. It felt, she says, like waking up to something that had been there all along.",
    "story.p5":"She didn't want to keep that discovery to herself. Noirvana started as her way of sharing it with our family first — and now, with yours.",
    "story.quote":"\"Dark chocolate, done right — alongside movement, sunlight, sleep, and real food — I believe it helps. Whether that's true, you'll have to prove it to yourself.\"",
    "story.by":"— Duangta",
    "foot.follow":"Follow us","foot.explore":"Explore","foot.contact":"Contact us","foot.rights":"All rights reserved.",
  },
  th: {
    "nav.chapters":"กระบวนการ","nav.shop":"ร้านค้า","nav.story":"เรื่องของเรา","nav.contact":"ติดตาม",
    "hero.title":"รสชาติของ\nชีวิตที่งดงาม",
    "hero.sub":"สัมผัสดาร์กช็อกโกแลตอย่างที่ธรรมชาติตั้งใจ หวานจากผลไม้อบแห้งเท่านั้น ทำทีละน้อยทุกสัปดาห์",
    "hero.cta":"สั่งซื้อ",
    "ch.eyebrow":"กระบวนการ","ch.title":"จากเมล็ดสู่แท่งช็อกโกแลต",
    "ch.intro":"สี่ขั้นตอน ทำด้วยมือและความอดทนในทุกขั้น นี่คือที่มาของช็อกโกแลต Noirvana หนึ่งแท่ง",
    "c1.t":"คัดเลือกเมล็ด","c1.d":"เราเลือกโกโก้จากรสชาติเป็นอันดับแรก ทั้งกลิ่นผลไม้ ดอกไม้ และถั่ว ทุกล็อตต้องผ่านการชิมก่อนซื้อ",
    "c2.t":"คั่วและฝัดเปลือก","c2.d":"ความร้อนที่พอดีช่วยดึงเอกลักษณ์ของแต่ละเมล็ดออกมา จากนั้นฝัดเปลือกออก เหลือเพียงนิบล้วน ๆ",
    "c3.t":"บดและคอนช์","c3.d":"นิบถูกบดเป็นเนื้อโกโก้ แล้วคอนช์นานหลายชั่วโมงจนเนื้อสัมผัสนุ่มลื่นและรสชาติกลมกล่อม",
    "c4.t":"เทมเปอร์และหล่อแบบ","c4.d":"การควบคุมอุณหภูมิอย่างพิถีพิถันทำให้ช็อกโกแลตหักได้เสียงกรอบและเป็นมันเงา ก่อนเทลงแม่พิมพ์",
    "shop.eyebrow":"ร้านของเรา","shop.title":"ทำมาเพื่อแบ่งปัน",
    "shop.intro":"กล่องของขวัญ ช็อกโกแลตบาร์ และเซเรโมเนียลคาเคา สั่งภายในวันศุกร์ จัดส่งวันอาทิตย์ ในกรุงเทพฯ และปริมณฑล",
    "story.eyebrow":"เรื่องของเรา","story.title":"จากครัวที่บ้าน และการทดลองอย่างอดทน",
    "story.text":"Noirvana เริ่มต้นจากความตั้งใจที่จะแบ่งปันสิ่งนี้กับครอบครัวของเราก่อน และตอนนี้ กับครอบครัวของคุณ",
    "story.cta":"อ่านเรื่องราวของเรา",
    "story.soon":"รูปภาพเร็ว ๆ นี้","story.cap1":"ปารีส แฟชั่นดีไซน์","story.cap2":"ในครัวที่บ้าน","story.cap3":"แสงแดด <span style='white-space:nowrap'>ขยับกาย</span> <span style='white-space:nowrap'>พักผ่อน</span>","story.cap4":"ลองทำช็อกโกแลต","story.page":"เส้นทางของคุณแม่เรา",
    "story.p1":"เกือบตลอดชีวิตของคุณแม่เรา งานของเธอคือการทำให้คนอื่นดูดีจากภายนอก เธอเรียนจบด้านการออกแบบเสื้อผ้าจากปารีส และใช้เวลาหลายสิบปีในวงการแฟชั่นระดับหรู ออกแบบเสื้อผ้าเพื่อให้ผู้คนรู้สึกมั่นใจ รู้สึกสวยงาม รู้สึก \"ดี\" ในแบบที่เสื้อผ้าดีๆ จะทำให้ใครสักคนรู้สึกได้ นั่นคืออาชีพที่สร้างขึ้นจากภายนอกทั้งหมด",
    "story.p2":"แล้วก็มาถึงช่วงเวลาที่พวกเราทุกคนต้องอยู่บ้าน เหมือนหลายๆ ครอบครัว เราเริ่มระมัดระวังมากขึ้น — กับสิ่งที่เราสัมผัส สิ่งที่เราหายใจ และสิ่งที่เรากิน คุณแม่ของเราผู้ใช้ชีวิตทั้งชีวิตเพื่อทำให้คนอื่นดูดีจากภายนอก กลับพบว่าตัวเองอยู่ในครัวมากขึ้น พร้อมกับคำถามที่ต่างออกไปโดยสิ้นเชิง ไม่ใช่ทำอย่างไรให้ดูดี แต่ทำอย่างไรให้รู้สึกดีจริงๆ — ไม่ใช่เพื่อภาพถ่าย แต่เพื่อร่างกายของเธอเอง",
    "story.p3":"เธอเริ่มระมัดระวังกับทุกสิ่งที่อาจทำให้ร่างกายเสื่อมถอยเร็วกว่าที่ควร — อาหารที่ส่งผลต่อสุขภาพหัวใจ ระดับน้ำตาลในเลือด และพลังงานที่ใช้ในแต่ละวัน เธอเรียนรู้ชีววิทยาที่ไม่เคยต้องรู้มาก่อน — ร่างกายเปลี่ยนอาหารเป็นพลังงานได้อย่างไร สารอาหารแต่ละชนิดทำงานอย่างไรเมื่อเข้าสู่ร่างกาย ความแตกต่างระหว่างไขมันที่เป็นโทษต่อร่างกายกับไขมันที่ร่างกายต้องการจริงๆ เหตุใดคอเลสเตอรอลจึงเป็นสิ่งที่ควรทำความเข้าใจ มากกว่าจะกลัวไปเสียทั้งหมด และน้ำตาลทรายขัดสีเพียงเล็กน้อยสามารถทำลายสมดุลภายในร่างกายได้อย่างไร เธอเรียนรู้ที่จะอ่านฉลากส่วนผสมเหมือนที่เคยอ่านเนื้อผ้า เธอเลิกกินน้ำตาลโดยสิ้นเชิง และเรียนรู้ว่าอาหารแท้ๆ — ที่ไม่ผ่านการแปรรูป ไม่ถูกปรุงแต่ง ไม่มีสิ่งใดซ่อนอยู่ภายใน — ให้อะไรกับร่างกายที่รอคอยสิ่งนี้มานาน",
    "story.p4":"ที่ไหนสักแห่งในครัวนั้น มีบางสิ่งเปลี่ยนไปเกินกว่าเรื่องโภชนาการ เธอเริ่มเข้าใจร่างกายไม่ใช่ในฐานะสิ่งที่ต้องตกแต่ง แต่เป็นสิ่งที่ต้องรับฟัง — แสงแดด การเคลื่อนไหว การพักผ่อน และอาหารแท้ๆ ทำงานร่วมกันเพื่อให้ร่างกายทำสิ่งที่มันรู้อยู่แล้วว่าต้องทำ เธอบอกว่ามันเหมือนการตื่นขึ้นมาพบกับบางสิ่งที่อยู่ตรงนั้นมาตลอด",
    "story.p5":"เธอไม่อยากเก็บการค้นพบนี้ไว้คนเดียว Noirvana เริ่มต้นจากความตั้งใจที่จะแบ่งปันสิ่งนี้กับครอบครัวของเราก่อน และตอนนี้ กับครอบครัวของคุณ",
    "story.quote":"\"ดาร์กช็อกโกแลตแท้ๆ ในปริมาณที่พอดี ร่วมกับการออกกำลังกาย รับแสงแดด นอนหลับให้เพียงพอ และเลือกทานอาหารที่มีประโยชน์ ตาเชื่อว่าช่วยได้จริงนะคะ ส่วนจะจริงหรือไม่อย่างไร คงต้องรอพิสูจน์ด้วยตัวเองนะคะ\"",
    "story.by":"— ตา",
    "foot.follow":"ติดตามเรา","foot.explore":"สำรวจ","foot.contact":"ติดต่อเรา","foot.rights":"สงวนลิขสิทธิ์",
  }
};

const store = { get(){ try{return localStorage.getItem("nv-lang")}catch(e){return null} }, set(v){ try{localStorage.setItem("nv-lang",v)}catch(e){} } };
function setLang(l){
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach(el => { const v = T[l][el.dataset.i18n]; if(v!=null) el.innerHTML = v; });
  document.querySelectorAll("[data-product]").forEach(el => el.alt = PRODUCTS.find(p => p.id === el.dataset.product)[l]);
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.l === l)));
  const t = document.documentElement.dataset, k = "title"+l[0].toUpperCase()+l.slice(1); if(t[k]) document.title = t[k];
  store.set(l);
}
const initial = store.get() || ((navigator.language||"").toLowerCase().startsWith("th") ? "th" : "en");
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.l)));
setLang(initial);

const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.15}) : null;
document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

// parallax: images drift slower than the page
const layers = [...document.querySelectorAll("[data-parallax]")];
if(layers.length && !matchMedia("(prefers-reduced-motion: reduce)").matches){
  let queued = false;
  const move = () => { queued = false; layers.forEach(el => {
    const r = el.getBoundingClientRect(); if(r.bottom < 0 || r.top > innerHeight) return;
    const p = Math.max(-1, Math.min(1, (r.top + r.height/2 - innerHeight/2) / ((innerHeight + r.height)/2)));
    el.firstElementChild.style.transform = `translate3d(0,${(-p * r.height * .17).toFixed(1)}px,0)`;
  }); };
  const queue = () => { if(!queued){ queued = true; requestAnimationFrame(move); } };
  addEventListener("scroll", queue, {passive:true}); addEventListener("resize", queue); move();
}

// phone menu
const menuBtn = document.querySelector(".menu-btn"), menu = document.getElementById("menu");
if(menuBtn){
  const show = on => { menuBtn.setAttribute("aria-expanded", String(on)); menu.classList.toggle("open", on); };
  menuBtn.addEventListener("click", () => show(!menu.classList.contains("open")));
  document.addEventListener("click", e => { if(!menuBtn.contains(e.target) && (e.target.closest("#menu a") || !menu.contains(e.target))) show(false); });
  document.addEventListener("keydown", e => { if(e.key === "Escape" && menu.classList.contains("open")){ show(false); menuBtn.focus(); } });
}

// home page photo slider and enlarged view
const track = document.querySelector(".shots-track");
if(track){
  const arrows = [...document.querySelectorAll(".shots-nav")];
  const wide = matchMedia("(min-width:620px)");
  // wide screens: start with a photo cut off evenly at both edges, the first one on the left
  let touched = false;
  const bleed = () => {
    if(touched || !wide.matches) return;
    const items = [...track.children], mid = li => li.offsetLeft - items[0].offsetLeft + li.offsetWidth / 2 - track.clientWidth / 2;
    const at = items.find(li => mid(li) >= 100);
    if(at) track.scrollLeft = mid(at);
  };
  ["pointerdown","wheel","keydown"].forEach(t => track.addEventListener(t, () => touched = true, {passive:true}));
  arrows.forEach(b => b.addEventListener("click", () => touched = true));
  bleed(); addEventListener("resize", bleed);
  const sync = () => {
    arrows[0].disabled = track.scrollLeft < 4;
    arrows[1].disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 4;
  };
  arrows.forEach(b => b.addEventListener("click", () => track.scrollBy({left: Number(b.dataset.slide) * (wide.matches ? track.firstElementChild.offsetWidth + parseFloat(getComputedStyle(track).columnGap) : track.clientWidth), behavior:"smooth"})));
  track.addEventListener("scroll", sync, {passive:true}); addEventListener("resize", sync); sync();

  const box = document.getElementById("shot"), big = document.getElementById("shotImg");
  track.addEventListener("click", e => {
    const b = e.target.closest("[data-shot]"); if(!b) return;
    big.src = b.dataset.shot; big.alt = b.firstElementChild.alt; box.showModal();
  });
  // a tap anywhere outside the photo closes it, as does the X
  box.addEventListener("click", e => { if(e.target !== big) box.close(); });
}
