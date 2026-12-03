var dd=document.querySelector(".dd"),bt=dd.querySelector("button");
function setOpen(o){dd.classList.toggle("open",o);bt.setAttribute("aria-expanded",o)}
bt.addEventListener("click",function(e){e.stopPropagation();setOpen(!dd.classList.contains("open"))});
document.addEventListener("click",function(){setOpen(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){setOpen(false);bt.focus()}});
