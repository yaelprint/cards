(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],sleep=ms=>new Promise(r=>setTimeout(r,ms));
const toast=(m,t='info',ms=3500)=>{const c=$('#toasts'),e=document.createElement('div');e.className='toast '+t;e.textContent=m;c.append(e);while(c.children.length>3)c.firstChild.remove();setTimeout(()=>e.remove(),ms)};
const busy=m=>{$('#loadTx').textContent=m;$('#load').classList.add('on')},idle=()=>$('#load').classList.remove('on');

/* ---------- datos ---------- */
const FONTS=['Poppins:wght@400;700;900','Bebas Neue','Cinzel:wght@400;700;900','Orbitron:wght@400;700;900','Playfair Display:wght@400;700;900','JetBrains Mono:wght@400;700','Anton','Oswald:wght@400;700','Bangers','Permanent Marker','Rajdhani:wght@400;700','Righteous','Press Start 2P','Metal Mania','Creepster','Pacifico','Abril Fatface','Russo One','Black Ops One','Teko:wght@400;700','Staatliches','Lobster','Audiowide','Cormorant Garamond:wght@400;700','Kaushan Script','Special Elite','Unbounded:wght@400;700;900','Shojumaru','Dela Gothic One','Rampart One','Reggae One','Zen Antique','Bungee','Monoton','Nosifer','Eater','Butcherman','UnifrakturCook:wght@700','New Rocker','Chakra Petch:wght@400;700','Exo 2:wght@400;700;900','Michroma','Squada One','Fredericka the Great','Luckiest Guy','Passion One:wght@400;700','Alfa Slab One','Archivo Black','Big Shoulders Display:wght@400;800','Gloria Hallelujah'];
const FN=FONTS.map(f=>f.split(':')[0]),FW=Object.fromEntries(FONTS.map(f=>[f.split(':')[0],f.includes(':')?700:400]));
const lk=document.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?'+FONTS.map(f=>'family='+f.replace(/ /g,'+')).join('&')+'&display=swap';document.head.append(lk);
const PRESETS={
 cinematic:['linear-gradient(to bottom,rgba(26,0,51,.2),rgba(0,0,0,.4) 40%,rgba(0,0,0,.95) 80%,#000)','linear-gradient(135deg,#1a0033,#003366,#000)'],
 neon:['linear-gradient(135deg,rgba(255,0,110,.35),rgba(131,56,236,.35) 50%,rgba(0,0,0,.9))','linear-gradient(135deg,#ff006e,#8338ec,#3a86ff)'],
 manga:['linear-gradient(to top,#000 20%,transparent 70%)','linear-gradient(135deg,#fff,#888,#000)'],
 warm:['linear-gradient(to bottom,rgba(255,77,0,.15),rgba(0,0,0,.85) 70%,#000)','linear-gradient(135deg,#ff4d00,#ff8800,#ffcc00)'],
 minimal:['linear-gradient(to top,#fff 15%,rgba(255,255,255,.9) 30%,transparent 60%)','linear-gradient(135deg,#f0f0f0,#b0b0b0,#606060)'],
 sakura:['linear-gradient(to bottom,rgba(255,150,200,.15),rgba(60,0,40,.88) 70%,#1a0014)','linear-gradient(135deg,#ffc2e2,#ff6fa8,#7a1f5c)'],
 ocean:['linear-gradient(to bottom,rgba(0,120,255,.15),rgba(0,10,40,.9) 70%,#00040f)','linear-gradient(135deg,#00c6ff,#0072ff,#001a4d)'],
 blood:['linear-gradient(to bottom,rgba(150,0,0,.25),rgba(20,0,0,.92) 70%,#000)','linear-gradient(135deg,#ff1e1e,#8b0000,#1a0000)']};
const RATIOS={'2:3':[400,600],'3:4':[400,533],'1:1':[400,400],'9:16':[400,711],'4:5':[400,500]};
const TAGC=['#ff4757','#3742fa','#2ed573','#ffa502','#e84393','#6366f1','#00b894','#fdcb6e'];
const STC={'EN EMISIÓN':'#ff4757','COMPLETADO':'#2ed573','PAUSA':'#ffa502','CANCELADO':'#747d8c','PRÓXIMAMENTE':'#3742fa'};
const GES={Action:'Acción',Adventure:'Aventura',Comedy:'Comedia',Drama:'Drama',Fantasy:'Fantasía',Horror:'Terror',Mecha:'Mecha','Mahou Shoujo':'Magia',Music:'Música',Mystery:'Misterio',Psychological:'Psicológico',Romance:'Romance','Sci-Fi':'Ciencia ficción','Slice of Life':'Vida cotidiana',Sports:'Deportes',Supernatural:'Sobrenatural',Thriller:'Suspenso',Ecchi:'Ecchi',Isekai:'Isekai',Historical:'Histórico',Martial_Arts:'Artes marciales','Martial Arts':'Artes marciales',School:'Escolar',Reincarnation:'Reencarnación'};
const DEF={title:'El Regreso del Rey Demonio',genres:'Acción, Fantasía, Reencarnación',synopsis:'Tras caer en la batalla final, el Rey Demonio despierta mil años después en el cuerpo de un simple estudiante. Ahora debe recuperar su poder antes de que los cielos lo descubran.',tags:'#overpowered #venganza #sistema',status:'EN EMISIÓN',vol:0,rating:0,rmode:'stars',tcol:'#ffffff',gcol:'#6366f1',ocol:'#000000',preset:'cinematic',font:'Poppins',bfont:'Poppins',tsize:32,bright:100,contrast:100,blur:0,image:'',ratio:'2:3',quality:2,format:'png',glow:false,tilt:true,grid:false,drag:false,pos:{},theme:'light',mark:'',wmpos:'br',wmsize:12,wmop:70,wmcol:'#ffffff',wmImg:'',align:'left',caps:false,lsp:0,ovp:100};
const KEY='manhwa-studio-v3';let S={...DEF,pos:{}};
const slug=t=>(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'');
const tagList=s=>(s||'').split(/[\s,]+/).filter(Boolean).map(t=>t.startsWith('#')?t:'#'+t).filter(t=>t.length>1);

