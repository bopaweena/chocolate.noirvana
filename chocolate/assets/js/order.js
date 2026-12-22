/* Noirvana — order page. Menu, prices and copy live here. Orders are sent as a LINE message; nothing is stored. */
(function(){
const LINE_ID = "@028lpadi";           // used in links only, never shown to customers
const DELIVERY = 100;

const S = {
en:{
 eyebrow:"Pre-order", title:"Order our chocolate", lead:"Choose what you like, then send your order to us on LINE.",
 s1:"Order by Friday midnight", s2:"We make it on Saturday", s3:"Delivered on Sunday", next:"Next delivery: ",
 area:"Bangkok and nearby only. Motorbike delivery ฿100.",
 sets:"Gift box sets", tap:"Tap a photo to see it bigger.", see:"See photo", close:"Close", sample:"Sample photo. The real product may look different.", top:"Noirvana Top Picks", topD:"6 pieces, 66g. Our 6 best-selling flavors.",
 journey:"Taste Journey", journeyD:"12 pieces, 132g. All 12 flavors.",
 sig:"Signature Collection", sigD:"3 chocolate bars, 1 Top Picks box and 1 Variety cacao pack.", pick:"Choose bar", set:"Set", choose:"Choose a flavor",
 single:"Single-flavor bars & boxes", chooseT:"Choose your flavor", barN:"Bar, 50g", boxN:"Box of 6, 66g", bar:"Bar", box:"Box",
 l1:"Sweet & easy", l2:"Fruity & balanced", l3:"Dark & intense", scale:"Sweetest first, darkest last. Sweetness comes from dried fruit.", noir:"No sugar, no fruit",
 cacao:"Ceremonial cacao", cacaoD:"Unalkalized raw cacao for drinking.",
 pn:"Pack, Noir (100% pure dark)", pnD:"5 packets, 50g", pv:"Pack, Variety", pvD:"5 flavors, 50g", cn:"Can, Noir (100% pure dark)", cnD:"100g",
 cf:"Can, flavored", spice:"Spice", cinnamon:"Cinnamon", strawberry:"Strawberry", coconut:"Coconut Milk",
 details:"Delivery details", name:"Your name", phone:"Your phone number", address:"Delivery address", gift:"This is a gift for someone else",
 rname:"Recipient's name", rphone:"Recipient's phone number", raddress:"Recipient's address", note:"Message for the note card",
 summary:"Your order", empty:"Nothing chosen yet.", subtotal:"Chocolate and cacao", delivery:"Delivery", total:"Total",
 pay:"Payment by PromptPay or bank transfer. We confirm your order on LINE and send the payment details.",
 send:"Send order on LINE", copy:"Copy order", copied:"Copied. Paste it into our LINE chat.", chat:"Open our LINE chat",
 help:"LINE did not open with your order? Copy it, open our chat and paste it.",
 need:"Please fill in: ", items:"at least one item", flavors:"the bar flavors for your Signature Collection",
 review:"Review order", item:"item", itemsN:"items",
 hello:"Hello Noirvana, I would like to pre-order:", mGift:"GIFT to", mNote:"Note card", mFrom:"Ordered by", mTo:"Deliver to", mDate:"Delivery"},
th:{
 eyebrow:"พรีออเดอร์", title:"สั่งช็อกโกแลตของเรา", lead:"เลือกสินค้าที่ชอบ แล้วส่งรายการสั่งซื้อให้เราทาง LINE",
 s1:"สั่งภายในวันศุกร์ เที่ยงคืน", s2:"เราทำในวันเสาร์", s3:"จัดส่งวันอาทิตย์", next:"รอบส่งถัดไป: ",
 area:"ส่งเฉพาะกรุงเทพฯ และปริมณฑล ค่าส่งมอเตอร์ไซค์ ฿100",
 sets:"กล่องรวมรส", tap:"แตะที่รูปเพื่อดูภาพใหญ่", see:"ดูรูป", close:"ปิด", sample:"ภาพตัวอย่าง สินค้าจริงอาจต่างจากในรูป", top:"กล่องรวมรสยอดนิยม", topD:"6 ชิ้น 66g รสขายดี 6 รส",
 journey:"กล่องการเดินทางของรสชาติ", journeyD:"12 ชิ้น 132g ครบทั้ง 12 รส",
 sig:"ซิกเนเจอร์คอลเลกชัน", sigD:"ช็อกโกแลตบาร์ 3 แท่ง กล่องรสยอดนิยม 1 กล่อง และคาเคาแพ็กรวมรส 1 แพ็ก", pick:"เลือกแท่งที่", set:"ชุดที่", choose:"เลือกรสชาติ",
 single:"บาร์และกล่องรสเดียว", chooseT:"เลือกรสชาติของคุณ", barN:"บาร์ 50g", boxN:"กล่อง 6 ชิ้น 66g", bar:"บาร์", box:"กล่อง",
 l1:"ทานง่าย หวานฉ่ำ", l2:"เปรี้ยวอมหวานนุ่มนวล", l3:"เข้มข้น", scale:"เรียงจากหวานที่สุดไปเข้มที่สุด ความหวานมาจากผลไม้อบแห้ง", noir:"ไม่มีน้ำตาล ไม่มีผลไม้",
 cacao:"เซเรโมเนียลคาเคา", cacaoD:"คาเคาดิบสำหรับชงดื่ม ไม่ผ่านกระบวนการสกัดด่าง",
 pn:"แพ็กซอง Noir (ดาร์ก 100%)", pnD:"5 ซอง 50g", pv:"แพ็กซองรวมรส", pvD:"5 รส 50g", cn:"กระป๋อง Noir (ดาร์ก 100%)", cnD:"100g",
 cf:"กระป๋องแต่งรส", spice:"เครื่องเทศ", cinnamon:"อบเชย", strawberry:"สตรอว์เบอร์รี", coconut:"กะทิ",
 details:"ข้อมูลจัดส่ง", name:"ชื่อของคุณ", phone:"เบอร์โทรของคุณ", address:"ที่อยู่จัดส่ง", gift:"ส่งเป็นของขวัญให้คนอื่น",
 rname:"ชื่อผู้รับ", rphone:"เบอร์โทรผู้รับ", raddress:"ที่อยู่ผู้รับ", note:"ข้อความในการ์ด",
 summary:"รายการของคุณ", empty:"ยังไม่ได้เลือกสินค้า", subtotal:"ค่าสินค้า", delivery:"ค่าส่ง", total:"รวมทั้งหมด",
 pay:"ชำระผ่านพร้อมเพย์หรือโอนเข้าบัญชี เราจะยืนยันออเดอร์และส่งรายละเอียดการชำระเงินทาง LINE",
 send:"ส่งออเดอร์ทาง LINE", copy:"คัดลอกรายการ", copied:"คัดลอกแล้ว นำไปวางในแชต LINE ของเราได้เลย", chat:"เปิดแชต LINE ของเรา",
 help:"ถ้า LINE ไม่เปิดพร้อมรายการ ให้คัดลอกรายการ เปิดแชตของเรา แล้ววาง",
 need:"กรุณากรอก: ", items:"สินค้าอย่างน้อย 1 รายการ", flavors:"รสบาร์ของซิกเนเจอร์คอลเลกชัน",
 review:"ตรวจรายการ", item:"รายการ", itemsN:"รายการ",
 hello:"สวัสดี Noirvana ขอพรีออเดอร์ตามนี้ค่ะ/ครับ:", mGift:"ของขวัญถึง", mNote:"ข้อความในการ์ด", mFrom:"ผู้สั่ง", mTo:"จัดส่งที่", mDate:"วันจัดส่ง"}
};

const FLAVORS = [ // [code, menu name, level]
 ["12","Date & Almond",1],["11","Banana & Almond",1],["10","Mango & Mung Bean",1],["09","Longan & Almond",1],
 ["08","Peach & Almond",2],["07","Apricot & Almond",2],["06","Strawberry & Almond",2],["05","Cranberry & Almond",2],
 ["04","Blueberry & Watermelon Seed",3],["03","Fig & Almond",3],["02","Tamarind & Almond",3],["01","Noir (100% Pure Dark)",3]];
const ICONS = {
 "12":'<ellipse cx="15" cy="18" rx="6.5" ry="11" transform="rotate(28 15 18)"/><path d="M20 8l3-4M12 14c-1 3-1 6 0 9"/><path d="M38 7c4 4 7 9 6 14-1 6-11 6-12 0-1-5 2-10 6-14Z"/><path d="M38 12c1 4 1 8 0 11"/>',
 "11":'<path d="M6 6c-1 13 8 21 22 17-3 6-10 8-16 5C5 24 3 15 6 6ZM6 6V3M9 11c1 7 7 12 14 13"/><path d="M38 7c4 4 7 9 6 14-1 6-11 6-12 0-1-5 2-10 6-14Z"/><path d="M38 12c1 4 1 8 0 11"/>',
 "10":'<path d="M19 8c8 1 10 11 4 17-6 6-19 6-20-1 0-4 4-5 7-8s3-9 9-8Z"/><ellipse cx="35" cy="12" rx="4" ry="6" transform="rotate(30 35 12)"/><ellipse cx="41" cy="23" rx="4" ry="6" transform="rotate(30 41 23)"/><path d="M34 10l2 4M40 21l2 4"/>',
 "09":'<circle cx="11" cy="21" r="7.5"/><circle cx="23" cy="16" r="7.5"/><path d="M11 13.5C12 8 15 6 18 4M23 8.5C21 6 20 5 18 4M18 4V1"/><path d="M38 7c4 4 7 9 6 14-1 6-11 6-12 0-1-5 2-10 6-14Z"/><path d="M38 12c1 4 1 8 0 11"/>',
 "08":'<path d="M15 9C7 5 3 12 4 18c1 7 7 12 11 11 4 1 11-4 12-11s-4-13-12-9ZM15 9c4 5 4 13 0 20M15 9V5M16 6c3-4 8-4 10-2-2 4-7 5-10 2"/><path d="M38 7c4 4 7 9 6 14-1 6-11 6-12 0-1-5 2-10 6-14Z"/><path d="M38 12c1 4 1 8 0 11"/>',
 "07":'<ellipse cx="15" cy="18" rx="10" ry="11"/><path d="M15 7c-5 6-5 16 0 22M15 7c0-2 1-4 3-5"/><path d="M38 7c4 4 7 9 6 14-1 6-11 6-12 0-1-5 2-10 6-14Z"/><path d="M38 12c1 4 1 8 0 11"/>',
 "06":'<path d="M15 29C7 24 3 17 5 12c2-4 7-3 10-2 3-1 8-2 10 2 2 5-2 12-10 17ZM15 10V4M15 10l-7-5M15 10l7-5"/><path d="M10 16v1M20 16v1M15 19v1M12 23v1M18 23v1"/><path d="M38 7c4 4 7 9 6 14-1 6-11 6-12 0-1-5 2-10 6-14Z"/><path d="M38 12c1 4 1 8 0 11"/>',
 "05":'<circle cx="9" cy="21" r="6"/><circle cx="21" cy="22" r="6"/><circle cx="16" cy="11" r="6"/><path d="M16 5c0-2 2-3 4-4"/><path d="M38 7c4 4 7 9 6 14-1 6-11 6-12 0-1-5 2-10 6-14Z"/><path d="M38 12c1 4 1 8 0 11"/>',
 "04":'<circle cx="10" cy="11" r="8"/><circle cx="18" cy="23" r="7"/><path d="M7 9l3 1 3-1M10 10V7M15 21l3 1 3-1M18 22v-3"/><path d="M37 3c4 5 5 9 0 11-5-2-4-6 0-11ZM40 17c4 5 5 9 0 11-5-2-4-6 0-11Z"/>',
 "03":'<path d="M15 6c0 6-11 9-11 16 0 5 5 8 11 8s11-3 11-8c0-7-11-10-11-16ZM15 6l2-4M15 12c-3 5-5 9-4 16M15 12c3 5 5 9 4 16"/><path d="M38 7c4 4 7 9 6 14-1 6-11 6-12 0-1-5 2-10 6-14Z"/><path d="M38 12c1 4 1 8 0 11"/>',
 "02":'<path d="M3 9c1-5 7-5 9-1 1 3 4 3 6 4 3 0 7 1 7 5 4 2 5 8 0 10-4 2-7-1-8-4-2-2-5-1-7-4-1-2-2-3-4-4-2-1-3-3-3-6ZM4 7L2 3"/><path d="M38 7c4 4 7 9 6 14-1 6-11 6-12 0-1-5 2-10 6-14Z"/><path d="M38 12c1 4 1 8 0 11"/>',
 "01":'<g transform="translate(8 0)"><path d="M16 3c8 5 11 12 9 18-2 6-6 9-9 10-3-1-7-4-9-10-2-6 1-13 9-18ZM16 3V1M16 3v28M16 3c-5 8-5 19 0 28M16 3c5 8 5 19 0 28"/></g>',
};
const icon = c => `<svg class="ficon" viewBox="0 0 48 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[c]}</svg>`;
const PHOTOS = {top:"assets/img/pieces.jpg", journey:"assets/img/cross-section.jpg", sig:"assets/img/bars.jpg", bar:"assets/img/bars.jpg", box:"assets/img/pieces.jpg",
 pn:"assets/img/cacao-sample.jpg", pv:"assets/img/cacao-sample.jpg", cn:"assets/img/cacao-sample.jpg", cf:"assets/img/cacao-sample.jpg"};
const CANS = ["spice","cinnamon","strawberry","coconut"];

const qty = {}, sigBars = [], opened = new Set();
const $ = s => document.querySelector(s);
const t = k => S[lang()][k];
const lang = () => document.documentElement.lang === "th" ? "th" : "en";
const baht = n => "฿" + n.toLocaleString("en-US");

// every orderable line: id -> {price, label()}
const P = {
 top:{price:350,label:()=>t("top")}, journey:{price:700,label:()=>t("journey")}, sig:{price:1300,label:()=>t("sig")},
 pn:{price:250,label:()=>t("cacao")+": "+t("pn")}, pv:{price:200,label:()=>t("cacao")+": "+t("pv")}, cn:{price:450,label:()=>t("cacao")+": "+t("cn")}};
FLAVORS.forEach(([c,n])=>{
 P["bar"+c]={price:250,label:()=>`${t("bar")} #${c} ${n}`};
 P["box"+c]={price:330,label:()=>`${t("box")} #${c} ${n}`};
});
CANS.forEach(k=>P["cf_"+k]={price:350,label:()=>`${t("cacao")}: ${t("cf")}, ${t(k)}`});

const stepper = (id, caption) => `<div class="step">${caption?`<span class="cap">${caption}</span>`:""}
 <button type="button" data-id="${id}" data-d="-1" aria-label="- ${P[id].label()}">−</button>
 <output data-q="${id}">${qty[id]||0}</output>
 <button type="button" data-id="${id}" data-d="1" aria-label="+ ${P[id].label()}">+</button></div>`;
const setLine = (id, desc) => `<div class="o-set">
 <button type="button" class="thumb" data-photo="${id}" aria-label="${t("see")}: ${t(id)}"><img src="${PHOTOS[id]}" alt=""></button>
 <h3>${t(id)}</h3><p>${desc}</p><b>${baht(P[id].price)}</b>${stepper(id)}</div>`;
const dots = n => `<span class="dots" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=n?"on":""}"></i>`).join("")}</span>`;

function renderMenu(){
 $("#sets").innerHTML = setLine("top",t("topD")) + setLine("journey",t("journeyD")) + setLine("sig",t("sigD")) + `<div id="sigpick"></div>`;
 // read-only: quantities are chosen per flavor below
 $("#singles").innerHTML = [["bar","barN",250],["box","boxN",330]].map(([id,name,price])=>`<div class="single">
   <button type="button" class="thumb" data-photo="${id}" data-name="${name}" aria-label="${t("see")}: ${t(name)}"><img src="${PHOTOS[id]}" alt=""></button>
   <div><h3>${t(name)}</h3><b>${baht(price)}</b></div></div>`).join("");
 $("#flavors").innerHTML = [1,2,3].map(l=>`<div class="level"><h3>${t("l"+l)} ${dots(l)}</h3>` +
   FLAVORS.filter(f=>f[2]===l).map(([c,n])=>`<details class="flavor" data-c="${c}" ${opened.has(c)?"open":""}>
     <summary><span class="code">${c}</span>${icon(c)}<span class="fname">${n}${c==="01"?`<small>${t("noir")}</small>`:""}<em data-picked="${c}"></em></span><span class="caret" aria-hidden="true"></span></summary>
     <div class="pair">${stepper("bar"+c,t("bar")+" ฿250")}${stepper("box"+c,t("box")+" ฿330")}</div></details>`).join("") + `</div>`).join("");
 $("#cacao").innerHTML = setLine("pn",t("pnD")) + setLine("pv",t("pvD")) + setLine("cn",t("cnD")) +
   `<div class="can-row"><button type="button" class="thumb" data-photo="cf" aria-label="${t("see")}: ${t("cf")}"><img src="${PHOTOS.cf}" alt=""></button><details class="flavor cans" data-c="cans" ${opened.has("cans")?"open":""}>
     <summary><span class="fname"><strong>${t("cf")}</strong><small>100g · ฿350</small><em data-picked="cans"></em></span><span class="caret" aria-hidden="true"></span></summary>
     <div class="cans-list">${CANS.map(k=>`<div class="o-item slim"><div><h3>${t(k)}</h3></div>${stepper("cf_"+k)}</div>`).join("")}</div></details></div>`;
 renderSig();
}
function renderSig(){
 const n = qty.sig||0; sigBars.length = n*3;
 $("#sigpick").innerHTML = Array.from({length:n*3},(_,i)=>`<label class="field">${n>1?`${t("set")} ${Math.floor(i/3)+1} · `:""}${t("pick")} ${i%3+1}
   <select data-sig="${i}"><option value="">${t("choose")}</option>${FLAVORS.map(([c,name])=>`<option value="${c}" ${sigBars[i]===c?"selected":""}>${c} ${name}</option>`).join("")}</select></label>`).join("");
}

const chosen = () => Object.keys(P).filter(id=>qty[id]>0);
const subtotal = () => chosen().reduce((s,id)=>s+P[id].price*qty[id],0);
const count = () => chosen().reduce((s,id)=>s+qty[id],0);

// next delivery Sunday, Bangkok time: orders Mon–Fri arrive that Sunday, weekend orders the Sunday after next
function deliveryDate(){
 const d = new Date(Date.now()+7*3600e3), day = d.getUTCDay();
 const add = day===0 ? 7 : day===6 ? 8 : 7-day;
 d.setUTCDate(d.getUTCDate()+add);
 return d.toLocaleDateString(lang()==="th"?"th-TH":"en-GB",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"});
}

function renderSummary(){
 const ids = chosen(), sub = subtotal(), n = count();
 $("#summary").innerHTML = ids.length ? ids.map(id=>`<li><span>${qty[id]} × ${P[id].label()}</span><span>${baht(P[id].price*qty[id])}</span></li>`).join("") +
   `<li class="sub"><span>${t("subtotal")}</span><span>${baht(sub)}</span></li><li><span>${t("delivery")}</span><span>${baht(DELIVERY)}</span></li>
    <li class="total"><span>${t("total")}</span><span>${baht(sub+DELIVERY)}</span></li>` : `<li>${t("empty")}</li>`;
 // a closed flavor still shows what was chosen in it
 FLAVORS.forEach(([c])=>{ $(`[data-picked="${c}"]`).textContent = ["bar","box"].filter(k=>qty[k+c]>0).map(k=>`${t(k)} × ${qty[k+c]}`).join(" · "); });
 $('[data-picked="cans"]').textContent = CANS.filter(k=>qty["cf_"+k]>0).map(k=>`${t(k)} × ${qty["cf_"+k]}`).join(" · ");
 $("#bar").hidden = !n;
 $("#barText").textContent = `${n} ${n===1?t("item"):t("itemsN")} · ${baht(sub+DELIVERY)}`;
 $("#date").textContent = t("next") + deliveryDate();
}

const val = id => $("#"+id).value.trim();
function message(){
 const gift = $("#gift").checked, out = [t("hello"), ""];
 chosen().forEach(id=>{
  out.push(`• ${qty[id]} × ${P[id].label()} ${baht(P[id].price*qty[id])}`);
  if(id==="sig") for(let i=0;i<sigBars.length;i+=3)
   out.push("   " + sigBars.slice(i,i+3).map(c=>`#${c} ${FLAVORS.find(f=>f[0]===c)[1]}`).join(", "));
 });
 out.push("", `${t("delivery")}: ${baht(DELIVERY)}`, `${t("total")}: ${baht(subtotal()+DELIVERY)}`, `${t("mDate")}: ${deliveryDate()}`, "");
 out.push(`${t("mFrom")}: ${val("name")}, ${val("phone")}`);
 if(gift){
  out.push(`${t("mGift")}: ${val("rname")}, ${val("rphone")}`, `${t("mTo")}: ${val("raddress")}`);
  if(val("note")) out.push(`${t("mNote")}: ${val("note")}`);
 } else out.push(`${t("mTo")}: ${val("address")}`);
 return out.join("\n");
}
function missing(){
 const gift = $("#gift").checked, m = [];
 if(!count()) m.push(t("items"));
 if(sigBars.length && [...sigBars].some(c=>!c)) m.push(t("flavors"));
 (gift?["name","phone","rname","rphone","raddress"]:["name","phone","address"]).forEach(id=>{ if(!val(id)) m.push(t(id)); });
 return m;
}
function check(){
 const m = missing();
 $("#status").textContent = m.length ? t("need") + m.join(", ") : "";
 return !m.length;
}

