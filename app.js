(function(){var d=document,r=d.documentElement,t=[].slice.call(d.querySelectorAll('[role=tab]'));r.classList.add('js');
function pick(i,f){t.forEach(function(b,n){var on=n===i;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;d.getElementById(b.getAttribute('aria-controls')).hidden=!on});if(f)t[i].focus()}
t.forEach(function(b,i){b.onclick=function(){pick(i)};b.onkeydown=function(e){var k={ArrowRight:1,ArrowLeft:-1}[e.key]*(r.dir==='rtl'?-1:1);if(k){e.preventDefault();pick((i+k+t.length)%t.length,true)}}});pick(0);
var s=null,q=d.querySelector('.tip'),here=r.lang;function keep(v){try{localStorage.setItem('lang',v)}catch(e){}}try{s=localStorage.getItem('lang')}catch(e){}
[].forEach.call(d.querySelectorAll('a[data-lang]'),function(a){a.addEventListener('click',function(){keep(a.getAttribute('data-lang'))})});
if(q){var w=s||((navigator.languages&&navigator.languages[0])||navigator.language||'').slice(0,2).toLowerCase();if(w!=='ar')w='en';q.hidden=w===here||w!==q.getAttribute('data-for');q.querySelector('button').onclick=function(){q.hidden=true;keep(here)}}})();

(function(){var d=document,b=[].slice.call(d.querySelectorAll('.chk input')),k='checks';if(b.length){var s={};try{s=JSON.parse(localStorage.getItem(k))||{}}catch(e){}
var n=d.getElementById('n'),p=d.querySelector('progress');function show(){var c=b.filter(function(x){return x.checked}).length;n.textContent=c+' / '+b.length;p.value=c}
function save(){var o={};b.forEach(function(x){if(x.checked)o[x.id]=1});try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}show()}
b.forEach(function(x){x.checked=!!s[x.id];x.onchange=save});d.getElementById('reset').onclick=function(){b.forEach(function(x){x.checked=false});save()};show()}
var q=d.getElementById('q');if(q){var t=[].slice.call(d.querySelectorAll('.terms>div')),z=d.querySelector('.none');function norm(x){return x.toLowerCase().replace(/[\u064b-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')}
q.oninput=function(){var v=norm(q.value.trim()),c=0;t.forEach(function(x){var on=norm(x.textContent).indexOf(v)>-1;x.hidden=!on;if(on)c++});z.hidden=c>0}}})();