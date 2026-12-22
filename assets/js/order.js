/* Noirvana — order page. Menu, prices and copy live here. Orders are sent as a LINE message.
   The unfinished order is kept in this browser tab only (sessionStorage), so a refresh doesn't lose it. */
(function(){
const LINE_ID = "@028lpadi";           // used in links only, never shown to customers
const DELIVERY = 100;

const S = {
en:{
 eyebrow:"Shop", title:"Order our chocolate", lead:"Choose what you like, then send your order to us on LINE.",
 s1:"Order by Friday midnight", s2:"We make it on Saturday", s3:"Delivered on Sunday", next:"Next delivery: ",
 area:"Bangkok and nearby only.",
 sets:"Gift box sets", setsD:"A curation of products and flavors we'd like you to try.", singleD:"100% bean-to-bar craft chocolate. No additives. Natural sweetness from dried fruits.", top:"Top Picks", topD:"6 pieces, 66g\nOur 6 best-selling flavors.",
 journey:"Taste Journey", journeyD:"12 pieces, 132g\nAll 12 flavors.",
 sig:"Signature Collection", sigD:"3x chocolate bars with flavors of your choice, 1x top picks gift box set, and 1x ceremonial cacao variety pack", sigPick:"Choose 3 flavors", sigHint:"For the 3 chocolate bars in your set", chosenN:"of 3 chosen", cancel:"Cancel", edit:"Change", yourBars:"Your 3 bars", set:"Set", flav:"Choose from flavors", done:"Done", add:"Add", added:"Added to cart", sel:"Select flavor",
 single:"Single-flavor bars & boxes", chooseT:"Choose your flavor", barN:"Bar, 50g", boxN:"Box of 6, 66g", bar:"Bar", box:"Box", barD:"50g", boxD:"6 pieces, 66g",
 l1:"Sweet & easy", l2:"Fruity & balanced", l3:"Dark & intense", scale:"Sweetest first, darkest last. Sweetness comes from dried fruit.", noir:"No sugar, no fruit",
 cacao:"Ceremonial cacao", cacaoD:"Unalkalized raw cacao for drinking.",
 pack:"Ceremonial Cacao - Pack", packD:"5 packets, 50g", can:"Ceremonial Cacao - Can", canD:"100g",
 noirN:"Noir", variety:"Variety", pure:"100% pure dark", five:"5 flavors", spice:"Spice", cinnamon:"Cinnamon", strawberry:"Strawberry", coconut:"Coconut Milk",
 details:"Delivery details", name:"Your name", phone:"Your phone number", address:"Delivery address", gift:"This is a gift for someone else",
 rname:"Recipient's name", rphone:"Recipient's phone number", raddress:"Recipient's address", note:"Message for the note card",
 summary:"Your order", empty:"Nothing chosen yet.", subtotal:"Chocolate and cacao", delivery:"Delivery", total:"Total",
 pay:"Payment by PromptPay or bank transfer. We confirm your order on LINE and send the payment details.",
 send:"Send order on LINE", copy:"Copy order", copied:"Copied. Paste it into our LINE chat.", chat:"Open our LINE chat",
 help:"LINE did not open with your order? Copy it, open our chat and paste it.",
 need:"Please fill in: ",
 incl:"includes delivery", errFill:"Please fill this in", errPhone:"Please enter a full phone number, e.g. 081 234 5678", errItems:"Please choose at least one item first",
 review:"Review order", item:"item", itemsN:"items",
 hello:"Hello Noirvana, I would like to pre-order:", mGift:"GIFT to", mNote:"Note card", mFrom:"Ordered by", mTo:"Deliver to", mDate:"Delivery"},
th:{
 eyebrow:"ร้านค้า", title:"สั่งช็อกโกแลตของเรา", lead:"เลือกสินค้าที่ชอบ แล้วส่งรายการสั่งซื้อให้เราทาง LINE",
 s1:"สั่งภายในวันศุกร์ เที่ยงคืน", s2:"เราทำในวันเสาร์", s3:"จัดส่งวันอาทิตย์", next:"รอบส่งถัดไป: ",
 area:"ส่งเฉพาะกรุงเทพฯ และปริมณฑล",
 sets:"กล่องรวมรส", setsD:"สินค้าและรสชาติที่เราคัดสรรมาเชิญชวนให้ลอง", singleD:"ดาร์กช็อกโกแลตแฮนด์คราฟต์ 100% ไร้น้ำตาลทราย ความหวานธรรมชาติจากผลไม้", top:"กล่องรวมรสยอดนิยม", topD:"6 ชิ้น 66g\nรสขายดี 6 รส",
 journey:"กล่องการเดินทางของรสชาติ", journeyD:"12 ชิ้น 132g\nครบทั้ง 12 รส",
 sig:"ซิกเนเจอร์คอลเลกชัน", sigD:"ช็อกโกแลตบาร์ 3 แท่ง เลือกรสได้ กล่องรสยอดนิยม 1 กล่อง และคาเคาแพ็กรวมรส 1 แพ็ก", sigPick:"เลือก 3 รส", sigHint:"สำหรับช็อกโกแลตบาร์ 3 แท่งในชุด", chosenN:"จาก 3 รส", cancel:"ยกเลิก", edit:"เปลี่ยนรส", yourBars:"บาร์ 3 แท่งของคุณ", set:"ชุดที่", flav:"เลือกจากรสชาติ", done:"เสร็จแล้ว", add:"เพิ่ม", added:"เพิ่มลงตะกร้าแล้ว", sel:"เลือกรส",
 single:"บาร์และกล่องรสเดียว", chooseT:"เลือกรสชาติของคุณ", barN:"บาร์ 50g", boxN:"กล่อง 6 ชิ้น 66g", bar:"บาร์", box:"กล่อง", barD:"50g", boxD:"6 ชิ้น 66g",
 l1:"ทานง่าย หวานฉ่ำ", l2:"เปรี้ยวอมหวานนุ่มนวล", l3:"เข้มข้น", scale:"เรียงจากหวานที่สุดไปเข้มที่สุด ความหวานมาจากผลไม้อบแห้ง", noir:"ไม่มีน้ำตาล ไม่มีผลไม้",
 cacao:"เซเรโมเนียลคาเคา", cacaoD:"คาเคาดิบสำหรับชงดื่ม ไม่ผ่านกระบวนการสกัดด่าง",
 pack:"เซเรโมเนียลคาเคา - แพ็กซอง", packD:"5 ซอง 50g", can:"เซเรโมเนียลคาเคา - กระป๋อง", canD:"100g",
 noirN:"Noir", variety:"รวมรส", pure:"ดาร์กแท้ 100%", five:"5 รส", spice:"เครื่องเทศ", cinnamon:"อบเชย", strawberry:"สตรอว์เบอร์รี", coconut:"กะทิ",
 details:"ข้อมูลจัดส่ง", name:"ชื่อของคุณ", phone:"เบอร์โทรของคุณ", address:"ที่อยู่จัดส่ง", gift:"ส่งเป็นของขวัญให้คนอื่น",
 rname:"ชื่อผู้รับ", rphone:"เบอร์โทรผู้รับ", raddress:"ที่อยู่ผู้รับ", note:"ข้อความในการ์ด",
 summary:"รายการของคุณ", empty:"ยังไม่ได้เลือกสินค้า", subtotal:"ค่าสินค้า", delivery:"ค่าส่ง", total:"รวมทั้งหมด",
 pay:"ชำระผ่านพร้อมเพย์หรือโอนเข้าบัญชี เราจะยืนยันออเดอร์และส่งรายละเอียดการชำระเงินทาง LINE",
 send:"ส่งออเดอร์ทาง LINE", copy:"คัดลอกรายการ", copied:"คัดลอกแล้ว นำไปวางในแชต LINE ของเราได้เลย", chat:"เปิดแชต LINE ของเรา",
 help:"ถ้า LINE ไม่เปิดพร้อมรายการ ให้คัดลอกรายการ เปิดแชตของเรา แล้ววาง",
 need:"กรุณากรอก: ",
 incl:"รวมค่าส่งแล้ว", errFill:"กรุณากรอกช่องนี้", errPhone:"กรุณากรอกเบอร์โทรให้ครบ เช่น 081 234 5678", errItems:"กรุณาเลือกสินค้าอย่างน้อย 1 รายการก่อน",
 review:"ตรวจรายการ", item:"รายการ", itemsN:"รายการ",
 hello:"สวัสดี Noirvana ขอพรีออเดอร์ตามนี้ค่ะ/ครับ:", mGift:"ของขวัญถึง", mNote:"ข้อความในการ์ด", mFrom:"ผู้สั่ง", mTo:"จัดส่งที่", mDate:"วันจัดส่ง"}
};

// Numbers match the printed sheet in the 12-flavor Taste Journey box (assets/img/journey-box.jpg).
const FLAVORS = [ // [number, English name, level, Thai name]
 ["12","Date & Almond",1,"อินทผลัมและอัลมอนด์"],["11","Banana & Almond",1,"กล้วยและอัลมอนด์"],
 ["10","Mango & Mung Bean",1,"มะม่วงและถั่วเขียว"],["09","Longan & Almond",1,"ลำไยและอัลมอนด์"],
 ["08","Peach & Almond",2,"พีชและอัลมอนด์"],["07","Strawberry & Almond",2,"สตรอว์เบอร์รีและอัลมอนด์"],
 ["06","Cranberry & Almond",2,"แครนเบอร์รีและอัลมอนด์"],["05","Blueberry & Watermelon Seed",2,"บลูเบอร์รีและเมล็ดแตงโม"],
 ["04","Apricot & Almond",3,"แอปริคอตและอัลมอนด์"],["03","Fig & Almond",3,"มะเดื่อฝรั่งและอัลมอนด์"],
 ["02","Tamarind & Almond",3,"มะขามและอัลมอนด์"],["01","Noir (100% Pure Dark)",3,"Noir (ดาร์กแท้ 100%)"]];
const TOP_PICKS = ["12","10","08","07","06","05"];   // what is inside the Top Picks box
const flavorName = c => FLAVORS.find(f=>f[0]===c)[lang()==="th" ? 3 : 1];
const PHOTOS = {top:"assets/img/top-picks.jpg", journey:"assets/img/journey-box.jpg", sig:"assets/img/signature.jpg", bar:"assets/img/bars.jpg", box:"assets/img/pieces.jpg",
 pack:"assets/img/cacao-pack.jpg", can:"assets/img/cacao-can.jpg"};
const CANS = ["spice","cinnamon","strawberry","coconut"];
// cacao cards: each opens a popup listing its choices
const CACAO = {pack:["pn","pv"], can:["cn",...CANS.map(k=>"cf_"+k)]};

const qty = {}, sigBars = [];
let openId = null, openTimer;   // item whose button is expanded into − count +
let picking = null;   // which flavor popup is open: "bar", "box", "pack", "can", "top" or "journey" (plain lists), or "sig" (tick 3 flavors)
let ticked = [], sigSet = 0;   // Signature popup: flavors ticked so far, and which set they are for
const $ = s => document.querySelector(s);
const t = k => S[lang()][k];
const lang = () => document.documentElement.lang === "th" ? "th" : "en";
const baht = n => "฿" + n.toLocaleString("en-US");

// every orderable line: id -> {price, label()}
const P = {
 top:{price:350,label:()=>t("top")}, journey:{price:700,label:()=>t("journey")}, sig:{price:1300,label:()=>t("sig")},
 pn:{price:250,label:()=>t("pack")+", "+t("noirN")}, pv:{price:200,label:()=>t("pack")+", "+t("variety")}, cn:{price:450,label:()=>t("can")+", "+t("noirN")}};
FLAVORS.forEach(([c])=>{
 P["bar"+c]={price:250,label:()=>`${t("bar")} #${c} ${flavorName(c)}`};
 P["box"+c]={price:330,label:()=>`${t("box")} #${c} ${flavorName(c)}`};
});
CANS.forEach(k=>P["cf_"+k]={price:350,label:()=>`${t("can")}, ${t(k)}`});

const stepper = id => `<div class="step">
 <button type="button" data-id="${id}" data-d="-1" aria-label="- ${P[id].label()}">−</button>
 <output data-q="${id}">${qty[id]||0}</output>
 <button type="button" data-id="${id}" data-d="1" aria-label="+ ${P[id].label()}">+</button></div>`;
// round button on the photo: adds one item, or opens the flavor popup for a group
const groupIds = g => CACAO[g] || FLAVORS.map(f=>g+f[0]);
const media = (id, name=id, attr=`data-add="${id}"`) => `<div class="media">
 <div class="thumb"><img src="${PHOTOS[id]}" alt="${t(name)}"></div>
 <div class="slot" ${attr} data-name="${name}"></div></div>`;
// Top Picks and Taste Journey: the second description line opens the flavor list
const setLine = (id, desc, cls="") => `<div class="card ${cls}">${media(id)}
 <h3>${t(id)}</h3><p>${desc}</p><b>${baht(P[id].price)}</b></div>`;
const dots = n => `<span class="dots" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=n?"on":""}"></i>`).join("")}</span>`;

const flavorLink = id => { const [size, line] = t(id+"D").split("\n"); return `${size}\n<button type="button" class="see" data-open="${id}" aria-haspopup="dialog">${line}</button>`; };

function renderMenu(){
 $("#sets").innerHTML = setLine("top",flavorLink("top")) + setLine("journey",flavorLink("journey")) + setLine("sig",t("sigD"),"wide") + `<div id="sigpick"></div>`;
 $("#singles").innerHTML = [["bar","barN",250],["box","boxN",330]].map(([id,name,price])=>`<div class="card">${media(id,name,`data-pick="${id}" aria-haspopup="dialog"`)}
   <h3>${t(id)}</h3><p>${t(id+"D")}</p><b>${baht(price)}</b></div>`).join("");
 $("#cacao").innerHTML = Object.entries(CACAO).map(([g,ids])=>{
   const prices = ids.map(id=>P[id].price), lo = Math.min(...prices), hi = Math.max(...prices);
   return `<div class="card">${media(g,g,`data-pick="${g}" aria-haspopup="dialog"`)}<h3>${t(g)}</h3><p>${t(g+"D")}</p><b>${baht(lo)}-${hi.toLocaleString("en-US")}</b></div>`;
 }).join("");
 if(picking) renderPick();
 renderSig();
}
const cacaoName = id => id==="pv" ? t("variety") : id.startsWith("cf_") ? t(id.slice(3)) : t("noirN");
const cacaoNote = id => (id==="pv" ? t("five")+" · " : id.startsWith("cf_") ? "" : t("pure")+" · ") + baht(P[id].price);
function renderPick(){
 const g = picking, cacao = CACAO[g];
 $("#pickCancel").hidden = $("#pickCount").hidden = g!=="sig";
 $("#pickClose").disabled = false;
 // flavors under their three taste headings; row() draws one flavor
 const levels = row => [1,2,3].map(l=>`<div class="level"><h3>${t("l"+l)} ${dots(l)}</h3>${FLAVORS.filter(f=>f[2]===l).map(([c])=>row(c)).join("")}</div>`).join("");
 const flavorText = c => `<span class="code">${c}</span><span class="fname">${flavorName(c)}${c==="01"?`<small>${t("noir")}</small>`:""}</span>`;
 if(g==="top" || g==="journey"){
  $("#pickTitle").textContent = t(g);
  $("#pickHint").textContent = t(g+"D").replace("\n"," · ");
  $("#pickList").innerHTML = g==="journey" ? levels(c=>`<div class="row">${flavorText(c)}</div>`)
   : `<ul class="inside">${TOP_PICKS.map(c=>`<li>${flavorName(c)}</li>`).join("")}</ul>`;
  return;
 }
 if(g==="sig"){
  $("#pickTitle").textContent = t("sigPick");
  $("#pickHint").textContent = t("sigHint");
  $("#pickList").innerHTML = levels(c=>`<label class="row tick"><input type="checkbox" data-tick="${c}" ${ticked.includes(c)?"checked":""}>${flavorText(c)}</label>`);
  renderTicks();
  return;
 }
 $("#pickTitle").textContent = cacao ? t("flav") : `${t(g==="bar"?"barN":"boxN")} · ${baht(g==="bar"?250:330)}`;
 $("#pickHint").textContent = cacao ? `${t(g)} · ${t(g+"D")}` : t("scale");
 $("#pickList").innerHTML = cacao
  ? cacao.map(id=>`<div class="row"><span class="fname">${cacaoName(id)}<small>${cacaoNote(id)}</small></span>${stepper(id)}</div>`).join("")
  : levels(c=>`<div class="row">${flavorText(c)}${stepper(g+c)}</div>`);
}
// Done works at exactly 3; with 3 ticked the others wait until one is unticked
function renderTicks(){
 const full = ticked.length===3;
 document.querySelectorAll("[data-tick]").forEach(el=>{ el.disabled = full && !el.checked; });
 $("#pickCount").textContent = lang()==="th" ? `เลือกแล้ว ${ticked.length} ${t("chosenN")}` : `${ticked.length} ${t("chosenN")}`;
 $("#pickClose").disabled = !full;
}
// set: which Signature set to choose for; one past the last means a new set, added only on Done
function openSig(set){
 if(set>=20) return;
 sigSet = set; ticked = sigBars.slice(set*3, set*3+3); openPick("sig");
}
function openPick(g){ expand(null); picking = g; renderPick(); $("#pick").showModal(); $("#pick").scrollTop = 0; }
function saveSig(){
 const isNew = sigSet*3 >= sigBars.length;
 sigBars.splice(sigSet*3, 3, ...FLAVORS.map(f=>f[0]).filter(c=>ticked.includes(c)));
 qty.sig = sigBars.length/3;
 renderSig(); renderSummary(); save(); $("#status").textContent = "";
 if(isNew) toast(`${t("added")}: 1 × ${P.sig.label()}`);
}
// shopping cart with a plus inside: a plain plus on a photo can look like "zoom in"
const CART = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 3h3l2.7 12.5h11.6L21.5 7M13 4v7M9.5 7.5h7"/><circle cx="9" cy="20" r="1.3" fill="currentColor"/><circle cx="17" cy="20" r="1.3" fill="currentColor"/></svg>`;
function renderFabs(){
 document.querySelectorAll(".slot").forEach(slot=>{
  const g = slot.dataset.pick, id = slot.dataset.add, name = t(slot.dataset.name);
  const n = g ? groupIds(g).reduce((s,k)=>s+(qty[k]||0),0) : (qty[id]||0);
  const label = `${t("add")}: ${name}${n?` (${n})`:""}`;
  const html = !g && openId===id && n ? stepper(id)
   : `<button type="button" class="fab${n?" has":""}" ${g?`data-open="${g}" aria-haspopup="dialog"`:`data-fab="${id}"`} aria-label="${label}">${n||CART}</button>`;
  // only redraw what changed, so other buttons don't animate again
  if(slot.dataset.html !== html){ slot.innerHTML = html; slot.dataset.html = html; }
  else if(slot.querySelector("output")) slot.querySelector("output").textContent = n;
 });
}
// the expanded stepper closes by itself after a few seconds without a tap
function expand(id){
 openId = id; clearTimeout(openTimer);
 if(id) openTimer = setTimeout(()=>expand(null), 4000);
 renderFabs();
}
let toastTimer;
function toast(text){
 const el = $("#toast"); el.textContent = text; el.classList.add("show");
 clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.remove("show"), 2200);
}
const sigNames = set => sigBars.slice(set*3, set*3+3).map(flavorName).join(", ");
function renderSig(){
 const n = qty.sig||0; sigBars.length = n*3;
 $("#sigpick").innerHTML = Array.from({length:n},(_,i)=>`<div class="sigset"><p><b>${n>1?`${t("set")} ${i+1}`:t("yourBars")}</b>${sigNames(i)}</p>
   <button type="button" class="see" data-edit="${i}" aria-haspopup="dialog" aria-label="${t("edit")}${n>1?` ${t("set")} ${i+1}`:""}">${t("edit")}</button></div>`).join("");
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
 $("#summary").innerHTML = ids.length ? ids.map(id=>`<li class="line"><span>${P[id].label()}${id==="sig"?Array.from({length:qty.sig},(_,i)=>`<small>${qty.sig>1?i+1+". ":""}${sigNames(i)}</small>`).join(""):""}</span>${stepper(id)}<span>${baht(P[id].price*qty[id])}</span></li>`).join("") +
   `<li class="sub"><span>${t("subtotal")}</span><span>${baht(sub)}</span></li><li><span>${t("delivery")}</span><span>${baht(DELIVERY)}</span></li>
    <li class="total"><span>${t("total")}</span><span>${baht(sub+DELIVERY)}</span></li>` : `<li>${t("empty")}</li>`;
 renderFabs();
 $("#bar").hidden = !n;
 $("#barText").innerHTML = `${n} ${n===1?t("item"):t("itemsN")} · ${baht(sub+DELIVERY)}<small>${t("incl")}</small>`;
 $("#date").textContent = t("next") + deliveryDate();
}

