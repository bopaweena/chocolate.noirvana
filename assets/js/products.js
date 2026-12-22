/* The products Noirvana sells: photo and name. The shop cards and the home page gallery
   are both built from this list, so change a product here and both pages follow. */
const PRODUCTS = [
 {id:"top", photo:"assets/img/box-top-picks.jpg", en:"Top Picks", th:"กล่องรวมรสยอดนิยม"},
 {id:"journey", photo:"assets/img/box-taste-journey.jpg", en:"Taste Journey", th:"กล่องการเดินทางของรสชาติ"},
 {id:"sig", photo:"assets/img/signature.jpg", en:"Signature Collection", th:"ซิกเนเจอร์คอลเลกชัน"},
 {id:"bar", photo:"assets/img/bars.jpg", en:"Bar", th:"บาร์"},
 {id:"box", photo:"assets/img/pieces.jpg", en:"Box", th:"กล่อง"},
 {id:"pack", photo:"assets/img/cacao-pack.jpg", en:"Ceremonial Cacao - Pack", th:"เซเรโมเนียลคาเคา - แพ็กซอง"},
 {id:"can", photo:"assets/img/cacao-can.jpg", en:"Ceremonial Cacao - Can", th:"เซเรโมเนียลคาเคา - กระป๋อง"}
];

// home page gallery; main.js sets each photo's alt text in the chosen language
const gallery = document.querySelector(".shots-track");
if(gallery) gallery.innerHTML = PRODUCTS.map(p=>`<li><button type="button" data-shot="${p.photo}"><img src="${p.photo}" alt="${p.en}" data-product="${p.id}"></button></li>`).join("");