/* ---------- red ---------- */
async function J(url,opt={},ms=20000){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(url,{...opt,signal:c.signal});if(!r.ok)throw new Error('HTTP '+r.status);return r}finally{clearTimeout(t)}}
const clean=s=>(s||'').replace(/<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,'').replace(/\(Source:[^)]*\)/gi,'').replace(/\[Written by[^\]]*\]/gi,'').replace(/\s+/g,' ').trim();
function short(s,n=260){if(s.length<=n)return s;const c=s.slice(0,n),i=Math.max(c.lastIndexOf('. '),c.lastIndexOf('! '),c.lastIndexOf('? '));return i>n*.45?c.slice(0,i+1):c.replace(/\s\S*$/,'')+'…'}
const normSt=s=>{s=(s||'').toLowerCase();return/releas|publish|current|ongoing/.test(s)?'EN EMISIÓN':/finish|complet/.test(s)?'COMPLETADO':/hiatus|pause/.test(s)?'PAUSA':/cancel|discontin/.test(s)?'CANCELADO':/not_yet|upcoming|tba/.test(s)?'PRÓXIMAMENTE':''};
async function tr(t){ // traducción: Google (gtx) → MyMemory → original
  if(!t)return t;const parts=t.match(/[^.!?]+[.!?]*\s*/g)||[t],ch=[];let cur='';
  parts.forEach(p=>{if((cur+p).length>400){if(cur)ch.push(cur);cur=p}else cur+=p});if(cur)ch.push(cur);
  let out='';
  for(const c of ch){
    try{const d=await(await J('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=es&dt=t&q='+encodeURIComponent(c),{},12000)).json();out+=d[0].map(x=>x[0]).join('')}
    catch(e){try{const d=await(await J('https://api.mymemory.translated.net/get?langpair=en|es&q='+encodeURIComponent(c),{},12000)).json();out+=d.responseData.translatedText}catch(e2){out+=c}}
  }return out.trim()}
