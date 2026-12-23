"use strict";
// Hash routes enable category deep links, browser Back/Forward and direct file:// opening.
const view = document.querySelector("#view");
const nav = document.querySelector("#nav");
const toggle = document.querySelector(".mobile-toggle");
const dialog = document.querySelector("#orderDialog");
const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const money = value => new Intl.NumberFormat("en-US").format(value);
let observer;

function photo(category, className="photo") {
  return '<div class="'+className+'" data-photo="'+category.photo+'" role="img" aria-label="'+escapeHTML(category.ar)+'"></div>';
}
function categoryCard(category, i) {
  return `<a href="#${category.id}" class="category-card scroll-reveal" style="--delay:${(i%3)*85}ms"><div class="image-frame">${photo(category)}</div><div class="card-info"><div><h3>${escapeHTML(category.ar)}</h3><small>${escapeHTML(category.en)}</small></div><span class="count">${category.dishes.length} أصناف</span><span class="arrow" aria-hidden="true">←</span></div></a>`;
}
function renderHome() {
  view.innerHTML = `<section class="hero"><div class="hero-content"><div class="eyebrow reveal">${escapeHTML(RESTAURANT.englishName)} · ${escapeHTML(RESTAURANT.englishCuisine)}</div><h1 class="reveal" style="--delay:100ms">${escapeHTML(RESTAURANT.headline)}</h1><p class="reveal" style="--delay:180ms">${escapeHTML(RESTAURANT.tagline)}</p><a class="primary reveal" style="--delay:260ms" href="#categories">تصفّح القائمة <span aria-hidden="true">↓</span></a></div><div class="hero-photo">${photo(MENU[0])}</div></section><section class="categories wrap" id="categories"><div class="section-head"><div><h2>قائمة الطعام</h2><p>اختر القسم الذي ترغب به</p></div><div class="rule"></div></div><div class="category-grid">${MENU.map(categoryCard).join("")}</div></section>`;
  observer?.disconnect();
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);} }),{threshold:.10});
    view.querySelectorAll(".scroll-reveal").forEach(el=>observer.observe(el));
  } else view.querySelectorAll(".scroll-reveal").forEach(el=>el.classList.add("visible"));
}
function renderDishes(category, query="") {
  const needle=query.trim().toLowerCase();
  const filtered=category.dishes.filter(d=>[d[0],d[1]].join(" ").toLowerCase().includes(needle));
  document.querySelector("#dishes").innerHTML=filtered.length ? filtered.map(([name,description,price],i)=>`<article class="dish reveal" style="--delay:${Math.min(i*50,300)}ms"><div><h3>${escapeHTML(name)}</h3><p>${escapeHTML(description)}</p></div><span class="price">${money(price)} <small>${escapeHTML(RESTAURANT.currency)}</small></span></article>`).join("") : '<p class="empty">لم نجد أصنافاً مطابقة للبحث.</p>';
}
function renderCategory(category) {
  observer?.disconnect();
  view.innerHTML=`<section class="detail wrap"><a class="back" href="#categories">→ العودة إلى الأقسام</a><div class="detail-layout"><div class="detail-cover reveal">${photo(category)}<div class="detail-heading"><div class="eyebrow">${escapeHTML(category.en)}</div><h1>${escapeHTML(category.ar)}</h1><p>${escapeHTML(category.description)}</p></div></div><div class="menu-list reveal" style="--delay:100ms"><div class="menu-top"><h2>الأصناف والأسعار</h2><label for="dishSearch">${escapeHTML(RESTAURANT.currency)}</label></div><input class="search" id="dishSearch" type="search" placeholder="ابحث عن طبق..." aria-label="ابحث عن طبق"><div id="dishes"></div></div></div><nav class="other-categories" aria-label="أقسام أخرى">${MENU.map(c=>`<a href="#${c.id}" class="${c.id===category.id?"active":""}">${escapeHTML(c.ar)}</a>`).join("")}</nav></section>`;
  renderDishes(category);
  document.querySelector("#dishSearch").addEventListener("input", e=>renderDishes(category,e.target.value));
}
let currentRoute = null;
function route() {
  const hash=location.hash.slice(1);
  const category=MENU.find(c=>c.id===hash);
  const next=category?.id || "home";
  const changed=next!==currentRoute;
  if(changed){category?renderCategory(category):renderHome();currentRoute=next;}
  document.title=(category?category.ar+" | ":"")+RESTAURANT.name+" | قائمة الطعام";
  nav.querySelectorAll("a").forEach(link=>{
    const active=link.getAttribute("href")==="#"+hash;
    link.classList.toggle("active",active);
    if(active)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");
  });
  nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");
  requestAnimationFrame(()=>{
    if(hash==="categories"||hash==="contact"||hash==="main"){document.getElementById(hash)?.scrollIntoView({behavior:"smooth"});}
    else if(changed||!hash){window.scrollTo({top:0,behavior:"instant"});}
  });
}

function order() {
  const number=RESTAURANT.whatsapp.replace(/\D/g,"");
  if(number.length>=8) {
    window.open("https://wa.me/"+number+"?text="+encodeURIComponent("مرحباً، أود الاستفسار عن قائمة الطعام."),"_blank","noopener,noreferrer");
  } else {
    document.querySelector("#orderMessage").textContent="هذه قائمة تجريبية. أضف رقم واتساب المطعم في ملف menu-data.js لتفعيل الطلبات.";
    dialog.showModal();
  }
}

nav.innerHTML=MENU.map(c=>'<a href="#'+c.id+'">'+escapeHTML(c.ar)+'</a>').join("")+'<a href="#contact">تواصل</a>';
document.querySelector("#brandName").textContent=RESTAURANT.name;
document.querySelector(".brand small").textContent=RESTAURANT.englishName;
document.querySelector(".brand-mark").textContent=RESTAURANT.brandMark;
document.querySelector(".brand").setAttribute("aria-label", RESTAURANT.name+" - الرئيسية");
document.querySelector("#footerName").textContent=RESTAURANT.name;
document.querySelector("#footerEnglish").textContent=RESTAURANT.englishName;
document.querySelector("#footerCuisine").textContent=RESTAURANT.cuisine;
document.querySelector("#orderTitle").textContent="اطلب من "+RESTAURANT.name;
document.querySelector("#contactInfo").textContent=RESTAURANT.location;

// All contact and ordering links share the same configured WhatsApp number.
const whatsappNumber=RESTAURANT.whatsapp.replace(/\D/g,"");
document.querySelectorAll("[data-whatsapp-phone]").forEach(el=>el.textContent=RESTAURANT.whatsapp);
document.querySelectorAll("[data-whatsapp]").forEach(el=>{
  const message=el.dataset.whatsapp==="developer"?'مرحباً KouraWeb، أود الاستفسار عن تصميم موقع وقائمة طعام رقمية.':'مرحباً، أود الاستفسار عن قائمة الطعام.';
  el.href="https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent(message);
});

document.querySelector("#year").textContent=new Date().getFullYear();
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
document.querySelectorAll("[data-order]").forEach(b=>b.addEventListener("click",order));
dialog.querySelector(".close-dialog").addEventListener("click",()=>dialog.close());
document.querySelector("#dialogOkay").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
window.addEventListener("hashchange",route);
route();
