const menuButton=document.querySelector(".menu-toggle");
const mobileMenu=document.querySelector(".mobile-menu");

function setMenuOpen(open,returnFocus=false){
  menuButton.classList.toggle("open",open);
  mobileMenu.classList.toggle("open",open);
  menuButton.setAttribute("aria-expanded",String(open));
  menuButton.setAttribute("aria-label",open?"Close menu":"Open menu");
  if(returnFocus) menuButton.focus();
}

menuButton.addEventListener("click",()=>setMenuOpen(!mobileMenu.classList.contains("open")));
mobileMenu.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setMenuOpen(false)));
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&mobileMenu.classList.contains("open")){
    setMenuOpen(false,true);
  }
});

document.querySelector(".footer-cta").addEventListener("click",event=>{
  event.preventDefault();
  window.scrollTo({
    top:0,
    behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"
  });
});

const revealElements=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12});
  revealElements.forEach(el=>observer.observe(el));
}else{
  revealElements.forEach(el=>el.classList.add("visible"));
}

const plans={
 breathe:{title:"An hour to come back to you.",steps:[["00—10","Put away the noise."],["10—40","Walk or sit quietly without a destination."],["40—60","Write down one thing to carry into tomorrow."]]},
 create:{title:"An hour to make what did not exist.",steps:[["00—10","Gather one simple set of materials."],["10—45","Create without judging or editing."],["45—60","Share it, save it or begin it again."]]},
 connect:{title:"An hour that brings someone closer.",steps:[["00—10","Choose someone worth a real conversation."],["10—40","Call, visit or walk together."],["40—60","Ask one question you have never asked."]]},
 grow:{title:"An hour for the person you are becoming.",steps:[["00—10","Choose one idea or skill to explore."],["10—45","Practice the smallest meaningful next step."],["45—60","Capture what you learned and plan tomorrow."]]}
};
const options=document.querySelectorAll(".option"),planTitle=document.querySelector("#plan-title"),planSteps=document.querySelector("#plan-steps");

function selectPlan(option,moveFocus=false){
  options.forEach(item=>{
    item.classList.remove("active");
    item.setAttribute("aria-checked","false");
    item.tabIndex=-1;
  });
  option.classList.add("active");
  option.setAttribute("aria-checked","true");
  option.tabIndex=0;
  const plan=plans[option.dataset.kind];
  planTitle.textContent=plan.title;
  planSteps.innerHTML=plan.steps.map(([time,text])=>`<li><span>${time}</span><b>${text}</b></li>`).join("");
  if(moveFocus) option.focus();
}

options.forEach((option,index)=>{
  option.tabIndex=option.classList.contains("active")?0:-1;
  option.addEventListener("click",()=>selectPlan(option));
  option.addEventListener("keydown",event=>{
    if(!["ArrowDown","ArrowUp","ArrowRight","ArrowLeft","Home","End"].includes(event.key)) return;
    event.preventDefault();

    let nextIndex;
    if(event.key==="Home") nextIndex=0;
    else if(event.key==="End") nextIndex=options.length-1;
    else if(event.key==="ArrowDown"||event.key==="ArrowRight") nextIndex=(index+1)%options.length;
    else nextIndex=(index-1+options.length)%options.length;

    selectPlan(options[nextIndex],true);
  });
});

document.querySelector(".reset-plan").addEventListener("click",()=>{
  selectPlan(document.querySelector('.option[data-kind="breathe"]'),false);
  const plannerOptions=document.querySelector(".planner-options");
  plannerOptions.scrollIntoView({behavior:"smooth",block:"center"});
  plannerOptions.querySelector(".option.active").focus({preventScroll:true});
});