async function gEs(gs){const k=gs.filter(g=>!GES[g]);let m={};if(k.length){const t=(await tr(k.join(', '))).split(/,\s*/);k.forEach((g,i)=>m[g]=(t[i]||g).replace(/^./,x=>x.toUpperCase()))}return gs.map(g=>GES[g]||m[g])}
/* Cada proveedor devuelve {title,image,desc,genres,status,score(0-10)} */
const P={
 async anilist(q){const r=await J('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({query:'query($q:String){Page(perPage:12){media(search:$q,type:MANGA,sort:SEARCH_MATCH){title{romaji english}coverImage{extraLarge large}description(asHtml:false)genres status averageScore}}}',variables:{q}})});const d=await r.json();return d.data.Page.media.map(m=>({title:m.title.english||m.title.romaji,image:m.coverImage.extraLarge||m.coverImage.large,desc:clean(m.description),genres:m.genres||[],status:m.status,score:m.averageScore?m.averageScore/10:0})).filter(x=>x.image)},
 async kitsu(q){const d=await(await J('https://kitsu.io/api/edge/manga?filter[text]='+encodeURIComponent(q)+'&page[limit]=12&include=genres')).json(),g={};(d.included||[]).forEach(x=>g[x.id]=x.attributes.name);return d.data.map(m=>{const a=m.attributes;return{title:a.titles?.en||a.canonicalTitle,image:a.posterImage?.large||a.posterImage?.original,desc:clean(a.synopsis),genres:(m.relationships?.genres?.data||[]).map(r=>g[r.id]).filter(Boolean),status:a.status,score:a.averageRating?+a.averageRating/10:0}}).filter(x=>x.image)},
 async mal(q){const d=await(await J('https://api.jikan.moe/v4/manga?limit=12&sfw=true&order_by=members&sort=desc&q='+encodeURIComponent(q))).json();return d.data.map(m=>({title:m.title_english||m.title,image:m.images?.jpg?.large_image_url||m.images?.jpg?.image_url,desc:clean(m.synopsis),genres:[...(m.genres||[]),...(m.themes||[])].map(x=>x.name),status:m.status,score:+m.score||0})).filter(x=>x.image)},
 async mangadex(q){const d=await(await J('https://api.mangadex.org/manga?limit=12&includes[]=cover_art&order[relevance]=desc&contentRating[]=safe&contentRating[]=suggestive&title='+encodeURIComponent(q))).json();return(d.data||[]).map(m=>{const a=m.attributes,cv=(m.relationships||[]).find(r=>r.type==='cover_art'),f=cv?.attributes?.fileName;return{title:a.title?.en||Object.values(a.title||{})[0]||'Sin título',image:f?`https://uploads.mangadex.org/covers/${m.id}/${f}.512.jpg`:null,desc:clean(a.description?.en||a.description?.es||''),genres:(a.tags||[]).filter(t=>t.attributes.group==='genre').map(t=>t.attributes.name.en),status:a.status,score:0}}).filter(x=>x.image)},
 async mangaupdates(q){const d=await(await J('https://api.mangaupdates.com/v1/series/search',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({search:q,perpage:12})})).json();return(d.results||[]).map(({record:m})=>({title:m.title,image:m.image?.url?.original||m.image?.url?.thumb,desc:clean(m.description),genres:(m.genres||[]).map(g=>g.genre),status:'',score:+m.bayesian_rating||0})).filter(x=>x.image)},
 async shikimori(q){const d=await(await J('https://shikimori.one/api/mangas?limit=12&order=popularity&search='+encodeURIComponent(q))).json();const st={released:'finished',ongoing:'releasing',anons:'not_yet_published',paused:'hiatus',discontinued:'discontinued'};return d.map(m=>({title:m.name,image:m.image?.original?'https://shikimori.one'+m.image.original:null,desc:'',genres:[],status:st[m.status]||'',score:+m.score||0})).filter(x=>x.image)},
 async wiki(q){const d=await(await J('https://es.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=12&gsrsearch='+encodeURIComponent(q+' manhwa OR manga OR webtoon')+'&prop=pageimages|extracts&piprop=original&exintro=1&explaintext=1&exchars=500')).json();return Object.values(d.query?.pages||{}).sort((a,b)=>a.index-b.index).map(p=>({title:p.title,image:p.original?.source,desc:clean(p.extract),genres:[],status:'',score:0})).filter(x=>x.image)}};
const ORDER=['anilist','kitsu','mal','mangadex','mangaupdates','shikimori','wiki'];
async function toData(url,ms=25000){const e=encodeURIComponent(url),L=[url,'https://wsrv.nl/?url='+e,'https://api.allorigins.win/raw?url='+e,'https://api.codetabs.com/v1/proxy?quest='+e,'https://thingproxy.freeboard.io/fetch/'+url];if(/anilist\.co/.test(url))L.shift();for(const u of L){try{const b=await(await J(u,{},ms)).blob();return await new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(b)})}catch(e){}}return url}
async function altCover(t){for(const k of ['kitsu','mal','mangadex','mangaupdates']){try{const r=await P[k](t);for(const x of r.slice(0,2)){const d=await toData(x.image,8000);if(d.startsWith('data:'))return d}}catch(e){}}return null}
async function setImage(url,ms,title){S.image=url.startsWith('data:')?url:await toData(url,ms);
  if(!S.image.startsWith('data:')&&title){busy('Buscando una portada exportable…');const d=await altCover(title);if(d){S.image=d;toast('La portada original bloquea la exportación; usé otra fuente.','info',7000)}}
  render();save();if(!S.image.startsWith('data:'))toast('La portada se ve, pero el navegador no permite exportarla. Descárgala y usa "Subir".','error',8000)}
async function useItem(it,fill=true){
  busy('Aplicando portada…');
  try{await setImage(it.image,undefined,it.title);
    if(fill){busy('Traduciendo al español…');S.title=it.title;
      const g=(await gEs((it.genres||[]).slice(0,5)));if(g.length){S.genres=g.join(', ');S.tags=g.slice(0,3).map(x=>'#'+slug(x)).filter(x=>x.length>1).join(' ')+' #manhwa'}
      if(it.desc)S.synopsis=short(await tr(short(it.desc,650)),290);
      S.status=normSt(it.status);
      S.rating=it.score?Math.round(Math.min(10,+it.score)*10)/10:0}
    sync();render();save();toast('Listo: '+it.title,'success');return true}
  catch(e){toast('Error: '+e.message,'error');return false}finally{idle()}}

/* ---------- render ---------- */
const filt=()=>`${S.preset==='manga'?'grayscale(1) contrast(1.3) ':''}brightness(${S.bright}%) contrast(${S.contrast}%) blur(${S.blur}px)`;
function renderWM(){
  const wm=$('#wm'),has=!!(S.mark||S.wmImg),k=[S.mark,S.wmpos,S.wmsize,S.wmImg.length].join('|');
  wm.className='wm '+S.wmpos;wm.style.display=has?'':'none';wm.style.opacity=S.wmop/100;wm.style.color=S.wmcol;wm.style.fontSize=S.wmsize+'px';
  if(wm._k===k)return;wm._k=k;wm.innerHTML='';if(!has)return;
  const unit=()=>{const u=document.createElement('span');u.className='wu';if(S.wmImg){const i=new Image();i.src=S.wmImg;i.style.height=S.wmsize*2+'px';u.append(i)}if(S.mark){const t=document.createElement('span');t.textContent=S.mark;u.append(t)}return u};
  if(S.wmpos==='tile')for(let i=0;i<60;i++)wm.append(unit());else wm.append(unit())}
