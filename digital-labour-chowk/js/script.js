const header=document.getElementById("header");
const menuBtn=document.getElementById("menuBtn");
const nav=document.getElementById("nav");
const progress=document.getElementById("progress");

menuBtn.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

window.addEventListener("scroll",()=>{
  const y=window.scrollY;
  const h=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(h>0?(y/h)*100:0)+"%";
  header.style.boxShadow=y>20?"0 10px 35px rgba(0,0,0,.08)":"0 8px 30px rgba(0,0,0,.05)";
});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

document.querySelectorAll(".faq-item button").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const item=btn.parentElement;
    document.querySelectorAll(".faq-item").forEach(x=>{if(x!==item)x.classList.remove("active")});
    item.classList.toggle("active");
  });
});

document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener("click",e=>{
    const target=document.querySelector(link.getAttribute("href"));
    if(target){
      e.preventDefault();
      const top=target.getBoundingClientRect().top+window.scrollY-90;
      window.scrollTo({top,behavior:"smooth"});
    }
  });
});