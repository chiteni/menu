"use strict";
const lang=document.documentElement.lang==="ar"?"ar":"en";
const t=TEXT[lang], L=value=>value[lang], $=selector=>document.querySelector(selector);
const esc=value=>String(value??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const money=n=>new Intl.NumberFormat("en-US").format(n)+" "+L(SETTINGS.currency);
const cartKey="kouraweb-baytzaytoun-delivery-v1";
let stored=[];
try{stored=JSON.parse(localStorage.getItem(cartKey)||"[]");}catch{}
const cart=new Cart(MENU,SETTINGS,stored);
const drawer=$("#basketDrawer");
let toastTimer;
let lastFocus;
let reviewedMessage="";
const brand=L(SETTINGS.brand);
const allItems=MENU.flatMap(c=>c.items);
function persist(){try{localStorage.setItem(cartKey,JSON.stringify(cart.serialize()));}catch{}}
function notify(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400);}
function qtyMarkup(q,min,max,kind){
  return `<div class="qty" aria-label="${esc(t.labelQty)}"><button type="button" data-${kind}="-1" aria-label="${esc(t.decrease)}" ${q<=min?"disabled":""}>−</button><output>${q}</output><button type="button" data-${kind}="1" aria-label="${esc(t.increase)}" ${q>=max?"disabled":""}>+</button></div>`;
}
function init(){
  document.title=brand+" | "+t.menu;
  document.querySelectorAll("[data-t]").forEach(el=>el.textContent=t[el.dataset.t]);
  document.querySelectorAll("[data-placeholder]").forEach(el=>el.placeholder=t[el.dataset.placeholder]);
  document.querySelectorAll("[data-aria]").forEach(el=>el.setAttribute("aria-label",t[el.dataset.aria]));
  document.querySelectorAll("[data-brand]").forEach(el=>el.textContent=brand);
  $("#brandMark").textContent=lang==="ar"?"ز":"Z";
  $("#languageLink").href=t.languageLink;
  $("#developerName").textContent=SETTINGS.developerName;
  $("#developerPhone").textContent=SETTINGS.developerPhone;
  $("#developerLink").href="https://wa.me/"+SETTINGS.developerWhatsapp+"?text="+encodeURIComponent(lang==="ar"?"مرحباً KouraWeb، أود الاستفسار عن تصميم موقع وقائمة طعام رقمية.":"Hello KouraWeb, I would like to ask about website and digital menu development.");
  $("#developerLink").setAttribute("aria-label",t.developer+" "+SETTINGS.developerPhone);
  $("#demoNotice").hidden=!SETTINGS.demoMode;
  $("#feeNote").hidden=!SETTINGS.demoMode;
  $("#area").innerHTML=`<option value="">${esc(t.chooseArea)}</option>`+SETTINGS.zones.map(z=>`<option value="${esc(z.id)}">${esc(L(z.name))} — ${esc(z.fee===null?t.pending:money(z.fee))}</option>`).join("");
  $("#categoryNav").innerHTML=MENU.map(c=>`<a href="#${esc(c.id)}">${esc(L(c.name))}</a>`).join("");
  $("#categoryGallery").innerHTML=MENU.map(c=>`<a class="category-tile reveal" href="#${esc(c.id)}"><img src="${esc(c.photo)}" alt="" loading="lazy"><span>${esc(L(c.name))}</span></a>`).join("");
  renderMenu();
  refreshCart();
  register();
}
function productMarkup(p){
  return `<article class="product reveal" data-id="${esc(p.id)}"><h3>${esc(L(p.name))}</h3><p>${esc(L(p.description))}</p>${p.minQty>1?`<div class="min">${esc(t.min)}: ${p.minQty}</div>`:""}${p.extras.length?`<div class="extras">${p.extras.map(x=>`<label><input type="checkbox" value="${esc(x.id)}" data-extra>${esc(L(x.name))} (+${esc(money(x.price))})</label>`).join("")}</div>`:""}<div class="product-bottom"><span class="price" data-product-price>${esc(money(p.price))}</span>${qtyMarkup(p.minQty,p.minQty,SETTINGS.maxQty,"product-qty")}<button type="button" class="primary add" data-add>+ ${esc(t.add)}</button></div></article>`;
}
function renderMenu(query=""){
  const q=query.trim().toLocaleLowerCase();
  const result=MENU.map(c=>({...c,items:c.items.filter(p=>[L(c.name),L(p.name),L(p.description)].join(" ").toLocaleLowerCase().includes(q))})).filter(c=>c.items.length);
  $("#categoryGallery").hidden=Boolean(q);
  $("#menuSections").innerHTML=result.length?result.map(c=>`<section class="menu-section" id="${esc(c.id)}"><header class="section-head"><img src="${esc(c.photo)}" alt="" loading="lazy"><div><h2>${esc(L(c.name))}</h2><p>${esc(L(c.description))}</p></div></header><div class="products">${c.items.map(productMarkup).join("")}</div></section>`).join(""):`<p class="empty-search">${esc(t.noResults)}</p>`;
}
function productState(card){
  const p=allItems.find(i=>i.id===card.dataset.id);
  const qty=Number(card.querySelector("output").textContent);
  const extras=[...card.querySelectorAll("[data-extra]:checked")].map(x=>x.value);
  return {p,qty,extras};
}
function updateProduct(card){
  const {p,qty,extras}=productState(card);
  const details=cart.details(p.id,extras);
  card.querySelector("[data-product-price]").textContent=money(details.unit);
  card.querySelector('[data-product-qty="-1"]').disabled=qty<=p.minQty;
  card.querySelector('[data-product-qty="1"]').disabled=qty>=SETTINGS.maxQty;
}
function refreshCart(){
  persist();
  document.querySelectorAll("[data-count]").forEach(el=>el.textContent=cart.count());
  $("#floatingBasket").hidden=!cart.count();
  $("#cartEmpty").hidden=!!cart.count();$("#orderForm").hidden=!cart.count();
  $("#cartLines").innerHTML=cart.lines().map(e=>{
    const extrasText=e.extras.map(x=>L(x.name)).join(", ");
    return `<div class="cart-line" data-key="${esc(e.key)}"><div><h3>${esc(L(e.product.name))}</h3>${extrasText?`<p>${esc(extrasText)}</p>`:""}<p><bdi>${esc(money(e.unit))} × ${e.qty} = ${esc(money(e.total))}</bdi></p></div><div class="line-actions">${qtyMarkup(e.qty,e.product.minQty,SETTINGS.maxQty,"cart-qty")}<button type="button" class="remove" data-remove>${esc(t.remove)}</button></div></div>`;
  }).join("");
  updateTotals();
}
function mode(){return document.querySelector('input[name="mode"]:checked').value;}
function updateTotals(){
  const delivery=mode()==="delivery";
  $("#deliveryFields").hidden=!delivery;
  $("#area").required=delivery;$("#address").required=delivery;
  const summary=cart.summary(mode(),$("#area").value);
  $("#subtotal").textContent=money(summary.subtotal);
  $("#fee").textContent=summary.fee===null?t.pending:money(summary.fee);
  $("#total").textContent=summary.total===null?t.pendingTotal:money(summary.total);
  $("#feeConfirm").hidden=!(delivery&&summary.zone&&summary.fee===null);
  $("#feeNote").hidden=!(SETTINGS.demoMode&&delivery);
}
function openBasket(){
  lastFocus=document.activeElement;
  $("#basketView").hidden=false;$("#reviewView").hidden=true;$("#drawerTitle").textContent=t.basket;
  if(!drawer.open)drawer.showModal();
  refreshCart();
}
function closeBasket(){drawer.close();if(lastFocus?.isConnected)lastFocus.focus();}
function orderMessage(cart,mode,zoneId,customer={}){
  const s=cart.summary(mode,zoneId), lines=[];
  if(SETTINGS.demoMode)lines.push(t.demoOrder);
  lines.push(brand+" — "+t.newOrder,"");
  for(const e of cart.lines()){
    lines.push(e.qty+" × "+L(e.product.name)+" — "+money(e.total));
    if(e.extras.length)lines.push("  + "+e.extras.map(x=>L(x.name)).join(", "));
  }
  lines.push("",t.subtotal+": "+money(s.subtotal),t.orderMode+": "+t[mode]);
  if(mode==="delivery"){
    lines.push(t.area+": "+L(s.zone.name),t.address+": "+customer.address);
    lines.push(t.fee+": "+(s.fee===null?t.pending:money(s.fee)));
  }
  lines.push(t.total+": "+(s.total===null?money(s.subtotal)+" + "+t.fee+": "+t.pending:money(s.total)));
  if(customer.name)lines.push(t.customer+": "+customer.name);
  if(customer.phone)lines.push(t.phone.replace(/ \(.*\)/,"")+": "+customer.phone);
  if(customer.notes)lines.push(t.notes.replace(/ \(.*\)/,"")+": "+customer.notes);
  lines.push(t.payment+": "+t.cash);
  return lines.join("\n");
}
function reviewOrder(event){
  event.preventDefault();
  if(!cart.count())return;
  const orderMode=mode(),zone=$("#area").value;
  if(orderMode==="delivery"&&(!SETTINGS.zones.some(z=>z.id===zone)||!$("#address").value.trim())){
    $("#address").setCustomValidity(t.chooseDelivery);$("#address").reportValidity();$("#address").setCustomValidity("");return;
  }
  reviewedMessage=orderMessage(cart,orderMode,zone,{address:$("#address").value.trim(),name:$("#customerName").value.trim(),phone:$("#customerPhone").value.trim(),notes:$("#notes").value.trim()});
  $("#reviewText").textContent=reviewedMessage;
  $("#basketView").hidden=true;$("#reviewView").hidden=false;$("#drawerTitle").textContent=t.confirm;
  const number=String(SETTINGS.orderWhatsapp).replace(/\D/g,"");
  const link=$("#sendWhatsApp");
  if(/^\d{8,15}$/.test(number)){
    link.href="https://wa.me/"+number+"?text="+encodeURIComponent(reviewedMessage);
    link.hidden=false;$("#noPhone").hidden=true;
  }else{link.removeAttribute("href");link.hidden=true;$("#noPhone").hidden=false;}
  drawer.scrollTop=0;$("#editOrder").focus();
}
function register(){
  document.querySelectorAll("[data-open-basket]").forEach(x=>x.addEventListener("click",openBasket));
  $("#closeBasket").addEventListener("click",closeBasket);
  $("#continueShopping").addEventListener("click",closeBasket);
  drawer.addEventListener("click",e=>{if(e.target===drawer){const rect=drawer.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)closeBasket();}});
  $("#search").addEventListener("input",e=>renderMenu(e.target.value));
  const sections=$("#menuSections");
  sections.addEventListener("change",e=>{if(e.target.matches("[data-extra]"))updateProduct(e.target.closest(".product"));});
  sections.addEventListener("click",e=>{
    const b=e.target.closest("button"),card=b?.closest(".product");
    if(!card)return;
    const {p,qty,extras}=productState(card);
    if(b.hasAttribute("data-product-qty")){
      card.querySelector("output").textContent=Math.min(SETTINGS.maxQty,Math.max(p.minQty,qty+Number(b.dataset.productQty)));
      updateProduct(card);
    }
    if(b.hasAttribute("data-add")){
      if(cart.add(p.id,qty,extras)){refreshCart();notify(t.added);card.querySelector("output").textContent=p.minQty;card.querySelectorAll("[data-extra]").forEach(x=>x.checked=false);updateProduct(card);}
      else notify(t.quantityLimit);
    }
  });
  $("#cartLines").addEventListener("click",e=>{
    const b=e.target.closest("button"),line=b?.closest(".cart-line");if(!line)return;
    if(b.hasAttribute("data-remove"))cart.remove(line.dataset.key);
    else if(b.hasAttribute("data-cart-qty"))cart.adjust(line.dataset.key,Number(b.dataset.cartQty));
    refreshCart();
  });
  $("#clearBasket").addEventListener("click",()=>{cart.clear();refreshCart();});
  document.querySelectorAll('input[name="mode"]').forEach(e=>e.addEventListener("change",updateTotals));
  $("#area").addEventListener("change",updateTotals);
  $("#orderForm").addEventListener("submit",reviewOrder);
  $("#editOrder").addEventListener("click",()=>{$("#reviewView").hidden=true;$("#basketView").hidden=false;$("#drawerTitle").textContent=t.basket;drawer.scrollTop=0;});
  $("#categoryNav").addEventListener("click",e=>{const link=e.target.closest("a");if(!link)return;if($("#search").value){$("#search").value="";renderMenu();}$("#categoryNav").querySelectorAll("a").forEach(a=>a.classList.toggle("active",a===link));});
  window.addEventListener("storage",e=>{if(e.key!==cartKey)return;try{const other=new Cart(MENU,SETTINGS,JSON.parse(e.newValue||"[]"));cart.entries=other.entries;refreshCart();}catch{}});
}
init();