function render(){
  const c=$('#card'),pr=PRESETS[S.preset]||PRESETS.cinematic,light=S.preset==='minimal';
  const T=$('#dTitle');T.textContent=S.title||'Título del Manhwa';
  Object.assign(T.style,{color:light&&S.tcol==='#ffffff'?'#111':S.tcol,fontFamily:`'${S.font}',sans-serif`,fontWeight:FW[S.font]||400,fontSize:S.tsize+'px',textShadow:S.glow?'0 0 20px currentColor,0 0 40px currentColor':'none'});
  const sy=$('#dSyn');sy.textContent=S.synopsis||'Sinopsis…';sy.style.fontFamily=`'${S.bfont}',sans-serif`;sy.style.color=light?'#333':'rgba(255,255,255,.9)';
  const gn=$('#dGen');gn.innerHTML='';(S.genres||'').split(',').map(x=>x.trim()).filter(Boolean).forEach(g=>{const e=document.createElement('span');e.textContent=g;e.style.background=S.gcol;gn.append(e)});
  const tg=$('#dTags');tg.innerHTML='';tagList(S.tags).forEach((t,i)=>{const e=document.createElement('span');e.textContent=t;e.style.background=TAGC[i%8];tg.append(e)});
  const st=$('#dStatus');st.style.display=S.status?'inline-block':'none';st.textContent=S.status;st.style.background=STC[S.status]||'#ff4757';
  const v=$('#dVol');v.style.display=S.vol>0?'inline-block':'none';v.textContent='VOL. '+S.vol;v.style.background=`hsl(${(S.vol*47+200)%360} 75% 45%)`;
  const rt=$('#dRate'),rv=Math.max(0,Math.min(10,+S.rating||0));
  rt.innerHTML=rv>0?(S.rmode==='badge'?`<span class="rb2">★ ${rv.toFixed(1)}</span>`:`<span class="stars"><span class="sg">★★★★★</span><span class="sf" style="width:${rv*10}%">★★★★★</span></span><b>${rv.toFixed(1)}</b>`):'';
  c.classList.toggle('grid',S.grid);c.classList.toggle('drag',S.drag);$('#dragBtn').classList.toggle('on',S.drag);
  $('#ov').style.background=`${pr[0]},linear-gradient(${S.ocol}26,${S.ocol}26)`;
  const bg=$('#bg');bg.style.backgroundImage=S.image?`url("${S.image}")`:pr[1];bg.style.filter=S.image?filt():'none';
  const [w,h]=RATIOS[S.ratio]||RATIOS['2:3'];c.style.width=w+'px';c.style.height=h+'px';
  $('#sSize').textContent=`${w}×${h}`;$('#sQ').textContent=S.quality+'x · '+S.format.toUpperCase();
  ['status','vol','rating','genres','title','synopsis','tags'].forEach(l=>{const e=$('#l-'+l),p=S.pos[l];if(p){e.style.position='absolute';e.style.left=p.x+'%';e.style.top=p.y+'%';e.style.right=e.style.bottom='auto';e.style.width=p.w+'%'}else e.style.cssText=''});
  $('#l-rating').style.display=rv>0?'':'none';
  T.style.textTransform=S.caps?'uppercase':'none';T.style.letterSpacing=S.lsp+'px';$('.stack').style.textAlign=S.align;sy.style.textAlign=S.align==='left'?'justify':S.align;gn.style.justifyContent=tg.style.justifyContent=rt.style.justifyContent={left:'flex-start',center:'center',right:'flex-end'}[S.align];$('#ov').style.opacity=S.ovp/100;
  renderWM();
  $$('[data-o]').forEach(s=>s.textContent=S[s.dataset.o]+(s.dataset.u||''));
  document.documentElement.dataset.theme=S.theme;$('#themeBtn .m').textContent=S.theme==='light'?'dark_mode':'light_mode';
  $$('.pb').forEach(b=>b.classList.toggle('on',b.dataset.p===S.preset));$$('.rb').forEach(b=>b.classList.toggle('on',b.dataset.r===S.ratio));
}
function sync(){$$('[data-k]').forEach(el=>{const v=S[el.dataset.k];if(el.type==='checkbox')el.checked=!!v;else el.value=v})}
let st_;const save=()=>{hist();clearTimeout(st_);st_=setTimeout(()=>{try{const o={...S};if(o.image.length>9e5)o.image='';if(o.wmImg.length>9e5)o.wmImg='';localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}},700)};
$$('[data-k]').forEach(el=>{const f=()=>{const k=el.dataset.k;S[k]=el.type==='checkbox'?el.checked:(el.type==='range'||el.type==='number'||el.dataset.n!==undefined)?+el.value:el.value;render();save()};el.oninput=el.onchange=f});