function renderStatic(){ document.querySelectorAll("[data-o]").forEach(el => el.textContent = t(el.dataset.o)); }
function renderAll(){ renderStatic(); renderMenu(); renderSummary(); $("#status").textContent=""; }

document.addEventListener("toggle", e=>{ const c = e.target.dataset && e.target.dataset.c; if(c) opened[e.target.open?"add":"delete"](c); }, true);
document.addEventListener("click", e=>{
 const b = e.target.closest("[data-d]"); if(!b) return;
 const id = b.dataset.id; qty[id] = Math.min(20, Math.max(0,(qty[id]||0)+Number(b.dataset.d)));
 document.querySelector(`[data-q="${id}"]`).textContent = qty[id];
 if(id==="sig") renderSig();
 $("#status").textContent=""; renderSummary();
});
document.addEventListener("change", e=>{ if(e.target.dataset.sig!=null) sigBars[e.target.dataset.sig] = e.target.value; });
document.addEventListener("click", e=>{
 const b = e.target.closest("[data-photo]"); if(!b) return;
 const id = b.dataset.photo, name = t(b.dataset.name || id); $("#photoImg").src = PHOTOS[id]; $("#photoImg").alt = name; $("#photoName").textContent = name; $("#photo").showModal();
});
$("#photo").addEventListener("click", e=>{ if(e.target.id==="photo" || e.target.id==="photoClose") $("#photo").close(); });
$("#gift").addEventListener("change", e=>{ $("#giftFields").hidden = !e.target.checked; $("#ownAddress").hidden = e.target.checked; });
$("#send").addEventListener("click", ()=>{ if(check()) location.href = `https://line.me/R/oaMessage/${encodeURIComponent(LINE_ID)}/?${encodeURIComponent(message())}`; });
$("#copy").addEventListener("click", async ()=>{
 if(!check()) return;
 const text = message();
 try{ await navigator.clipboard.writeText(text); $("#status").textContent = t("copied"); }
 catch(e){ const a=$("#fallback"); a.hidden=false; a.value=text; a.select(); }
});
$("#chat").href = `https://line.me/R/ti/p/${encodeURIComponent(LINE_ID)}`;
$("#review").addEventListener("click", ()=>$("#checkout").scrollIntoView());
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", renderAll));
renderAll();
})();