const val = id => $("#"+id).value.trim();
function message(){
 const gift = $("#gift").checked, out = [t("hello"), ""];
 chosen().forEach(id=>{
  out.push(`• ${qty[id]} × ${P[id].label()} ${baht(P[id].price*qty[id])}`);
  if(id==="sig") for(let i=0;i<sigBars.length;i+=3)
   out.push("   " + sigBars.slice(i,i+3).map(c=>`#${c} ${flavorName(c)}`).join(", "));
 });
 out.push("", `${t("delivery")}: ${baht(DELIVERY)}`, `${t("total")}: ${baht(subtotal()+DELIVERY)}`, `${t("mDate")}: ${deliveryDate()}`, "");
 out.push(`${t("mFrom")}: ${val("name")}, ${val("phone")}`);
 if(gift){
  out.push(`${t("mGift")}: ${val("rname")}, ${val("rphone")}`, `${t("mTo")}: ${val("raddress")}`);
  if(val("note")) out.push(`${t("mNote")}: ${val("note")}`);
 } else out.push(`${t("mTo")}: ${val("address")}`);
 return out.join("\n");
}
const phoneOk = v => /^(0\d{8,9}|\+?[1-9]\d{8,14})$/.test(v.replace(/[๐-๙]/g,c=>c.charCodeAt(0)-3664).replace(/[\s().-]/g,""));
// every problem, in page order: [form field, message beside it, name in the summary line]
function problems(){
 const out = [];
 ($("#gift").checked?["name","phone","rname","rphone","raddress"]:["name","phone","address"]).forEach(id=>{
  if(!val(id)) out.push([$("#"+id), t("errFill"), t(id)]);
  else if(id.endsWith("phone") && !phoneOk(val(id))) out.push([$("#"+id), t("errPhone"), t(id)]);
 });
 return out;
}
function clearError(el){
 if(!el.hasAttribute("aria-invalid")) return;
 el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby");
 el.closest(".field").nextElementSibling.remove();
}
function clearErrors(){ document.querySelectorAll("[aria-invalid]").forEach(clearError); $("#status").textContent=""; }
function check(){
 clearErrors();
 if(!count()){
  $("#status").textContent = t("errItems"); toast(t("errItems"));
  $("#sets").closest("section").scrollIntoView(); $("#sets .fab").focus({preventScroll:true});
  return false;
 }
 const bad = problems();
 bad.forEach(([el,msg],i)=>{
  el.setAttribute("aria-invalid","true"); el.setAttribute("aria-describedby","err"+i);
  el.closest(".field").insertAdjacentHTML("afterend",`<p class="err" id="err${i}">${msg}</p>`);
 });
 if(!bad.length) return true;
 $("#status").textContent = t("need") + [...new Set(bad.map(b=>b[2]))].join(", ");
 bad[0][0].focus({preventScroll:true}); bad[0][0].closest(".field").scrollIntoView({block:"center"});
 return false;
}

