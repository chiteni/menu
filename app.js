"use strict";
const number="96179177905";
const languageButton=document.querySelector("#language");
let language="en";
const translations=[...document.querySelectorAll("[data-ar]")].map(el=>({el,en:el.textContent,ar:el.dataset.ar}));
const imageTranslations=[...document.querySelectorAll("[data-alt-ar]")].map(el=>({el,en:el.alt,ar:el.dataset.altAr}));
function applyLanguage(lang){
 language=lang;
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 translations.forEach(({el,en,ar})=>el.textContent=lang==="ar"?ar:en);
 imageTranslations.forEach(({el,en,ar})=>el.alt=lang==="ar"?ar:en);
 languageButton.textContent=lang==="ar"?"English":"العربية";
 languageButton.setAttribute("aria-label",lang==="ar"?"Switch to English":"التبديل إلى العربية");
 document.title=lang==="ar"?"منيو إلكتروني مجاني لمطاعم الكورة، لبنان | KouraMenu":"Free Digital Menu & Restaurant Website in Koura, Lebanon | KouraMenu";
 const message=lang==="ar"?"مرحباً KouraWeb، أريد الاستفادة من عرض المنيو الإلكتروني المجاني لمطعمي في الكورة.\nاسم المطعم: \nسأرسل المنيو والشعار.":"Hello KouraWeb! I would like to claim a free digital menu for my restaurant in Koura.\nRestaurant name: \nI will send my menu and logo.";
 document.querySelectorAll("[data-whatsapp]").forEach(link=>link.href="https://wa.me/"+number+"?text="+encodeURIComponent(message));
 try{localStorage.setItem("kouramenu-home-language",lang)}catch{}
}
languageButton.addEventListener("click",()=>applyLanguage(language==="en"?"ar":"en"));
let initial="en";try{initial=localStorage.getItem("kouramenu-home-language")==="ar"?"ar":"en"}catch{}
applyLanguage(initial);
