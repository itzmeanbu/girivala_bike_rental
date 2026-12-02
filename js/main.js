// Edit: WhatsApp number with country code, e.g. 919876543210
var PHONE="91XXXXXXXXXX";
function wa(t){return "https://wa.me/"+PHONE+"?text="+encodeURIComponent(t)}
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});
document.getElementById("go").addEventListener("click",function(e){var n=document.getElementById("n").value||"a customer",s=document.getElementById("s").value,d=document.getElementById("d").value;
this.href=wa("Hi GIRIVALA BIKE RENTAL, I’m "+n+". I’d like to book: "+s+(d?" from "+d:"")+". Please confirm availability and price.");this.target="_blank"});
var hd=document.getElementById("hd"),nv=document.getElementById("nv");
function sc(){hd.classList.toggle("s",scrollY>40)}addEventListener("scroll",sc,{passive:true});sc();
document.getElementById("mb").onclick=function(){nv.classList.toggle("on");hd.classList.toggle("o",nv.classList.contains("on"))};
nv.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){nv.classList.remove("on");hd.classList.remove("o")})});
