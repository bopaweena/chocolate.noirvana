/* Noirvana — order page. Menu, prices and copy live here. Orders are sent as a LINE message; nothing is stored. */
(function(){
const LINE_ID = "@028lpadi";           // used in links only, never shown to customers
const DELIVERY = 100;

const S = {
en:{
 eyebrow:"Pre-order", title:"Order our chocolate", lead:"Choose what you like, then send your order to us on LINE.",
 s1:"Order by Friday midnight", s2:"We make it on Saturday", s3:"Delivered on Sunday", next:"Next delivery: ",
 area:"Bangkok and nearby only. Motorbike delivery ฿100.",
 sets:"Gift box sets", top:"Noirvana Top Picks", topD:"6 pieces, 66g. Our 6 best-selling flavors.",
 journey:"Taste Journey", journeyD:"12 pieces, 132g. All 12 flavors.",
 sig:"Signature Collection", sigD:"3 chocolate bars, 1 Top Picks box and 1 Variety cacao pack.", pick:"Choose bar", set:"Set", choose:"Choose a flavor",
 single:"Choose your flavor", singleD:"Bar 50g ฿250 · Box of 6 pieces, 66g ฿330", bar:"Bar", box:"Box",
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
 sets:"กล่องรวมรส", top:"กล่องรวมรสยอดนิยม", topD:"6 ชิ้น 66g รสขายดี 6 รส",
 journey:"กล่องการเดินทางของรสชาติ", journeyD:"12 ชิ้น 132g ครบทั้ง 12 รส",
 sig:"ซิกเนเจอร์คอลเลกชัน", sigD:"ช็อกโกแลตบาร์ 3 แท่ง กล่องรสยอดนิยม 1 กล่อง และคาเคาแพ็กรวมรส 1 แพ็ก", pick:"เลือกแท่งที่", set:"ชุดที่", choose:"เลือกรสชาติ",
 single:"เลือกรสชาติของคุณ", singleD:"บาร์ 50g ฿250 · กล่อง 6 ชิ้น 66g ฿330", bar:"บาร์", box:"กล่อง",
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
const CANS = ["spice","cinnamon","strawberry","coconut"];

const qty = {}, sigBars = [];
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
const line = (id, name, desc) => `<div class="o-item"><div><h3>${name}</h3>${desc?`<p>${desc}</p>`:""}<b>${baht(P[id].price)}</b></div>${stepper(id)}</div>`;
const dots = n => `<span class="dots" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=n?"on":""}"></i>`).join("")}</span>`;

function renderMenu(){
 $("#sets").innerHTML = line("top",t("top"),t("topD")) + line("journey",t("journey"),t("journeyD")) + line("sig",t("sig"),t("sigD")) + `<div id="sigpick"></div>`;
 $("#flavors").innerHTML = [1,2,3].map(l=>`<div class="level"><h3>${t("l"+l)} ${dots(l)}</h3>` +
   FLAVORS.filter(f=>f[2]===l).map(([c,n])=>`<div class="flavor"><p><span class="code">${c}</span>${n}${c==="01"?`<small>${t("noir")}</small>`:""}</p>
     <div class="pair">${stepper("bar"+c,t("bar")+" ฿250")}${stepper("box"+c,t("box")+" ฿330")}</div></div>`).join("") + `</div>`).join("");
 $("#cacao").innerHTML = line("pn",t("pn"),t("pnD")) + line("pv",t("pv"),t("pvD")) + line("cn",t("cn"),t("cnD")) +
   `<div class="level"><h3>${t("cf")} · 100g · ฿350</h3>${CANS.map(k=>`<div class="o-item slim"><div><h3>${t(k)}</h3></div>${stepper("cf_"+k)}</div>`).join("")}</div>`;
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

document.addEventListener("click", e=>{
 const b = e.target.closest("[data-d]"); if(!b) return;
 const id = b.dataset.id; qty[id] = Math.min(20, Math.max(0,(qty[id]||0)+Number(b.dataset.d)));
 document.querySelector(`[data-q="${id}"]`).textContent = qty[id];
 if(id==="sig") renderSig();
 $("#status").textContent=""; renderSummary();
});
document.addEventListener("change", e=>{ if(e.target.dataset.sig!=null) sigBars[e.target.dataset.sig] = e.target.value; });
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