// keep the unfinished order through a refresh; the browser drops it when the tab is closed
const FIELDS = ["name","phone","address","rname","rphone","raddress","note"], SAVE = "nv-order";
function save(){
 try{ sessionStorage.setItem(SAVE, JSON.stringify({qty, sigBars, gift:$("#gift").checked, fields:Object.fromEntries(FIELDS.map(id=>[id,$("#"+id).value]))})); }catch(e){}
}
function restore(){
 try{
  const o = JSON.parse(sessionStorage.getItem(SAVE)); if(!o) return;
  Object.keys(P).forEach(id=>{ const n = Math.floor(o.qty[id]); if(n>0) qty[id] = Math.min(20,n); });
  // only whole sets of 3 known flavors count
  for(let i=0;i<o.sigBars.length && i<60;i+=3){ const set = o.sigBars.slice(i,i+3); if(set.length===3 && set.every(c=>FLAVORS.some(f=>f[0]===c))) sigBars.push(...set); }
  qty.sig = sigBars.length/3;
  FIELDS.forEach(id=>{ $("#"+id).value = o.fields[id]||""; });
  $("#gift").checked = !!o.gift;
 }catch(e){}
}
function showGift(){ const g = $("#gift").checked; $("#giftFields").hidden = !g; $("#ownAddress").hidden = g; }

