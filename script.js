var dd=document.querySelector(".dd"),bt=dd.querySelector("button");
var sb=dd.querySelector(".sub>button");
function setOpen(o){dd.classList.toggle("open",o);bt.setAttribute("aria-expanded",o);if(!o){sb.parentNode.classList.remove("open");sb.setAttribute("aria-expanded","false")}}
sb.addEventListener("click",function(e){e.stopPropagation();var s=sb.parentNode;s.classList.toggle("open");sb.setAttribute("aria-expanded",s.classList.contains("open"))});
bt.addEventListener("click",function(e){e.stopPropagation();setOpen(!dd.classList.contains("open"))});
document.addEventListener("click",function(){setOpen(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){setOpen(false);bt.focus()}});
