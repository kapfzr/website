(function(){
'use strict';
var K=window.KONTEN||{berita:[],artikel:[]},lang='id',cur=0;
function $(s){return document.querySelector(s)}
function all(s){return Array.prototype.slice.call(document.querySelectorAll(s))}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function fmt(d){try{return new Date(d+'T00:00:00').toLocaleDateString(lang==='en'?'en-GB':'id-ID',{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}}
function mins(a){return Math.max(1,Math.round(a.isi.join(' ').split(/\s+/).length/200))}
function srt(l){return l.slice().sort(function(a,b){return a.tgl<b.tgl?1:-1})}
function href(j,it){return 'baca.html?j='+j+'&id='+encodeURIComponent(it.id)}
function lists(){
 all('[data-news]').forEach(function(box){box.innerHTML='';srt(K.berita).slice(0,+box.getAttribute('data-news')||99).forEach(function(it){var li=el('li'),t=el('time',null,fmt(it.tgl)),d=el('div'),a=el('a',null,it.judul);t.setAttribute('datetime',it.tgl);a.href=href('berita',it);d.appendChild(a);d.appendChild(el('p',null,it.ringkas));li.appendChild(t);li.appendChild(d);box.appendChild(li)})});
 all('[data-articles]').forEach(function(box){box.innerHTML='';srt(K.artikel).slice(0,+box.getAttribute('data-articles')||99).forEach(function(it){var c=el('article','card'),h=el('h3'),a=el('a',null,it.judul);a.href=href('artikel',it);h.appendChild(a);c.appendChild(el('span','k',it.kategori));c.appendChild(h);c.appendChild(el('p',null,it.ringkas));c.appendChild(el('span','m',fmt(it.tgl)+', '+mins(it)+(lang==='en'?' min read':' menit baca')));box.appendChild(c)})});
 var rd=$('#reader');
 if(rd){
  var q=new URLSearchParams(location.search),j=q.get('j')==='berita'?'berita':'artikel',it=(K[j]||[]).filter(function(x){return x.id===q.get('id')})[0];
  rd.innerHTML='';
  if(!it){rd.appendChild(el('h1',null,lang==='en'?'Page not found':'Halaman tidak ditemukan'));return}
  document.title=it.judul+' | Ferizna dan Rekan';
  rd.appendChild(el('p','k',j==='berita'?(lang==='en'?'News':'Berita'):it.kategori));
  rd.appendChild(el('h1',null,it.judul));
  rd.appendChild(el('p','meta',fmt(it.tgl)+(j==='artikel'?', '+mins(it)+(lang==='en'?' min read':' menit baca'):'')));
  it.isi.forEach(function(p){rd.appendChild(el('p',null,p))});
  if(j==='artikel')rd.appendChild(el('p','note',lang==='en'?'General information only, not audit, tax or legal advice for a specific situation. Contact us for advice on your circumstances. This article is published in Indonesian.':'Artikel ini berisi informasi umum dan bukan nasihat audit, pajak, atau hukum untuk kondisi tertentu. Hubungi kami untuk konsultasi sesuai situasi Anda.'));
 }
}
function tabs(){
 var tl=$('#tablist'),pn=$('#panel');if(!tl||!window.DATA)return;
 tl.innerHTML='';pn.innerHTML='';
 DATA.forEach(function(t,i){var b=el('button',null,t.n[lang]+' ('+t.c+')');b.type='button';b.id='tab'+i;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(i===cur));b.setAttribute('aria-controls','panel');b.onclick=function(){cur=i;tabs()};tl.appendChild(b)});
 pn.setAttribute('aria-labelledby','tab'+cur);
 DATA[cur].g.forEach(function(g){var d=el('div','grp'),u=el('ul');d.appendChild(el('h3',null,g.h[lang]+' ('+g.i.id.length+')'));g.i[lang].forEach(function(n){u.appendChild(el('li',null,n))});d.appendChild(u);pn.appendChild(d)});
}
function setLang(l){
 lang=l;document.documentElement.lang=l;
 all('[data-lang-btn]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-lang-btn')===l))});
 all('img[data-alt-id]').forEach(function(im){var a=im.getAttribute('data-alt-'+l);im.alt=a;});
 lists();tabs();
 try{localStorage.setItem('lang',l)}catch(x){}
}
all('[data-lang-btn]').forEach(function(b){b.onclick=function(){setLang(b.getAttribute('data-lang-btn'))}});
var bg=$('.burger'),nv=$('#nav');
if(bg&&nv){bg.onclick=function(){var o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',String(o))}}
all('[data-yr]').forEach(function(s){s.textContent=new Date().getFullYear()});
var f=$('#f');
if(f){f.onsubmit=function(ev){ev.preventDefault();var n=$('#n').value,e=$('#e').value,m=$('#m').value;var s=lang==='en'?'Inquiry from '+n:'Pertanyaan dari '+n;location.href='mailto:info@kapfzr.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(m+'\n\n'+n+'\n'+e)}}
var saved='id';try{saved=localStorage.getItem('lang')||'id'}catch(x){}
setLang(saved==='en'?'en':'id');

(function mountRimbaBadge(){
 if(document.getElementById('rimba-floating-credit'))return;
 var a=document.createElement('a');
 a.id='rimba-floating-credit';
 a.href='https://webrimba.my.id/';
 a.target='_blank';
 a.rel='noopener noreferrer';
 a.setAttribute('aria-label','Developed by Rimba WebStudio');
 a.style.cssText='position:fixed;left:12px;bottom:44px;z-index:999;display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:999px;background:rgba(11,37,69,.88);color:#e6eef8;border:1px solid rgba(96,165,250,.45);font-family:"Instrument Sans",system-ui,sans-serif;font-size:10.5px;line-height:1.2;letter-spacing:.01em;text-decoration:none;box-shadow:0 2px 8px rgba(11,37,69,.18);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);opacity:.86;transition:opacity .2s ease,transform .2s ease';
 var pre=document.createElement('span');
 pre.textContent='Developed by:';
 var brand=document.createElement('strong');
 brand.textContent='Rimba WebStudio';
 brand.style.cssText='font-weight:600;color:#93c5fd';
 a.appendChild(pre);
 a.appendChild(brand);
 a.addEventListener('mouseenter',function(){a.style.opacity='1';a.style.transform='translateY(-1px)'});
 a.addEventListener('mouseleave',function(){a.style.opacity='.86';a.style.transform='translateY(0)'});
 function add(){if(!document.getElementById('rimba-floating-credit')&&document.body)document.body.appendChild(a)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add,{once:true});
 else add();
})();
})();