function renderStatic(){ document.querySelectorAll("[data-o]").forEach(el => el.textContent = t(el.dataset.o)); }
function renderAll(){ clearErrors(); renderStatic(); renderMenu(); renderSummary(); }

function change(id, d){
 const before = qty[id]||0;
 qty[id] = Math.min(20, Math.max(0, before+d));
 document.querySelectorAll(`[data-q="${id}"]`).forEach(o => o.textContent = qty[id]);
 if(id==="sig") renderSig();
 $("#status").textContent=""; renderSummary(); save();
 return qty[id] !== before;
}
document.addEventListener("click", e=>{
 const step = e.target.closest("[data-d]");
 if(step){
  const {id, d} = step.dataset, inSummary = !!step.closest("#summary"), slot = step.closest(".slot");
  if(id==="sig" && d==="1"){ openSig(qty.sig||0); return; }
  change(id, Number(d));
  if(slot) expand(qty[id] ? id : null);
  // redrawn parts: put keyboard focus back on the same button
  const back = inSummary ? document.querySelector(`#summary [data-id="${id}"][data-d="${d}"]`)
   : slot ? (slot.querySelector(`[data-d="${d}"]`) || slot.querySelector(".fab")) : null;
  back?.focus({preventScroll:true});
  return;
 }
 const fab = e.target.closest("[data-fab]");
 if(fab){
  const id = fab.dataset.fab, slot = fab.closest(".slot");
  if(id==="sig" && !qty.sig){ openSig(0); return; }
  if(!qty[id]){ change(id,1); toast(`${t("added")}: 1 × ${P[id].label()}`); }   // first tap adds one
  else { expand(id); $("#toast").classList.remove("show"); }                    // next tap opens − count +
  slot.querySelector("button")?.focus({preventScroll:true});
  return;
 }
 const open = e.target.closest("[data-open]");
 if(open){ openPick(open.dataset.open); return; }
 const edit = e.target.closest("[data-edit]");
 if(edit) openSig(Number(edit.dataset.edit));
});
document.addEventListener("change", e=>{
 const c = e.target.dataset.tick;
 if(c){ ticked = e.target.checked ? [...ticked,c] : ticked.filter(x=>x!==c); renderTicks(); }
 save();
});
document.addEventListener("input", e=>{ if(e.target.closest(".field")){ clearError(e.target); save(); } });
$("#pick").addEventListener("click", e=>{
 const done = e.target.id==="pickClose", sig = picking==="sig";
 if(!done && e.target.id!=="pick" && e.target.id!=="pickCancel") return;
 if(done && sig) saveSig();
 $("#pick").close();
 if(done && sig && !document.activeElement?.closest("#summary")) document.querySelector(`[data-edit="${sigSet}"]`)?.focus({preventScroll:true});
});
$("#pick").addEventListener("close", ()=>{ picking = null; });
$("#gift").addEventListener("change", ()=>{ clearErrors(); showGift(); });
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
restore(); showGift(); renderAll();
// keep the date right on a page left open past the Friday cut-off
setInterval(() => { $("#date").textContent = t("next") + deliveryDate(); }, 60e3);
})();
