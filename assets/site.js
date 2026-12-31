(function(){
var KEY='rdi-lang',root=document.documentElement;
function stored(){try{var v=localStorage.getItem(KEY);return v==='en'||v==='pt'?v:'pt'}catch(e){return 'pt'}}
function save(l){try{localStorage.setItem(KEY,l)}catch(e){}}
var els=document.querySelectorAll('[data-en],[data-en-aria-label]');
Array.prototype.forEach.call(els,function(el){
  if(el.hasAttribute('data-en')){el.setAttribute('data-pt',el.tagName==='META'?el.getAttribute('content'):el.innerHTML)}
  if(el.hasAttribute('data-en-aria-label')){el.setAttribute('data-pt-aria-label',el.getAttribute('aria-label'))}
});
function apply(l){
  root.setAttribute('lang',l);
  Array.prototype.forEach.call(els,function(el){
    if(el.hasAttribute('data-en')){
      var v=el.getAttribute(l==='en'?'data-en':'data-pt');
      if(el.tagName==='META'){el.setAttribute('content',v)}else if(el.tagName==='TITLE'){document.title=v}else{el.innerHTML=v}
    }
    if(el.hasAttribute('data-en-aria-label')){el.setAttribute('aria-label',el.getAttribute(l==='en'?'data-en-aria-label':'data-pt-aria-label'))}
  });
  Array.prototype.forEach.call(document.querySelectorAll('.lang button'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lang')===l?'true':'false')});
}
Array.prototype.forEach.call(document.querySelectorAll('.lang button'),function(b){
  b.addEventListener('click',function(){var l=b.getAttribute('data-lang');save(l);apply(l)});
});
var cur=stored();if(cur!=='pt')apply(cur);
})();
