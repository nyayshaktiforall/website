/* The team form and the Sathi form: fills the designation from the two choices, and shows a sample of the card while the person types.
   The photo is only shown on the person's own phone. It is not sent or kept by this website. */
(function(){
var d=document,f=d.querySelector('form[data-msg]');if(!f)return;
var X=f.elements,cards=f.querySelector('.cards'),box=cards.querySelector('[data-ph]'),empty=box.innerHTML,own=false;
function picked(x){return x&&x.value&&x.value!=='other'?x.options[x.selectedIndex].text.trim():''}
function show(){
  cards.querySelectorAll('[data-c]').forEach(function(e){
    var k=e.dataset.c,v=k==='post'?picked(X.post):(X[k]?X[k].value.trim():'');
    e.textContent=v||e.dataset.e;e.classList.toggle('em',!v)});
}
f.addEventListener('input',function(e){
  if(e.target===X.desig)own=!!X.desig.value.trim();
  if(X.desig&&!own&&(e.target===X.post||e.target===X.area)){var p=picked(X.post),a=picked(X.area);X.desig.value=p&&a?p+', '+a:''}
  show()});
f.addEventListener('change',function(e){
  if(!e.target.matches('[data-photo]'))return;
  var p=e.target.files[0];if(!p||!/^image\/(jpeg|png|webp)$/.test(p.type)){clear();return}
  var r=new FileReader();r.onload=function(){box.style.backgroundImage='url("'+r.result+'")';box.textContent=''};r.readAsDataURL(p)});
function clear(){box.style.backgroundImage='';box.innerHTML=empty}
f.addEventListener('reset',function(){own=false;clear();setTimeout(show,0)});
show();
})();
