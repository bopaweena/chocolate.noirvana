/* Noirvana — EN/TH switcher + reveal-on-scroll. All copy is draft: edit here. */
const T = {
  en: {
    "nav.chapters":"The Process","nav.products":"Products","nav.story":"Our Story","nav.contact":"Follow",
    "hero.title":"Life <small>well</small> lived",
    "hero.sub":"Small-batch dark chocolate, made slowly from bean to bar.",
    "hero.cta":"See our products",
    "ch.eyebrow":"The Process","ch.title":"From bean to bar",
    "ch.intro":"Four steps, each done by hand and with patience. This is how a Noirvana bar comes to be.",
    "ch.label":"Chapter","cta.discover":"Discover",
    "c1.t":"Bean sourcing","c1.d":"We choose cacao for its flavour first: fruit, flower, nut. Every lot is tasted before it is bought.",
    "c2.t":"Roast & Winnow","c2.d":"Gentle heat brings out the character of each bean. Winnowing then removes the husk, leaving pure nibs.",
    "c3.t":"Grind & Conch","c3.d":"Nibs are ground into liquor and conched for hours until the texture turns silky and the flavour rounds out.",
    "c4.t":"Temper & Mold","c4.d":"Careful heating and cooling gives the chocolate its snap and shine, before it is poured into the mold.",
    "p.eyebrow":"Our products","p.title":"Three ways to begin","p.lead":"Small batches, made slowly. More to come.",
    "p1.t":"Dark Chocolate","p1.d":"Smooth, deep and quietly bittersweet. Our everyday bar, made from bean to bar in small batches.","p1.tag":"Bars",
    "p2.t":"Ceremonial Cacao","p2.d":"Pure cacao in its most traditional form, for slow mornings and mindful rituals.","p2.tag":"Cacao",
    "p3.t":"Signature Collection","p3.d":"Hand-finished pieces filled with fruit and nuts. A little box of everything we love.","p3.tag":"Pieces",
    "story.eyebrow":"Our story","story.title":"A home kitchen, and a lot of patient experiments",
    "story.text":"Noirvana began at a kitchen counter, with one question: what if chocolate could taste like a life well lived? Batch after batch, we kept learning.",
    "story.cta":"Read our story",
    "foot.follow":"Follow us","foot.explore":"Explore","foot.rights":"All rights reserved.",
    "d.prev":"Previous","d.next":"Next","d.all":"All chapters","d.back":"Back to the process",
    "c1.p":"Great chocolate starts long before the kitchen. We look for cacao that tastes of something, and we buy it with care.",
    "c1.a1.h":"Flavour first","c1.a1.p":"We cup-taste each lot, looking for clear notes and a clean finish, not just the highest score.",
    "c1.a2.h":"Known growers","c1.a2.p":"We prefer to buy from growers we can name, so that quality and fair pay can be traced together.",
    "c1.a3.h":"Sorted by hand","c1.a3.p":"Broken, flat or mouldy beans are picked out before anything goes near heat.",
    "c2.p":"Roasting is where flavour is decided. We keep batches small so each can be watched, smelled and adjusted.",
    "c2.a1.h":"Roast by profile","c2.a1.p":"Time and temperature are set per origin: lighter to keep fruit, deeper to bring out cocoa and toast.",
    "c2.a2.h":"Cracked and winnowed","c2.a2.p":"Roasted beans are cracked, then the airy husk is blown away, leaving only the nib.",
    "c2.a3.h":"Tasted as we go","c2.a3.p":"Nibs are tasted from every roast. If it is not right, the next batch changes.",
    "c3.p":"Grinding turns nibs into liquor. Conching, slow stirring and aerating over hours, makes it smooth and mellow.",
    "c3.a1.h":"Stone and steel","c3.a1.p":"Nibs are ground fine enough that the tongue cannot find the grain.",
    "c3.a2.h":"Hours of conching","c3.a2.p":"Heat and motion drive off sharp acidity and let deeper flavours come forward.",
    "c3.a3.h":"Add only what matters","c3.a3.p":"Ingredients stay few, so the cacao stays the main voice in every bar.",
    "c4.p":"Tempering sets the chocolate's crystals so the bar snaps cleanly and shines. Then it is poured and left to rest.",
    "c4.a1.h":"The right temperature","c4.a1.p":"Melted, cooled and gently rewarmed, the chocolate is brought to a precise working temperature.",
    "c4.a2.h":"Into the mold","c4.a2.p":"Chocolate is poured, tapped free of air bubbles, and filled with fruit and nuts where the recipe calls for it.",
    "c4.a3.h":"Rest and wrap","c4.a3.p":"Bars set slowly, are released, and wrapped by hand.",
    "story.p1":"This page is a placeholder. Tell the real story here: who started Noirvana, the first batch, what went wrong, what you learned."
  },
  th: {
    "nav.chapters":"กระบวนการ","nav.products":"ผลิตภัณฑ์","nav.story":"เรื่องของเรา","nav.contact":"ติดตาม",
    "hero.title":"ใช้ชีวิตให้<small>งดงาม</small>",
    "hero.sub":"ดาร์กช็อกโกแลตแบบล็อตเล็ก ทำช้า ๆ ตั้งแต่เมล็ดจนเป็นแท่ง",
    "hero.cta":"ดูผลิตภัณฑ์ของเรา",
    "ch.eyebrow":"กระบวนการ","ch.title":"จากเมล็ดสู่แท่งช็อกโกแลต",
    "ch.intro":"สี่ขั้นตอน ทำด้วยมือและความอดทนในทุกขั้น นี่คือที่มาของช็อกโกแลต Noirvana หนึ่งแท่ง",
    "ch.label":"บทที่","cta.discover":"ดูเพิ่มเติม",
    "c1.t":"คัดเลือกเมล็ด","c1.d":"เราเลือกโกโก้จากรสชาติเป็นอันดับแรก ทั้งกลิ่นผลไม้ ดอกไม้ และถั่ว ทุกล็อตต้องผ่านการชิมก่อนซื้อ",
    "c2.t":"คั่วและฝัดเปลือก","c2.d":"ความร้อนที่พอดีช่วยดึงเอกลักษณ์ของแต่ละเมล็ดออกมา จากนั้นฝัดเปลือกออก เหลือเพียงนิบล้วน ๆ",
    "c3.t":"บดและคอนช์","c3.d":"นิบถูกบดเป็นเนื้อโกโก้ แล้วคอนช์นานหลายชั่วโมงจนเนื้อสัมผัสนุ่มลื่นและรสชาติกลมกล่อม",
    "c4.t":"เทมเปอร์และหล่อแบบ","c4.d":"การควบคุมอุณหภูมิอย่างพิถีพิถันทำให้ช็อกโกแลตหักได้เสียงกรอบและเป็นมันเงา ก่อนเทลงแม่พิมพ์",
    "p.eyebrow":"ผลิตภัณฑ์ของเรา","p.title":"สามจุดเริ่มต้น","p.lead":"ทำทีละล็อตเล็ก ๆ อย่างช้า ๆ และยังมีอีกมากที่กำลังจะมา",
    "p1.t":"ดาร์กช็อกโกแลต","p1.d":"เนียนนุ่ม เข้มลึก และขมละมุน แท่งประจำวันของเรา ทำจากเมล็ดโกโก้จนเป็นแท่งในล็อตเล็ก","p1.tag":"แท่ง",
    "p2.t":"เซเรโมเนียลคาเคา","p2.d":"คาเคาบริสุทธิ์ในรูปแบบดั้งเดิม สำหรับยามเช้าที่ไม่รีบร้อนและพิธีกรรมแห่งสติ","p2.tag":"คาเคา",
    "p3.t":"ซิกเนเจอร์คอลเลกชัน","p3.d":"ช็อกโกแลตชิ้นเล็กที่ตกแต่งด้วยมือ ใส่ผลไม้และถั่ว กล่องเล็ก ๆ ของทุกสิ่งที่เรารัก","p3.tag":"ชิ้น",
    "story.eyebrow":"เรื่องของเรา","story.title":"จากครัวที่บ้าน และการทดลองอย่างอดทน",
    "story.text":"Noirvana เริ่มต้นจากเคาน์เตอร์ครัวและคำถามเดียวว่า ถ้าช็อกโกแลตมีรสชาติของชีวิตที่ใช้อย่างงดงามจะเป็นอย่างไร เราทำและเรียนรู้ไปทีละล็อต",
    "story.cta":"อ่านเรื่องราวของเรา",
    "foot.follow":"ติดตามเรา","foot.explore":"สำรวจ","foot.rights":"สงวนลิขสิทธิ์",
    "d.prev":"ก่อนหน้า","d.next":"ถัดไป","d.all":"ทุกบท","d.back":"กลับไปหน้ากระบวนการ",
    "c1.p":"ช็อกโกแลตที่ดีเริ่มต้นนานก่อนเข้าครัว เราหาโกโก้ที่มีรสชาติชัดเจน และเลือกซื้ออย่างใส่ใจ",
    "c1.a1.h":"รสชาติมาก่อน","c1.a1.p":"เราชิมทุกล็อต มองหาโน้ตรสที่ชัดและหางรสที่สะอาด ไม่ใช่แค่คะแนนสูงสุด",
    "c1.a2.h":"รู้จักผู้ปลูก","c1.a2.p":"เราเลือกซื้อจากผู้ปลูกที่เรียกชื่อได้ เพื่อให้ตามรอยทั้งคุณภาพและค่าตอบแทนที่เป็นธรรม",
    "c1.a3.h":"คัดด้วยมือ","c1.a3.p":"เมล็ดที่แตก แบน หรือขึ้นรา จะถูกคัดออกก่อนเข้าสู่ความร้อน",
    "c2.p":"การคั่วคือจุดที่รสชาติถูกกำหนด เราทำล็อตเล็กเพื่อให้ดู ดมกลิ่น และปรับได้ทุกชุด",
    "c2.a1.h":"คั่วตามโปรไฟล์","c2.a1.p":"ตั้งเวลาและอุณหภูมิตามแหล่งปลูก คั่วอ่อนเพื่อเก็บกลิ่นผลไม้ คั่วเข้มเพื่อดึงรสโกโก้และกลิ่นหอมคั่ว",
    "c2.a2.h":"กะเทาะและฝัด","c2.a2.p":"เมล็ดที่คั่วแล้วถูกกะเทาะ แล้วเป่าเปลือกบางเบาออก เหลือเพียงนิบ",
    "c2.a3.h":"ชิมตลอดทาง","c2.a3.p":"เราชิมนิบจากทุกการคั่ว ถ้ายังไม่ใช่ ล็อตถัดไปจะปรับใหม่",
    "c3.p":"การบดเปลี่ยนนิบให้เป็นเนื้อโกโก้ ส่วนการคอนช์ คือการกวนช้า ๆ พร้อมเติมอากาศนานหลายชั่วโมง ทำให้เนียนนุ่ม",
    "c3.a1.h":"หินและเหล็ก","c3.a1.p":"บดละเอียดจนลิ้นไม่รู้สึกถึงเม็ดหยาบ",
    "c3.a2.h":"คอนช์หลายชั่วโมง","c3.a2.p":"ความร้อนและการเคลื่อนไหวช่วยลดความเปรี้ยวแหลม ให้รสลึกขึ้นมาเด่น",
    "c3.a3.h":"ใส่เท่าที่จำเป็น","c3.a3.p":"เราใช้ส่วนผสมน้อย เพื่อให้โกโก้เป็นเสียงหลักในทุกแท่ง",
    "c4.p":"การเทมเปอร์จัดผลึกของช็อกโกแลตให้เรียงตัว ทำให้หักได้เสียงกรอบและเงางาม จากนั้นเทลงแม่พิมพ์แล้วพักให้เซ็ตตัว",
    "c4.a1.h":"อุณหภูมิที่ใช่","c4.a1.p":"ละลาย ลดอุณหภูมิ แล้วอุ่นเบา ๆ จนถึงอุณหภูมิทำงานที่แม่นยำ",
    "c4.a2.h":"เทลงแม่พิมพ์","c4.a2.p":"เทช็อกโกแลต เคาะไล่ฟองอากาศ และใส่ผลไม้หรือถั่วตามสูตร",
    "c4.a3.h":"พักและห่อ","c4.a3.p":"แท่งช็อกโกแลตเซ็ตตัวช้า ๆ ถอดจากแม่พิมพ์ แล้วห่อด้วยมือ",
    "story.p1":"หน้านี้เป็นข้อความตัวอย่าง ใส่เรื่องจริงที่นี่ ใครเริ่ม Noirvana ล็อตแรกเป็นอย่างไร พลาดอะไร และเรียนรู้อะไร"
  }
};

const store = { get(){ try{return localStorage.getItem("nv-lang")}catch(e){return null} }, set(v){ try{localStorage.setItem("nv-lang",v)}catch(e){} } };
function setLang(l){
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach(el => { const v = T[l][el.dataset.i18n]; if(v!=null) el.innerHTML = v; });
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.l === l)));
  const t = document.documentElement.dataset, k = "title"+l[0].toUpperCase()+l.slice(1); if(t[k]) document.title = t[k];
  store.set(l);
}
const initial = store.get() || ((navigator.language||"").toLowerCase().startsWith("th") ? "th" : "en");
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.l)));
setLang(initial);

const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.15}) : null;
document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));
