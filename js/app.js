
document.addEventListener("DOMContentLoaded",()=>{
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show")})
  },{threshold:.08});
  document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
});
