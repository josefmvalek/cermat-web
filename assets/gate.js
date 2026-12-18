(function(){
var H='8d188e137994531dbf9acb7046ea11e8745e686fbca974d7f48e0aa404fd264c',K='cermat-unlock';
function sha(s){function r(n,b){return(n>>>b)|(n<<(32-b))}var m=Math.pow,mx=m(2,32),i,j,res='',w=[],a=[],h=[],k=[],pc=0,c={};
for(var cand=2;pc<64;cand++){if(!c[cand]){for(i=0;i<313;i+=cand)c[i]=cand;h[pc]=(m(cand,.5)*mx)|0;k[pc++]=(m(cand,1/3)*mx)|0}}
h=h.slice(0,8);s=unescape(encodeURIComponent(s))+'\x80';var l=s.length;while(s.length%64-56)s+='\x00';
for(i=0;i<s.length;i++){j=s.charCodeAt(i);w[i>>2]|=j<<((3-i)%4)*8}
w[w.length]=((l-1)*8/mx)|0;w[w.length]=((l-1)*8)|0;
for(j=0;j<w.length;){var x=w.slice(j,j+=16),o=h;h=h.slice(0,8);
for(i=0;i<64;i++){var w15=x[i-15],w2=x[i-2],a0=h[0],e0=h[4];
var t1=h[7]+(r(e0,6)^r(e0,11)^r(e0,25))+((e0&h[5])^(~e0&h[6]))+k[i]+(x[i]=i<16?x[i]:(x[i-16]+(r(w15,7)^r(w15,18)^(w15>>>3))+x[i-7]+(r(w2,17)^r(w2,19)^(w2>>>10)))|0);
var t2=(r(a0,2)^r(a0,13)^r(a0,22))+((a0&h[1])^(a0&h[2])^(h[1]&h[2]));
h=[(t1+t2)|0].concat(h);h[4]=(h[4]+t1)|0;h.pop()}
for(i=0;i<8;i++)h[i]=(h[i]+o[i])|0}
for(i=0;i<8;i++)for(j=3;j+1;j--){var b=(h[i]>>(j*8))&255;res+=(b<16?'0':'')+b.toString(16)}return res}
var ok=false;try{ok=localStorage.getItem(K)===H}catch(e){}
if(ok)return;
var d=document,root=d.documentElement;
root.className+=' locked';
var st=d.createElement('style');
st.textContent='html.locked body>*:not(#gate){display:none!important}html.locked{overflow:hidden}'
+'#gate{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;background:#f7f8fa;color:#1d2433;font:17px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}'
+'html[data-theme=dark] #gate{background:#141821;color:#e8ebf2}'
+'@media (prefers-color-scheme:dark){html:not([data-theme=light]) #gate{background:#141821;color:#e8ebf2}}'
+'#gate form{width:100%;max-width:340px;text-align:center}#gate h1{font-size:22px;margin:0 0 6px}#gate p{margin:0 0 16px;opacity:.7;font-size:15px}'
+'#gate input{width:100%;box-sizing:border-box;padding:12px 14px;font-size:16px;min-height:46px;border-radius:10px;border:1px solid #9aa4b866;background:transparent;color:inherit;margin-bottom:10px}'
+'#gate button{width:100%;min-height:46px;border:0;border-radius:10px;background:#2f6fde;color:#fff;font-size:16px;font-weight:600;cursor:pointer}'
+'#gate .err{color:#d33;min-height:22px;font-size:15px;margin-top:8px}';
(d.head||root).appendChild(st);
function show(){
if(d.getElementById('gate'))return;
var g=d.createElement('div');g.id='gate';
g.innerHTML='<form><h1>Přijímačky z matematiky</h1><p>Zadej heslo pro vstup</p><input type="password" id="gpw" placeholder="Heslo" autocomplete="current-password" autofocus><button type="submit">Vstoupit</button><div class="err" id="gerr"></div></form>';
d.body.appendChild(g);
var f=g.querySelector('form');
f.onsubmit=function(e){e.preventDefault();var v=g.querySelector('#gpw').value;
if(sha('cermat|'+v.trim())===H){try{localStorage.setItem(K,H)}catch(x){}root.className=root.className.replace(' locked','');g.remove();st.remove()}
else{g.querySelector('#gerr').textContent='Špatné heslo';g.querySelector('#gpw').select()}};
setTimeout(function(){var i=g.querySelector('#gpw');if(i)i.focus()},50)}
if(d.body)show();else d.addEventListener('DOMContentLoaded',show);
})();
