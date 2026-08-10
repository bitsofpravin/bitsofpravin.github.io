
const btn=document.querySelector(".menu-button"),nav=document.querySelector(".site-nav");
btn?.addEventListener("click",()=>{const o=nav.classList.toggle("open");document.body.classList.toggle("menu-open",o);btn.setAttribute("aria-expanded",String(o));});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");document.body.classList.remove("menu-open");btn?.setAttribute("aria-expanded","false");}));
const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
