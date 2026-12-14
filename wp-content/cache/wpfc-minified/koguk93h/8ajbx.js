document.addEventListener("DOMContentLoaded", function (){
const MOBILE_WIDTH=768;
let btnWrapper=null;
let isOpen=false;
const isMobile=()=> window.innerWidth < MOBILE_WIDTH;
function getTargetFilter(){
const activePanel=document.querySelector(".vc_tta-panel.vc_active");
if(activePanel){
const filter=activePanel.querySelector(".filter-column");
if(filter) return filter;
}
const filters=document.querySelectorAll(".filter-column");
for (let f of filters){
if(f.offsetWidth > 0||f.offsetHeight > 0) return f;
}
return document.querySelector(".filter-column");
}
function createButton(){
if(document.querySelector(".mobile-filter-button-wrapper")) return;
btnWrapper=document.createElement("div");
btnWrapper.className="mobile-filter-button-wrapper";
btnWrapper.innerHTML=`
<button type="button" class="mobile-side-btn" style="
width:52px; height:52px; border-radius:50%; background:#b69562;
color:#fff; border:none; font-size:18px; cursor:pointer;
box-shadow:0 6px 20px rgba(0,0,0,.25); transition: all 0.3s ease;
display: flex; align-items: center; justify-content: center;">
<i class="fas fa-filter"></i>
</button>`;
Object.assign(btnWrapper.style, {
position: "fixed",
bottom: "25%",
right: "5%",
zIndex: "999999",
});
document.body.appendChild(btnWrapper);
}
function toggleFilter(forceState=null){
const filterCol=getTargetFilter();
if(!filterCol) return;
const targetOpen=forceState!==null ? forceState:!isOpen;
if(targetOpen){
filterCol.style.setProperty("display", "block", "important");
if(!isOpen){
const offset=140;
const bodyRect=document.body.getBoundingClientRect().top;
const elementRect=filterCol.getBoundingClientRect().top;
const elementPosition=elementRect - bodyRect;
const offsetPosition=elementPosition - offset;
window.scrollTo({
top: offsetPosition,
behavior: "smooth",
});
}
updateButtonState(true);
isOpen=true;
}else{
filterCol.style.setProperty("display", "none", "important");
updateButtonState(false);
isOpen=false;
}}
function updateButtonState(active){
const btn=document.querySelector(".mobile-side-btn");
if(!btn) return;
btn.innerHTML=active
? '<i class="fas fa-times"></i>'
: '<i class="fas fa-filter"></i>';
btn.style.background=active ? "#d9534f":"#b69562";
}
function handleLayout(){
const filterCol=getTargetFilter();
if(!filterCol) return;
if(isMobile()){
createButton();
filterCol.style.setProperty("display",
isOpen ? "block":"none",
"important",
);
}else{
if(btnWrapper){
btnWrapper.remove();
btnWrapper=null;
}
filterCol.style.display="";
isOpen=false;
}}
document.addEventListener("click", function (e){
const btn=e.target.closest(".mobile-side-btn");
const filterCol=getTargetFilter();
if(btn){
toggleFilter();
return;
}
if(isOpen&&filterCol&&!filterCol.contains(e.target)&&isMobile()){
if(!e.target.closest(".vc_tta-tab")){
toggleFilter(false);
}}
if(e.target.closest(".vc_tta-tab")){
isOpen=false;
setTimeout(handleLayout, 500);
}});
window.addEventListener("resize", handleLayout);
handleLayout();
});
document.addEventListener("DOMContentLoaded", function (){
const inputs=document.querySelectorAll(".filter-column .search-filter-input-text__input",
);
if(!inputs.length) return;
inputs.forEach((input)=> {
const container=input.closest(".search-filter-input-text");
if(!container) return;
if(container.querySelector(".sf-enter-bubble")) return;
const bubble=document.createElement("div");
bubble.className="sf-enter-bubble";
bubble.textContent="Enter to search";
container.style.position="relative";
container.appendChild(bubble);
input.addEventListener("input", function (){
bubble.classList.toggle("is-visible", input.value.length > 0);
});
input.addEventListener("blur", function (){
bubble.classList.remove("is-visible");
});
});
});
(function (){
function reorderLuarNegara(scope=document){
const fields=scope.querySelectorAll(".sf-field-taxonomy, .search-filter, .sf-field",
);
fields.forEach((field)=> {
const ul=field.querySelector("ul");
if(!ul) return;
const topLevel=Array.from(ul.children).filter((li)=> li.parentElement===ul,
);
const luar=topLevel.find((li)=>
li.textContent.trim().startsWith("Luar Negara"),
);
if(luar&&ul.firstElementChild!==luar){
ul.prepend(luar);
}});
}
document.addEventListener("DOMContentLoaded", function (){
reorderLuarNegara();
});
const observer=new MutationObserver((mutations)=> {
mutations.forEach((m)=> {
m.addedNodes.forEach((node)=> {
if(!(node instanceof HTMLElement)) return;
if(node.querySelector?.(".sf-field-taxonomy, .search-filter, .sf-field")
){
reorderLuarNegara(node);
}});
});
});
observer.observe(document.body, {
childList: true,
subtree: true,
});
})();