/* ---------- UI ---------- */
$$('.fs').forEach(s=>FN.forEach(n=>{const o=document.createElement('option');o.value=n;o.textContent=n;o.style.fontFamily=`'${n}'`;s.append(o)}));
Object.entries(PRESETS).forEach(([k,v])=>{const b=document.createElement('button');b.className='pb';b.dataset.p=k;b.style.background=v[1];b.textContent=k[0].toUpperCase()+k.slice(1);b.onclick=()=>{S.preset=k;render();save()};$('#presets').append(b)});
Object.entries(RATIOS).forEach(([k,[w,h]])=>{const b=document.createElement('button');b.className='rb';b.dataset.r=k;b.innerHTML=`<div style="aspect-ratio:${w}/${h}"></div>${k}`;b.onclick=()=>{S.ratio=k;render();save();setTimeout(fit,50)};$('#ratios').append(b)});
const mob=()=>matchMedia('(max-width:960px)').matches,side=o=>document.body.classList.toggle('side-open',o);
$$('.tab').forEach(t=>t.onclick=()=>{$$('.tab').forEach(x=>x.classList.toggle('on',x===t));$$('.pn').forEach(p=>p.classList.toggle('on',p.dataset.p===t.dataset.t));$('#phT').textContent=t.querySelector('span').textContent;side(0);$('#drawer').classList.add('open');setTimeout(fit,300)});
let prov='anilist';
$$('.st').forEach(t=>t.onclick=()=>{$$('.st').forEach(x=>x.classList.toggle('on',x===t));const s=t.dataset.s;if(P[s])prov=s;const k=P[s]?'search':s;$$('.sp2').forEach(p=>p.classList.toggle('on',p.dataset.k2===k))});
$('#menu').onclick=()=>{if(mob())side(!document.body.classList.contains('side-open'));else{document.body.classList.toggle('compact');setTimeout(fit,320)}};$('#scrim').onclick=()=>side(0);$('#closeSheet').onclick=()=>{$('#drawer').classList.remove('open');setTimeout(fit,300)};if(innerWidth<1200)document.body.classList.add('compact');addEventListener('keydown',e=>{if(e.key==='Escape')side(0)});
$('#themeBtn').onclick=()=>{S.theme=S.theme==='light'?'dark':'light';render();save()};
$('#resetBtn').onclick=()=>{if(!confirm('¿Reiniciar todos los cambios?'))return;S={...DEF,pos:{}};localStorage.removeItem(KEY);sync();render();fit();hist()};
$('#imgFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{S.image=r.result;render();save();toast('Imagen cargada','success')};r.readAsDataURL(f)};
$('#wmFile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const r=new FileReader();r.onload=()=>{S.wmImg=r.result;render();save();toast('Logo cargado','success')};r.readAsDataURL(f)};
$('#wmClear').onclick=()=>{S.wmImg='';render();save()};
$('#urlBtn').onclick=async()=>{const u=$('#imgUrl').value.trim();if(!u)return toast('Pega una URL válida','error');busy('Cargando imagen…');await setImage(u);idle();toast('Imagen aplicada','success')};

async function search(){const q=$('#sq').value.trim();if(!q)return;const R=$('#res');R.innerHTML='<p class="hint">Buscando…</p>';
  try{const r=await P[prov](q);if(!r.length){R.innerHTML='<p class="hint">Sin resultados. Prueba otra fuente.</p>';return}
    R.innerHTML='';r.forEach(it=>{const d=document.createElement('div'),im=new Image(),t=document.createElement('div');d.className='rs';im.loading='lazy';im.alt='';im.src=it.image;t.textContent=it.title+(it.score?'  ★'+(+it.score).toFixed(1):'');d.append(im,t);d.onclick=()=>useItem(it,$('#fillData').checked);R.append(d)})}
  catch(e){R.innerHTML='<p class="hint" style="color:#ea4335">No se pudo buscar ('+e.message+'). Prueba otra fuente.</p>'}}
$('#sBtn').onclick=search;$('#sq').onkeydown=e=>{if(e.key==='Enter')search()};

/* ---------- IA ---------- */
async function ask(p){
  const seed=Math.floor(Math.random()*1e6);
  try{const d=await(await J('https://text.pollinations.ai/openai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'openai',seed,messages:[{role:'user',content:p}]})},45000)).json();const t=d.choices?.[0]?.message?.content;if(t)return t.trim()}catch(e){}
  return(await(await J('https://text.pollinations.ai/'+encodeURIComponent(p)+'?model=openai&seed='+seed,{},45000)).text()).trim()}
const pick=(a,n)=>[...a].sort(()=>Math.random()-.5).slice(0,n);
const QUOTES=['Mil años no bastan para borrar mi nombre.','Si el mundo me niega, lo reescribiré.','No volví para sobrevivir, volví para gobernar.','Cada derrota fue una lección que aún no cobré.','Que tiemblen los cielos: he despertado.'];
const parseTags=r=>{let m=r.match(/#[\p{L}\p{N}_]+/gu);if(!m)m=r.split(/[\s,\n]+/).map(w=>w.replace(/[^\p{L}\p{N}_]/gu,'')).filter(w=>w.length>1).slice(0,5).map(w=>'#'+w.toLowerCase());if(!m.length)m=['#manhwa'];return[...new Set(m.map(x=>x.toLowerCase()))].slice(0,5).join(' ')};
const localTags=()=>{const base=(S.genres||'').split(',').map(x=>slug(x)).filter(Boolean).map(x=>'#'+x),ex=['webtoon','manhwa','recomendado','imperdible','epico','trending','lectura','adictivo','topmanhwa','sinfiltro'].map(x=>'#'+x);return[...pick(base,2),...pick(ex,3)].join(' ')};
let off=false;const T=async(p,fb)=>{try{return await ask(p)}catch(e){off=true;return fb()}};
const hex=h=>{const a=.8*Math.min(.55,1-.55),f=n=>{const k=(n+h/30)%12;return Math.round(255*(.55-a*Math.max(-1,Math.min(k-3,9-k,1))))};return'#'+[f(0),f(8),f(4)].map(x=>x.toString(16).padStart(2,'0')).join('')};
async function aiDo(a){const t=S.title,g=S.genres;
  if(a==='genres'){const r=await T(`Genera 4-5 géneros cortos separados por coma para un manhwa titulado "${t}". Solo los géneros, sin explicación. Ejemplo: Acción, Fantasía, Reencarnación`,()=>pick(['Acción','Aventura','Fantasía','Drama','Sobrenatural','Romance','Misterio','Terror','Comedia','Ciencia ficción'],4).join(', '));S.genres=r.split('\n')[0].replace(/^[^:]{0,25}:\s*/,'').replace(/\.$/,'').trim()}
  else if(a==='synopsis'){const r=await T(`Escribe una sinopsis épica en español, máximo 260 caracteres, para un manhwa titulado "${t}" con géneros: ${g}. Solo la sinopsis, sin comillas.`,()=>`${t} sigue a un protagonista que, tras un giro del destino, debe enfrentar ${pick(['un poder oculto','una antigua profecía','un enemigo imposible','un sistema misterioso'],1)[0]} para proteger lo que más ama. Cada paso lo acerca a una verdad peligrosa.`);S.synopsis=short(r.replace(/^["']|["']$/g,''),290)}
  else if(a==='tags'){const r=await T(`Genera 4 o 5 hashtags distintos, cortos y en español para un manhwa titulado "${t}" con géneros: ${g}. Sinopsis: ${(S.synopsis||'').slice(0,160)}. Cada hashtag empieza con # y no lleva espacios ni tildes. Responde solo con los hashtags separados por espacios. Variante ${Math.floor(Math.random()*9999)}.`,localTags);S.tags=parseTags(r)}
  else if(a==='palette'){let h=0;for(const c of g+t)h=(h*31+c.charCodeAt(0))%360;S.gcol=hex(h);S.tcol=S.preset==='minimal'?'#111111':'#ffffff';S.ocol=hex((h+180)%360)}
  else if(a==='prompt'){const r=await T(`Write an English prompt (max 200 chars) to generate an epic manhwa cover illustration for: title "${t}", genres ${g}. Only the prompt.`,()=>`Epic manhwa cover art, ${g}, ${t}, dramatic lighting, highly detailed digital illustration, cinematic composition, vertical poster`);$('#aiPrompt').value=r.replace(/^["']|["']$/g,'')}
  else if(a==='quote'){const r=await T(`Escribe UNA frase épica corta (máx 80 caracteres) estilo manhwa para el protagonista de "${t}". Solo la frase.`,()=>pick(QUOTES,1)[0]);toast('💬 '+r.replace(/^["']|["']$/g,''),'info',7000)}}
$$('[data-ai]').forEach(b=>b.onclick=async()=>{off=false;busy('IA trabajando…');try{await aiDo(b.dataset.ai);sync();render();save();if(off)toast('IA en línea no disponible: usé el generador local','info');else if(b.dataset.ai!=='quote')toast('Listo','success')}catch(e){toast('Error: '+e.message,'error')}finally{idle()}});
async function findFirst(q,first){let r=[];const ord=first?[first,...ORDER.filter(k=>k!==first)]:ORDER;for(const k of ord){try{r=await P[k](q);if(r.length)return r}catch(e){}}return[]}
$('#fillAll').onclick=async()=>{busy('Buscando datos reales…');off=false;try{const r=await findFirst(S.title,'anilist');
  if(r.length){idle();await useItem(r[0],true)}else{for(const a of ['genres','synopsis','tags','prompt'])await aiDo(a);sync();render();save();toast(off?'Sin coincidencias; usé el generador local':'Completado con IA','success')}}catch(e){toast('Error: '+e.message,'error')}finally{idle()}};
$('#aiSug').onclick=()=>{$('#aiPrompt').value=`Epic manhwa cover art, ${S.genres}, ${S.title}, dramatic lighting, highly detailed digital illustration, cinematic composition, vertical poster`;toast('Prompt creado','success')};
$('#aiImg').onclick=async()=>{const p=$('#aiPrompt').value.trim()||`${S.title} ${S.genres} epic manhwa cover art, highly detailed`;busy('Generando portada… (10-40 s)');
  await setImage(`https://image.pollinations.ai/prompt/${encodeURIComponent(p)}?width=832&height=1248&model=flux&nologo=true&seed=${Math.floor(Math.random()*1e6)}`,70000);idle();toast('Portada generada','success')};

/* ---------- exportar ---------- */
function bake(){return new Promise(ok=>{const im=new Image();if(!S.image.startsWith('data:'))im.crossOrigin='anonymous';im.onload=()=>{const [w,h]=RATIOS[S.ratio],k=2,c=document.createElement('canvas');c.width=w*k;c.height=h*k;const x=c.getContext('2d');x.filter=filt();const r=Math.max(c.width/im.width,c.height/im.height),dw=im.width*r,dh=im.height*r;x.drawImage(im,(c.width-dw)/2,(c.height-dh)/2,dw,dh);try{ok(c.toDataURL('image/jpeg',.95))}catch(e){ok(null)}};im.onerror=()=>ok(null);im.src=S.image})}
async function shot(scale){
  const c=$('#card'),w=$('#wrap'),bg=$('#bg'),t0=c.style.transform,t1=w.style.transform,cl=c.className,bi=bg.style.backgroundImage,bf=bg.style.filter;
  c.style.transform=w.style.transform='none';c.classList.remove('tilting','drag','grid');
  try{await Promise.all([`${FW[S.font]} 20px "${S.font}"`,`400 14px "${S.bfont}"`].map(f=>document.fonts.load(f).catch(()=>{})));
    if(S.image&&!S.image.startsWith('data:'))S.image=await toData(S.image,15000);
    if(S.image){const b=await bake();if(!b)throw new Error('no se pudo incrustar la portada (CORS)');bg.style.backgroundImage=`url("${b}")`;bg.style.filter='none'}
    await sleep(120);return await html2canvas(c,{scale,useCORS:true,backgroundColor:null,logging:false,imageTimeout:20000})}
  finally{c.style.transform=t0;w.style.transform=t1;c.className=cl;bg.style.backgroundImage=bi;bg.style.filter=bf}}
const mime=()=>S.format==='jpeg'?'image/jpeg':'image/png',ext=()=>S.format==='jpeg'?'jpg':'png';
const save2=(href,name)=>{const a=document.createElement('a');a.href=href;a.download=name;a.click()};
async function dl(){busy('Renderizando card…');try{const c=await shot(S.quality);save2(c.toDataURL(mime(),.92),`${slug(S.title)||'manhwa'}${S.vol?'-vol'+S.vol:''}-${S.quality}x.${ext()}`);toast('¡Card descargada!','success')}catch(e){toast('Error al exportar: '+e.message+'. Si usas una URL externa, prueba subir la imagen.','error',6000)}finally{idle()}}
$('#dlBtn').onclick=$('#dlBtn2').onclick=$('#fab').onclick=dl;

/* ---------- cards automáticas (galería) ---------- */
let GAL=[];
const loadSnap=j=>{const o=JSON.parse(j);S={...DEF,...o,pos:o.pos||{}};sync();render();save();fit()};
function renderGal(){const g=$('#gal');g.innerHTML='';
  GAL.forEach((it,i)=>{const d=document.createElement('div'),im=new Image(),x=document.createElement('button');d.className='gi';im.src=it.thumb;im.title=it.title;im.onclick=()=>loadSnap(it.s);
    x.className='gx';x.title='Eliminar esta card';x.innerHTML='<i class="m">close</i>';x.onclick=e=>{e.stopPropagation();GAL.splice(i,1);renderGal()};d.append(im,x);g.append(d)});
  $('#delPrev').style.display=$('#zipBtn').style.display=GAL.length?'flex':'none'}
$('#delPrev').onclick=()=>{if(!GAL.length)return;const it=GAL.pop();renderGal();toast('Eliminada: '+it.title,'info')};
$('#autoGo').onclick=async()=>{
  const q=$('#autoQ').value.trim()||S.title;busy('Buscando en '+$('#autoProv').selectedOptions[0].text+'…');
  try{const r=await findFirst(q,$('#autoProv').value);
    if(!r.length)throw new Error('Sin resultados para "'+q+'"');
    idle();if(!await useItem(r[0],true))return;
    busy('Creando card…');const c=await shot(.5);
    GAL.push({s:JSON.stringify(S),title:S.title,thumb:c.toDataURL('image/jpeg',.8)});if(GAL.length>30)GAL.shift();
    renderGal();toast('Card creada: '+S.title+'. Toca la miniatura para editarla.','success')}
  catch(e){toast(e.message,'error')}finally{idle()}};
$('#zipBtn').onclick=async()=>{if(!window.JSZip)return toast('JSZip no cargó; revisa tu conexión','error');if(!GAL.length)return;const z=new JSZip(),keep=JSON.stringify(S);
  try{for(let i=0;i<GAL.length;i++){busy(`Exportando card ${i+1} de ${GAL.length}…`);S={...DEF,...JSON.parse(GAL[i].s)};render();const c=await shot(S.quality),b=await new Promise(r=>c.toBlob(r,mime(),.92));z.file(`${String(i+1).padStart(2,'0')}-${slug(S.title)||'card'}.${ext()}`,b)}
    busy('Comprimiendo…');const blob=await z.generateAsync({type:'blob'});save2(URL.createObjectURL(blob),'cards-manhwa.zip');toast('ZIP descargado','success')}
  catch(e){toast('Error: '+e.message,'error')}finally{const o=JSON.parse(keep);S={...DEF,...o,pos:o.pos||{}};sync();render();idle()}};

/* ---------- mover / zoom / 3D ---------- */
$('#dragBtn').onclick=()=>{S.drag=!S.drag;sync();render();save()};
$('#resetPos').onclick=()=>{S.pos={};render();save()};
$$('.dg').forEach(el=>{let on=0,sx,sy,x0,y0;const card=$('#card'),l=el.dataset.l;
  el.onpointerdown=e=>{if(!S.drag)return;e.preventDefault();el.setPointerCapture(e.pointerId);const cr=card.getBoundingClientRect(),r=el.getBoundingClientRect();
    if(!S.pos[l]){S.pos[l]={x:(r.left-cr.left)/cr.width*100,y:(r.top-cr.top)/cr.height*100,w:r.width/cr.width*100};render()}
    on=1;sx=e.clientX;sy=e.clientY;x0=S.pos[l].x;y0=S.pos[l].y};
  el.onpointermove=e=>{if(!on)return;const cr=card.getBoundingClientRect();S.pos[l].x=Math.max(-5,Math.min(105,x0+(e.clientX-sx)/cr.width*100));S.pos[l].y=Math.max(-5,Math.min(105,y0+(e.clientY-sy)/cr.height*100));render()};
  el.onpointerup=()=>{on=0;save()}});
const card=$('#card');
card.onmousemove=e=>{if(!S.tilt||S.drag)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.classList.add('tilting');card.style.transform=`perspective(1400px) rotateX(${-y*10}deg) rotateY(${x*10}deg) scale(1.02)`};
card.onmouseleave=()=>{card.classList.remove('tilting');card.style.transform=''};
let Z=1;const setZ=z=>{Z=Math.max(.3,Math.min(2,z));$('#wrap').style.transform=`scale(${Z})`;$('#zl').textContent=Math.round(Z*100)+'%'};
function fit(){const s=$('#stage'),[w,h]=RATIOS[S.ratio];setZ(Math.min((s.clientWidth-40)/w,(s.clientHeight-40)/h,1.4))}
$('#zi').onclick=()=>setZ(Z+.1);$('#zo').onclick=()=>setZ(Z-.1);$('#zf').onclick=fit;
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(fit,150)});

/* ---------- inicio ---------- */
try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&typeof d==='object')S={...DEF,...d,pos:d.pos||{}}}catch(e){}
if(!localStorage.getItem(KEY)&&matchMedia('(prefers-color-scheme:dark)').matches)S.theme='dark';
/* ---------- deshacer, copiar, compartir, proyectos, atajos, zoom táctil ---------- */
let H=[],hi=-1,ht;const IM=[];
const snap=()=>{let i=IM.indexOf(S.image);if(i<0)i=IM.push(S.image)-1;return JSON.stringify({...S,image:i})};
function ub(){$('#undo').disabled=hi<1;$('#redo').disabled=hi>=H.length-1}
function hist(){clearTimeout(ht);ht=setTimeout(()=>{const j=snap();if(H[hi]===j)return;H=H.slice(0,hi+1);H.push(j);if(H.length>60)H.shift();hi=H.length-1;ub()},350)}
function go(d){clearTimeout(ht);const n=hi+d;if(n<0||n>=H.length)return;hi=n;const o=JSON.parse(H[hi]);o.image=IM[o.image];S={...DEF,...o};sync();render();save();ub();fit()}
$('#undo').onclick=()=>go(-1);$('#redo').onclick=()=>go(1);
const blobOf=async()=>{const c=await shot(S.quality);return new Promise(r=>c.toBlob(r,'image/png'))};
$('#copyBtn').onclick=async()=>{busy('Copiando…');try{await navigator.clipboard.write([new ClipboardItem({'image/png':await blobOf()})]);toast('Card copiada al portapapeles','success')}catch(e){toast('No se pudo copiar: '+e.message,'error')}finally{idle()}};
if(!navigator.share)$('#shareBtn').hidden=true;
$('#shareBtn').onclick=async()=>{busy('Preparando…');try{const f=new File([await blobOf()],(slug(S.title)||'card')+'.png',{type:'image/png'});if(!navigator.canShare||!navigator.canShare({files:[f]}))throw new Error('Tu navegador no permite compartir archivos');await navigator.share({files:[f],title:S.title})}catch(e){if(e.name!=='AbortError')toast(e.message,'error')}finally{idle()}};
$('#expProj').onclick=()=>{save2(URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'})),(slug(S.title)||'proyecto')+'.manhwa.json');toast('Proyecto guardado','success')};
$('#impProj').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;f.text().then(t=>{const o=JSON.parse(t);S={...DEF,...o,pos:o.pos||{}};sync();render();save();fit();toast('Proyecto abierto','success')}).catch(()=>toast('Archivo no válido','error'))};
$('#autoCol').onclick=()=>{if(!S.image.startsWith('data:'))return toast('Primero carga una portada','error');const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d');x.drawImage(im,0,0,24,24);const d=x.getImageData(0,0,24,24).data;let best=[99,102,241],bs=-1,r=0,g=0,b=0;for(let i=0;i<d.length;i+=4){const mx=Math.max(d[i],d[i+1],d[i+2]),sat=(mx-Math.min(d[i],d[i+1],d[i+2]))*(mx>60?1:.2);if(sat>bs){bs=sat;best=[d[i],d[i+1],d[i+2]]}r+=d[i];g+=d[i+1];b+=d[i+2]}const n=d.length/4,h=v=>Math.round(v).toString(16).padStart(2,'0');S.gcol='#'+best.map(h).join('');S.ocol='#'+[r/n,g/n,b/n].map(h).join('');sync();render();save();toast('Colores tomados de la portada','success')};im.src=S.image};
$('#gq').onkeydown=e=>{const v=e.target.value.trim();if(e.key!=='Enter'||!v)return;$('#sq').value=v;$('.tab[data-t=image]').click();search()};
addEventListener('keydown',e=>{const m=e.ctrlKey||e.metaKey,k=e.key.toLowerCase(),f=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
  if(m&&k==='s'){e.preventDefault();dl()}else if(f)return;
  else if(m&&k==='z'){e.preventDefault();go(e.shiftKey?1:-1)}else if(m&&k==='y'){e.preventDefault();go(1)}
  else if(k==='/'){e.preventDefault();$('#gq').focus()}else if(k==='+'||k==='=')setZ(Z+.1);else if(k==='-')setZ(Z-.1);else if(k==='0')fit()});
const stg=$('#stage'),ptr=new Map();let d0=1,z0=1;const dist=()=>{const[a,b]=[...ptr.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
stg.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();setZ(Z-e.deltaY*.003)}},{passive:false});
stg.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,e);if(ptr.size===2){d0=dist();z0=Z}});
stg.addEventListener('pointermove',e=>{if(ptr.has(e.pointerId)){ptr.set(e.pointerId,e);if(ptr.size===2)setZ(z0*dist()/d0)}});
['pointerup','pointercancel','pointerleave'].forEach(t=>stg.addEventListener(t,e=>ptr.delete(e.pointerId)));
sync();render();setTimeout(fit,60);hist();
})();
