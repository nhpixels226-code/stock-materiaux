/* ========= Icônes matériaux ========= */
const _mi={
gravier:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEYAAAAwCAYAAACsVQxYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAxISURBVGhD7ZprbBxnGceZxDjxPJ1xGpdo3MySqR+2mPhlMTNmMYvGRDHLtsRkCxgn/aCErjaDFkgPUNpCCz1DaUtLS3l7gp7fQk9A6bmlB6AV5NAhy8QPU5eJ3Lf/38XzkCxuUaIcCu+dPDzPez/34br+1/9/3ff9lCWxEiuxEiuxEiuxEisfXh7gn4mJiTWjo6PfsZr7vQwPD39GYAzoajx69Kg/dOhQ4/z8/PNTU1PfCJrcn0VAJJ0/f963tLT45ORkJ9b4S5cu8bs6aHJ/lsOHD/fr8rW1tS4Sibienh7f3NzsOzo63p6dnX3p9OnTHwua3h/Fe79U8kk4ceLEu0eOHPFDQ0MOcLZs2eKamprczMyMn56e9m1tbWNi0Rv19fWfDbre22VwcLABCTU2Nnoxxum3S01NdTt37kRObmBgwFVUVHgB4i9cuOBV35GUlPSRoPu9VyYnJ5/q7u4u7u/v98eOHfMHDhxw+u2UU1x5ebkBVF1d7SQl19vb66LRqBOj3P79+31ubu6GYJh7rxw/fnyFJORramp8fn6+C9nS0NDgAGnPnj2urKzMCTQnKTnlG1dSUgJIJOQ/CtjnlXu+HAy3+Iui/hs5un1kZOT0+Pi4JVqY0dfXZ4yRZFxdXZ2TtOwZxgCYmOIKCgqclnUnUP3c3Bzy61W/RwXqJ4PhF1+RQ8sEypPt7e0LWmE8q05VVZWrrKw0Z7mQkBhkuaWuLnIDnNbWVnfw4EG7AyB5h72O6q6KdX8VeyaVpJ8MplpcRVF/TVG+Kqm8i0xwGNkgIS4kw529rU0yqnT5BYWWV2gLk/bt2+c6OzstB2mFctu2beOZjaAXqL6rq2tBcnsxLy/vc8GUi6NIEpnQH2fkhDknSTieySWhnJBOSkqaW/N6ojsglgCWWGH1AMQFQAADaGKeAah2LPU+KytrZTDl4ihyIEeO+9LSUgMF2VRWVrnCwiJH8sVxrVCuv6/fHVdOmZicuLFcIy+kJhkagPQ/deqU3QGGvQ8g6z3jC8fRn+v3l4Kp796iFPBTNm9KtFDfWDAwcEyOdLj09M3as5Sag2zoAEeJ2ZjBMs0SvXfvXnu3a9cusSnFkjAs2bp1q4FDrgJo5R1btchhStbntUn8QmDC3Ve0xH5KkfyLJONxlKiTcHfvLnNFRcUuI2OLgBg159nUhXIKE25V1V4B2a1kXG/Oj42NOeURYw7LN8Bwh4lIDsDYEKq/1+/CwIy7r4gJz8jI95ARTEAWjY1N7tVXV2jbn+V0ejZnYBIX+YM9C0yJROrFihyXmLhWzpcaWNSzWiExHSMMUBIzjEN6gAqD2DRqO3BVzHssMOXOFznwiHLCRgERL8Pm5YSH5uxboD+MaWtrt40cexSijlSQD+CQkIeHh2yPQ111dY2AOG4S44J5rGK8IwnTl/FZsWDdjh07jF2sVgL+T9oXvSzAHxeASwMT70xR1FZdvnzZnz17Fvl4Vh2iDCBEnA0cV2tri+Ub6pAD946OdmsLE7hwFkB5BxiAWVhYaKAgHd7DmMzMTGMLv2FlcEIHdA9b1fea5urVdec2g3LsZZZlDMQhHIAV5AzoDkDIBbbwnj0NFwm5p+ewi3ZFzXHeIwuAAhRWH8bI25FnkoM9jAdYgMM8rE70Q2a03759uyVktfOcy7TE/zYw8/YWOfRjrULn5DyGmOPBTvXG0koC5p3amWwACcdZtlmhsrKyjS0kWhymzZ49FQYE7MFxgKQfYyM/2l1f7QYMNJZ35mR+gqKEbAdQbSpLAlNvX5HBbPkvykmPgRgHa8gBGIfBRB/Kh7MAKC6wiD1NS0ur7YhZdXCmuLjYVddUu1+/FicgWgzQ3t5uJewOcxxmwSLAY1zmAjDGoD+JnWeAg12wRnNtWVhYWBaYfWuLdPyoJn5H4NgnhJAhXBibmJhozsIKwOJi2WVPUlRUZCsOIE1NnTAQyRmwBnAHhwZdanqG6xIzGLukhP1Mmj339vZYvgJ0Dpr0hSU8M25OTo4t5evXrzdgZI99+FJgdPpoeygw/9YUTfY1abtdKwBf2rRH2W2rBUl3fHzMIv3Si78UK1hGr9ObqOI4Tg4Pj1jEWU2QCCyBQUSbvAEjABB20Lcr2uWatOTDApI2KxFA0BYmsheiLbZs2rTZZWfnCMA+Gw8Z19bWWkKWNC/punWfLmT4JlYgEiVOQV1oHa4SkUid27WzzHIBrMBgopyWlu6SkzeoXVTLa5mxir4AClBEGOkBGO3JLdSRayKR/XJ60/tWLcAALFYk2tInL4/jRtQkCHsBjT4KpJ+fn2fV7BG7vxK48r8VgfCgEucrcvSwJLBWA8/KYT4lmAEYhnx4RhJEanZ21qKFA6wcyAjgcIZ9CXUzMzOWPAGG/owHA3AEqRUVl7hMJWbYAYMAkTkAAWmSU2Ai75AW88Km8vIKA4xkDojMR3vq2OsosP+fv0QIhB9evHjRTrNy1Mtpjv7mNBLAwJDOgIQhLS3NZgyOU4cEwuSJA3wA57TMGLzLzc01564v9a2WT363Ot6t35Bi4yFD2sJAnkMwuACUcQkEMgzZSx0rF5s/5uCSdPlLxLXx8aG1MzNDj8g9+6PfTRVR+Im5ubkVMvK7AmJajnkiS1IlysGSaHuPUDJEiWUZI5ESTtEWQ6kLD4DklvT0dGuDw7zPzs42OYTLMo4QANqSWLkDSnjiRn4cNAGeZ9oCBDYAGIHhN0xBnrA2KSlJ9dUK8qCPRjvfUmKeVtub+3QhZ9+4cuUKR/s/yKkpOWnfVog2EYPuGBHSH4NxCPYAGKCEyzjtiCbA8h6GsHoAQnx8vI3FM1KhH/MAPLte+gEIoMEO3lEf7n6pZ1zqCQIBQKqMlZ9f4BISEu3PM8xBDmtsaHSvx/9eoJZ6/lyjvrsDl/9z0cQfFWNKpVEvA+3TJAbjMIYSMbQergyAFTqUlZUlZxMEVI0ZTjuMCrOE/ALCK75cQANg0M5J4EmGgwqKL6ctym03nbmJEbYEPLlTQYajPXGhVfdg+lsNGPD57GUMVSVRIVSDDVULIXXA+WhooR8LtVK5yrBGhltocQyzGtnKPEqYPhIRY8Sw6iEKaHl/k3Tpn5nmDOx5yJPmeGhxDIoUeqB0pv0Rjh1UgtHf6fBmdkzEZQJfLxWjuhVKF7xGv/Z4b+U6p6q2gPK+TfO3PhELXaSgPzMLvlx4YPGMyYeJUcxaTVndsPY2Zh4VF3vI5/lOmVcFdB+ttACmNmzZ6c6sx8v8+fP/4qdq1bRJlz6FVYUl/fKOR7FPgWly/VjYhndnfIc1QvvZNKFhYUGQ+L1HBlsexZyiDaStkRrTlZJuijXgKLcYkpLS+8sXrz4rvT3OXPmxN/n5ObmjtADTXrBn7xQCdiGFCBQ19wZlXBTUVFhli9fbtT42VzEfSoYyscqzoEbVl/2uY/y7draWiZsFi5caLWqqsquKqBYaSChQMBAxgMDo1l5ecp1PVaal5eXXlJSkqZ55QhSRXl5ec3SpUsbda1u3rx5ObNmzRo9ZcqUl9PS0l6ZOXPmS87knklGRsZretG4goKCT0V3xpIlS77UH8osKyubsWjRos+zs7Mn5eTkTBLIz/SbrZUuk3E1lZWVrTLse8XwbeWMexiEgbTpGMa3FYXLHY35UZNvkUGVWVlZU6Vj9Z53586d+7EW5uvi4uLLK1assCBYIGAAQc/9res3ZXyr5lQig993U+4fMnz48GETJ058dfLkyaOmT58+Oj09fYxW6p3U1NTXk5OTX9GQp/8d+WjJzMx8Q4anFRUVFQtgQX5+frJWemRSUtIzbkgkkUQSSSSRRDIYZciQfwBnimZ/hh26QgAAAABJRU5ErkJggg==',
sable:'data:image/png;base64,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',
ciment:'data:image/png;base64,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'
};
function matIcon(nom){const n=nom.toLowerCase();let src;
  if(n.includes('gravier'))src=_mi.gravier;
  else if(n.includes('sable'))src=_mi.sable;
  else if(n.includes('ciment'))src=_mi.ciment;
  if(src)return `<img src="${src}" class="mic" alt="">`;
  return '<svg viewBox="0 0 24 24" class="mic" width="36" height="36" fill="var(--navy)"><rect x="3" y="8" width="18" height="13" rx="2" opacity=".45"/><path d="M7 8V5a5 5 0 0 1 10 0v3" fill="none" stroke="var(--navy)" stroke-width="2" opacity=".5"/></svg>'}

function gauge(stock,seuil){
  if(seuil<=0)return '';
  const pct=Math.max(0,Math.round((stock/seuil)*100));
  const r=26,cx=32,cy=32,sw=6;
  const circ=2*Math.PI*r;
  const fill=Math.min(pct,100)/100;
  const off=(circ*(1-fill)).toFixed(1);
  const col=pct>=100?'var(--ok)':pct>=50?'#eab308':'var(--bad)';
  const fs=pct>=1000?10:pct>=100?13:15;
  return `<svg viewBox="0 0 64 64" width="64" height="64">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--line)" stroke-width="${sw}"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}"
      stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off}"
      stroke-linecap="round" transform="rotate(-90 ${cx} ${cy})"/>
    <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central"
      font-size="${fs}" font-weight="700" fill="var(--ink)">${pct}%</text></svg>`}

/* ========= Feedback sonore (Web Audio API, hors-ligne) ========= */
let _ac;function ac(){if(!_ac)try{_ac=new(window.AudioContext||window.webkitAudioContext)}catch(e){}return _ac}
function beep(f,d,t){const c=ac();if(!c)return;try{if(c.state==='suspended')c.resume()}catch(e){}const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type=t||'sine';o.frequency.value=f;g.gain.value=.08;o.start();g.gain.exponentialRampToValueAtTime(.001,c.currentTime+d);o.stop(c.currentTime+d)}
function sndOk(){beep(880,.1);setTimeout(()=>beep(1100,.1),80)}
function sndErr(){beep(300,.2,'square')}
function sndDel(){beep(440,.12);setTimeout(()=>beep(330,.18),100)}

/* ========= Stockage (IndexedDB, repli mémoire) ========= */
const DB_NAME='stock-materiaux', DB_VER=1;
let db=null, memPhotos={};
function openDB(){return new Promise(res=>{try{const r=indexedDB.open(DB_NAME,DB_VER);
  r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');if(!d.objectStoreNames.contains('photos'))d.createObjectStore('photos');};
  r.onsuccess=()=>res(r.result);r.onerror=()=>res(null);}catch(e){res(null)}})}
function idb(store,mode,fn){return new Promise((res,rej)=>{const t=db.transaction(store,mode);const s=t.objectStore(store);const r=fn(s);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)})}
async function kvGet(k){if(!db)return null;return idb('kv','readonly',s=>s.get(k))}
async function kvSet(k,v){if(!db)return;return idb('kv','readwrite',s=>s.put(v,k))}
async function phGet(id){if(!db)return memPhotos[id];return idb('photos','readonly',s=>s.get(id))}
async function phSet(id,v){if(!db){memPhotos[id]=v;return}return idb('photos','readwrite',s=>s.put(v,id))}
async function phDel(id){if(!db){delete memPhotos[id];return}return idb('photos','readwrite',s=>s.delete(id))}
async function phAll(){if(!db)return {...memPhotos};const out={};await new Promise(res=>{const t=db.transaction('photos');const c=t.objectStore('photos').openCursor();c.onsuccess=()=>{const cur=c.result;if(cur){out[cur.key]=cur.value;cur.continue()}else res()}});return out}

/* ========= Données ========= */
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
let S={mats:[],mv:[]};
function seed(){
  const m=[['Gravier 15/25','T'],['Gravier 5/15','T'],['Sable rivière','m³'],['Sable carrière','m³'],['Ciment','T']].map(([nom,unite])=>({id:uid(),nom,unite,seuil:0}));
  const id=n=>m.find(x=>x.nom===n).id;
  const L=[['2026-10-21','','Gravier 15/25',200.76],['2026-10-22','','Gravier 5/15',75],['2026-10-22','','Gravier 15/25',123],['2026-10-28','SPADA-MA','Sable rivière',32],['2026-11-02','SPADA-MA','Sable rivière',32],['2026-11-12','SPADA-MA','Sable rivière',32],['2026-11-13','SPADA-MA','Sable rivière',64],['2026-11-14','SPADA-MA','Sable rivière',64],['2026-11-14','','Gravier 5/15',25]];
  return {mats:m,mv:L.map(([date,f,n,q],i)=>({id:uid()+i,type:'E',date,mat:id(n),qte:q,bon:'',fournisseur:f,obs:'',photo:null,ts:i})),ge:[]};
}
async function save(){await kvSet('state',S)}
const matById=id=>S.mats.find(m=>m.id===id);
const fmt=n=>(Math.round(n*100)/100).toLocaleString('fr-FR',{maximumFractionDigits:2});
const SABLE_DENSITE=1.6;
function isSable(m){return m&&m.unite==='m³'&&/sable/i.test(m.nom)}
function convActive(matId){return S.conv&&S.conv[matId]==='T'}
function convQte(matId,q){return convActive(matId)?q*SABLE_DENSITE:q}
function convUnite(matId){const m=matById(matId);return convActive(matId)?'T':m?m.unite:''}
function toggleConv(matId){S.conv=S.conv||{};if(S.conv[matId]==='T')delete S.conv[matId];else S.conv[matId]='T';save();renderStock()}
const fdate=d=>{const[y,m,j]=d.split('-');return `${j}/${m}/${y}`};
const fdatetime=ts=>{if(!ts||ts<1e12)return '—';const d=new Date(ts);return d.toLocaleDateString('fr-FR')+' à '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})};
const todayISO=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
function stockOf(mat,{exclude=null,until=null}={}){let s=0;for(const v of S.mv){if(v.mat!==mat||v.id===exclude)continue;if(until&&v.date>until)continue;s+=v.type==='E'?v.qte:-v.qte}return s}
function statut(st,seuil){if(st<0)return['ERREUR','bad'];if(st===0)return['Rupture','bad'];if(st<=seuil)return['À commander','warn'];return['OK','']}

/* ========= Navigation ========= */
function go(v){document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));window.scrollTo(0,0);render(v)}
function render(v){({stock:renderStock,entree:()=>fillSelects(),sortie:()=>{fillSelects();updDispo()},histo:renderHisto,ge:renderGE,reglages:renderMats})[v]?.()}
function toast(t,snd){const e=document.getElementById('toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200);if(snd)({ok:sndOk,err:sndErr,del:sndDel})[snd]?.()}
const dlg=document.getElementById('dlg');
function modal(html,acts=[{t:'Fermer'}]){return new Promise(res=>{const b=document.getElementById('dlgBody');b.innerHTML=html+'<div class="acts"></div>';const a=b.querySelector('.acts');acts.forEach((x,i)=>{const btn=document.createElement('button');btn.className='btn small '+(x.cls||'ghost');btn.textContent=x.t;btn.onclick=()=>{dlg.close();res(i)};a.appendChild(btn)});dlg.showModal()})}
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ========= Stock ========= */
let curMonth=todayISO().slice(0,7);
function shiftMonth(d){let[y,m]=curMonth.split('-').map(Number);m+=d;if(m<1){m=12;y--}if(m>12){m=1;y++}curMonth=`${y}-${String(m).padStart(2,'0')}`;renderStock()}
function renderStock(){
  document.getElementById('monthLbl').textContent=new Date(curMonth+'-15').toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
  const g=document.getElementById('stockGrid');
  const mats=[...S.mats];mats.sort((a,b)=>{const sa=stockOf(a.id),sb=stockOf(b.id);return(sa<=0?0:sa<=a.seuil?1:2)-(sb<=0?0:sb<=b.seuil?1:2)});
  g.innerHTML=mats.map(m=>{const st=stockOf(m.id);const[lab,cls]=statut(st,m.seuil);let e=0,s=0;
    for(const v of S.mv)if(v.mat===m.id&&v.date.startsWith(curMonth)){v.type==='E'?e+=v.qte:s+=v.qte}
    const u=convUnite(m.id),cst=convQte(m.id,st),ce=convQte(m.id,e),cs=convQte(m.id,s);
    const uEl=isSable(m)?`<small class="conv-u" onclick="event.stopPropagation();toggleConv('${m.id}')" title="Cliquer pour convertir">${esc(u)}</small>`:`<small>${esc(u)}</small>`;
    return `<div class="card mat ${cls}" onclick="filterHisto('${m.id}')" style="cursor:pointer"><div class="mat-row">
      <div class="mat-body"><div class="nom">${matIcon(m.nom)}${esc(m.nom)}</div><div class="qte">${fmt(cst)}${uEl}</div>
      <div class="meta"><span style="color:var(--in)">▼ ${fmt(ce)} entrés</span><span style="color:var(--out)">▲ ${fmt(cs)} sortis</span></div>
      <div class="meta"><span>ce mois</span></div></div>
      <div class="gauge-wrap"><span class="badge ${cls}">${lab}</span>${gauge(st,m.seuil)}</div></div></div>`}).join('')||'<div class="empty">Aucun matériau. Ajoutez-en dans ⚙ Réglages.</div>';
}

/* ========= Formulaires ========= */
function fillSelects(){
  const opts=S.mats.map(m=>`<option value="${m.id}">${esc(m.nom)}</option>`).join('');
  for(const f of ['fE','fS']){const sel=document.getElementById(f).mat;const v=sel.value;sel.innerHTML=opts;if(v&&matById(v))sel.value=v;updUnit(f)}
  document.getElementById('dlFourn').innerHTML=[...new Set(S.mv.map(v=>v.fournisseur).filter(Boolean))].map(f=>`<option value="${esc(f)}">`).join('');
}
function updUnit(f){const F=document.getElementById(f);const m=matById(F.mat.value);F.querySelector('.u').textContent=m?convUnite(m.id):''}
const photoTmp={E:null};
function pickPhoto(){document.getElementById('fileE').click()}
document.getElementById('fileE').onchange=async e=>{const f=e.target.files[0];if(!f)return;photoTmp.E=await compress(f);showPhoto();e.target.value=''};
function showPhoto(){const el=document.getElementById('phE');el.innerHTML=photoTmp.E?`<img src="${photoTmp.E}">Toucher pour changer · <a href="#" onclick="event.stopPropagation();photoTmp.E=null;showPhoto();return false" style="color:var(--bad)">retirer</a>`:'📷 Prendre ou choisir une photo'}
function compress(file){return new Promise(res=>{const img=new Image();const url=URL.createObjectURL(file);img.onload=()=>{const max=1400;let{width:w,height:h}=img;if(w>max||h>max){const r=Math.min(max/w,max/h);w=Math.round(w*r);h=Math.round(h*r)}const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.72))};img.onerror=()=>{const r=new FileReader();r.onload=()=>res(r.result);r.readAsDataURL(file)};img.src=url})}

function resetForm(t){const F=document.getElementById('f'+t);const mat=F.mat.value;F.reset();F.id.value='';F.date.value=todayISO();if(mat)F.mat.value=mat;updUnit('f'+t);
  document.getElementById('sub'+t).textContent=t==='E'?"Enregistrer l'entrée":'Enregistrer la sortie';document.getElementById('cancel'+t).style.display='none';
  if(t==='E'){photoTmp.E=null;showPhoto()}else{document.getElementById('errS').classList.remove('on');updDispo()}}

document.getElementById('fE').onsubmit=async e=>{e.preventDefault();const F=e.target;const q=parseFloat(F.qte.value);if(!(q>0))return toast('Quantité invalide','err');
  const id=F.id.value;let v=id?S.mv.find(x=>x.id===id):null;
  const data={type:'E',date:F.date.value,mat:F.mat.value,qte:q,bon:F.bon.value.trim(),fournisseur:F.fournisseur.value.trim(),obs:F.obs.value.trim()};
  if(v){Object.assign(v,data)}else{v={id:uid(),ts:Date.now(),photo:null,...data};S.mv.push(v)}
  if(photoTmp.E){if(!v.photo)v.photo=uid();await phSet(v.photo,photoTmp.E)}else if(v.photo&&id&&photoTmp.E===null&&F.dataset.hadPhoto==='1'&&!document.querySelector('#phE img')){await phDel(v.photo);v.photo=null}
  await save();toast(id?'Entrée modifiée':'Entrée enregistrée ✓','ok');resetForm('E');if(id)go('histo')};

function updDispo(){const F=document.getElementById('fS');const m=matById(F.mat.value);updUnit('fS');if(!m){document.getElementById('dispoS').textContent='';return}
  const st=stockOf(m.id,{exclude:F.id.value||null});const u=convUnite(m.id);document.getElementById('dispoS').innerHTML=`Disponible : <b>${fmt(convQte(m.id,st))} ${esc(u)}</b>`;chkS()}
function chkS(){const F=document.getElementById('fS');const m=matById(F.mat.value);const q=parseFloat(F.qte.value)||0;const er=document.getElementById('errS');if(!m)return false;
  const st=stockOf(m.id,{exclude:F.id.value||null});if(q>st+1e-9){er.textContent=`Stock insuffisant : il reste ${fmt(convQte(m.id,st))} ${convUnite(m.id)}. Vérifiez la quantité ou saisissez d'abord la livraison.`;er.classList.add('on');return false}er.classList.remove('on');return true}
document.getElementById('fS').mat.onchange=updDispo;document.getElementById('fS').qte.oninput=chkS;document.getElementById('fE').mat.onchange=()=>updUnit('fE');
document.getElementById('fS').onsubmit=async e=>{e.preventDefault();const F=e.target;const q=parseFloat(F.qte.value);if(!(q>0))return toast('Quantité invalide','err');
  if(!chkS()){const r=await modal('<h3>Stock insuffisant</h3><p>Cette sortie rendrait le stock négatif. Enregistrer quand même ?</p>',[{t:'Annuler'},{t:'Enregistrer',cls:'out'}]);if(r!==1)return}
  const id=F.id.value;const data={type:'S',date:F.date.value,mat:F.mat.value,qte:q,bon:F.bon.value.trim()};
  if(id)Object.assign(S.mv.find(x=>x.id===id),data);else S.mv.push({id:uid(),ts:Date.now(),photo:null,fournisseur:'',obs:'',...data});
  await save();toast(id?'Sortie modifiée':'Sortie enregistrée ✓','ok');resetForm('S');if(id)go('histo')};

/* ========= Historique ========= */
function filterHisto(mat){go('histo');document.getElementById('hMat').value=mat;document.getElementById('hMois').value='';renderHisto(true)}
function renderHisto(keep){
  const hm=document.getElementById('hMat'),hmo=document.getElementById('hMois');const vm=hm.value,vmo=hmo.value;
  hm.innerHTML='<option value="">Tous matériaux</option>'+S.mats.map(m=>`<option value="${m.id}">${esc(m.nom)}</option>`).join('');hm.value=matById(vm)?vm:'';
  const mois=[...new Set(S.mv.map(v=>v.date.slice(0,7)))].sort().reverse();
  hmo.innerHTML='<option value="">Tous les mois</option>'+mois.map(m=>`<option value="${m}">${new Date(m+'-15').toLocaleDateString('fr-FR',{month:'short',year:'numeric'})}</option>`).join('');hmo.value=mois.includes(vmo)?vmo:'';
  const t=document.getElementById('hType').value;
  const L=S.mv.filter(v=>(!t||v.type===t)&&(!hm.value||v.mat===hm.value)&&(!hmo.value||v.date.startsWith(hmo.value))).sort((a,b)=>b.date.localeCompare(a.date)||b.ts-a.ts);
  let tot='';if(hm.value){const m=matById(hm.value);let e=0,s=0;L.forEach(v=>v.type==='E'?e+=v.qte:s+=v.qte);const u=convUnite(hm.value);tot=`<span>${L.length} mouvement(s)</span><span style="color:var(--in)">+${fmt(convQte(hm.value,e))}</span><span style="color:var(--out)">−${fmt(convQte(hm.value,s))} ${esc(u)}</span>`}else tot=`<span>${L.length} mouvement(s)</span>`;
  document.getElementById('hTot').innerHTML=tot;
  document.getElementById('hList').innerHTML=L.map(v=>{const m=matById(v.mat)||{nom:'?',unite:''};const det=[fdate(v.date),v.fournisseur,v.bon&&('Bon '+v.bon)].filter(Boolean).map(esc).join(' · ');const u=convUnite(v.mat);
    return `<div class="mv" onclick="showMv('${v.id}')" style="cursor:pointer"><div class="ic ${v.type}">${v.type==='E'?'↓':'↑'}</div><div class="b"><div class="t">${esc(m.nom)} ${v.photo?'<span class="cam">📎</span>':''}</div><div class="d">${det}</div></div><div class="q ${v.type}">${v.type==='E'?'+':'−'}${fmt(convQte(v.mat,v.qte))} ${esc(u)}</div></div>`}).join('')||'<div class="empty">Aucun mouvement</div>';
}
['hType','hMat','hMois'].forEach(i=>document.getElementById(i).onchange=()=>renderHisto(true));

function getFilteredMv(){
  const t=document.getElementById('hType').value;
  const hm=document.getElementById('hMat');
  const hmo=document.getElementById('hMois');
  return S.mv.filter(v=>(!t||v.type===t)&&(!hm.value||v.mat===hm.value)&&(!hmo.value||v.date.startsWith(hmo.value))).sort((a,b)=>a.date.localeCompare(b.date)||a.ts-b.ts);
}
function histoFilterLabel(){
  const parts=[];
  const t=document.getElementById('hType').value;
  if(t)parts.push(t==='E'?'Entrées':'Sorties');
  const hm=document.getElementById('hMat').value;
  if(hm){const m=matById(hm);if(m)parts.push(m.nom)}
  const hmo=document.getElementById('hMois').value;
  if(hmo)parts.push(new Date(hmo+'-15').toLocaleDateString('fr-FR',{month:'long',year:'numeric'}));
  return parts.length?parts.join(' — '):'Tous les mouvements';
}
async function exportHistoMenu(){
  const r=await modal('<h3>Exporter l\'historique filtré</h3><p>'+esc(histoFilterLabel())+' ('+getFilteredMv().length+' mouvements)</p>',[{t:'Excel (.xlsx)',cls:''},{t:'PDF',cls:'ghost'},{t:'Annuler',cls:'ghost'}]);
  if(r===0)exportHistoXLSX();
  if(r===1)exportHistoPDF();
}
function exportHistoXLSX(){
  const s=XLSX.S;const L=getFilteredMv();const r2=v=>Math.round(v*100)/100;
  const rows=[[{v:'HISTORIQUE — '+histoFilterLabel(),s:s.TITLE}],[{v:'Exporté le '+fdate(todayISO())+' · '+L.length+' mouvement(s)',s:0}],[]];
  rows.push(['Date','Type','N° bon','Matériau','Quantité','Unité','Fournisseur','Observation'].map(h=>({v:h,s:s.HDR})));
  for(const v of L){
    const isE=v.type==='E';const sc=isE?s.IN:s.OUT;const sn=isE?s.IN_N:s.OUT_N;const m=matById(v.mat)||{nom:'?',unite:''};
    rows.push([{v:fdate(v.date),s:sc},{v:isE?'Entrée':'Sortie',s:sc},{v:v.bon||'',s:sc},{v:m.nom,s:sc},{v:r2(v.qte),s:sn},{v:m.unite,s:sc},{v:v.fournisseur||'',s:sc},{v:v.obs||'',s:sc}]);
  }
  const data=XLSX.book([{name:'Historique',rows,cols:[13,10,14,24,14,10,20,30],freeze:4,merges:['A1:H1']}]);
  download(`Historique_${todayISO()}.xlsx`,data,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');toast('Export Excel téléchargé','ok');
}
function exportHistoPDF(){
  const L=getFilteredMv();const label=histoFilterLabel();const r2=v=>Math.round(v*100)/100;
  const rows=[];
  for(const v of L){const m=matById(v.mat)||{nom:'?',unite:''};const isE=v.type==='E';
    rows.push({cells:[fdate(v.date),isE?'Entrée':'Sortie',v.bon||'—',m.nom,fmt(r2(v.qte)),m.unite,v.fournisseur||'—',v.obs||'—'],type:v.type});
  }
  const data=PDFG.table({title:'Historique — '+label,subtitle:'Exporté le '+fdate(todayISO())+' · '+L.length+' mouvement(s)',
    headers:['Date','Type','N° bon','Matériau','Quantité','Unité','Fournisseur','Observation'],
    colWidths:[13,10,14,24,14,10,20,30],rightAlign:{4:true},rows:rows});
  download('Historique_'+todayISO()+'.pdf',data,'application/pdf');toast('Export PDF téléchargé','ok');
}

async function showMv(id){const v=S.mv.find(x=>x.id===id);const m=matById(v.mat)||{nom:'?',unite:''};const ph=v.photo?await phGet(v.photo):null;const u=convUnite(v.mat);
  const rows=[['Type',v.type==='E'?'Entrée':'Sortie'],['Date',fdate(v.date)],['Matériau',m.nom],['Quantité',fmt(convQte(v.mat,v.qte))+' '+u],[v.type==='E'?'N° bon / BL':'N° bon sortie',v.bon||'—']];
  if(v.type==='E'){rows.push(['Fournisseur',v.fournisseur||'—'],['Observation',v.obs||'—'])}else{rows.push(['Stock après',fmt(convQte(v.mat,stockAfter(v)))+' '+u])}
  rows.push(['Saisi le',fdatetime(v.ts)]);
  const r=await modal(`<h3>Détail du mouvement</h3><div class="kv">${rows.map(([k,x])=>`<div><b>${k}</b>${esc(x)}</div>`).join('')}</div>${ph?`<img src="${ph}">`:''}`,[{t:'Supprimer',cls:'ghost'},{t:'Modifier',cls:'ghost'},{t:'Fermer',cls:''}]);
  if(r===0){const c=await modal('<h3>Supprimer ce mouvement ?</h3><p>Cette action modifie le stock.</p>',[{t:'Annuler'},{t:'Supprimer',cls:'out'}]);if(c===1){const c2=await modal('<h3>Confirmer la suppression</h3><p>Cette action est irréversible.</p>',[{t:'Annuler'},{t:'Confirmer',cls:'out'}]);if(c2===1){if(v.photo)await phDel(v.photo);S.mv=S.mv.filter(x=>x.id!==id);await save();toast('Supprimé','del');renderHisto(true)}}}
  if(r===1)editMv(v,ph)}
function stockAfter(v){let s=0;for(const x of S.mv){if(x.mat!==v.mat)continue;if(x.date<v.date||(x.date===v.date&&x.ts<=v.ts))s+=x.type==='E'?x.qte:-x.qte}return s}
function editMv(v,ph){const t=v.type;go(t==='E'?'entree':'sortie');const F=document.getElementById('f'+t);
  F.id.value=v.id;F.date.value=v.date;F.mat.value=v.mat;F.qte.value=v.qte;F.bon.value=v.bon||'';
  if(t==='E'){F.fournisseur.value=v.fournisseur||'';F.obs.value=v.obs||'';photoTmp.E=null;F.dataset.hadPhoto=ph?'1':'0';document.getElementById('phE').innerHTML=ph?`<img src="${ph}">Toucher pour changer · <a href="#" onclick="event.stopPropagation();photoTmp.E=null;document.getElementById('phE').innerHTML='📷 Prendre ou choisir une photo';return false" style="color:var(--bad)">retirer</a>`:'📷 Prendre ou choisir une photo'}
  updUnit('f'+t);if(t==='S')updDispo();
  document.getElementById('sub'+t).textContent='Enregistrer la modification';document.getElementById('cancel'+t).style.display='block'}

/* ========= Groupe Électrogène ========= */
let geMonth=todayISO().slice(0,7);let curGE=null;
function initGEGroups(){
  if(!S.geGroups||!S.geGroups.length)S.geGroups=[{id:uid(),nom:'Groupe 1',ref:''},{id:uid(),nom:'Groupe 2',ref:''}];
  if(!curGE)curGE=S.geGroups[0].id;
  for(const e of S.ge){if(!e.group)e.group=S.geGroups[0].id}
}
function curGEGroup(){return S.geGroups.find(g=>g.id===curGE)||S.geGroups[0]}
function geEntries(){return(S.ge||[]).filter(e=>e.group===curGE)}
function renderGEGroups(){
  document.getElementById('geGroupBar').innerHTML=S.geGroups.map(g=>{
    const cls=g.id===curGE?'ge-grp on':'ge-grp';const ref=g.ref?`<span class="ge-grp-ref">${esc(g.ref)}</span>`:'';
    return `<button class="${cls}" onclick="selectGE('${g.id}')" ondblclick="editGEGroup('${g.id}')">${esc(g.nom)}${ref}</button>`
  }).join('')+`<button class="ge-grp-add" onclick="addGEGroup()" title="Ajouter un groupe">+</button>`;
}
function selectGE(id){curGE=id;resetGE();renderGEGroups();renderGE()}
async function addGEGroup(){
  const r=await modal('<h3>Nouveau groupe</h3><label>Nom</label><input id="mdNewGEName" placeholder="ex: GE 3"><label>Référence <span class="opt">(optionnel)</span></label><input id="mdNewGERef" placeholder="ex: CAT C15">',[{t:'Ajouter'},{t:'Annuler',cls:'ghost'}]);
  if(r!==0)return;const nom=document.getElementById('mdNewGEName').value.trim()||('Groupe '+(S.geGroups.length+1));const ref=document.getElementById('mdNewGERef').value.trim();
  const g={id:uid(),nom,ref};S.geGroups.push(g);curGE=g.id;await save();renderGEGroups();renderGE();toast('Groupe ajouté','ok');
}
function geShiftMonth(d){let[y,m]=geMonth.split('-').map(Number);m+=d;if(m<1){m=12;y--}if(m>12){m=1;y++}geMonth=`${y}-${String(m).padStart(2,'0')}`;renderGE()}
function renderGE(){
  document.getElementById('geMonthLbl').textContent=new Date(geMonth+'-15').toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
  const entries=geEntries().filter(e=>e.date.startsWith(geMonth));
  const totalH=entries.reduce((s,e)=>s+(e.heures||0),0);
  const totalC=entries.reduce((s,e)=>s+(e.litres||0),0);
  const conso=totalH>0?(totalC/totalH):0;
  document.getElementById('geStats').innerHTML=
    `<div class="ge-stat-card"><div class="ge-stat-val">${fmt(totalH)} <small>h</small></div><div class="ge-stat-lbl">Heures ce mois</div></div>`+
    `<div class="ge-stat-card"><div class="ge-stat-val">${fmt(totalC)} <small>L</small></div><div class="ge-stat-lbl">Carburant ce mois</div></div>`+
    `<div class="ge-stat-card"><div class="ge-stat-val">${totalH>0?fmt(conso):'—'} <small>${totalH>0?'L/h':''}</small></div><div class="ge-stat-lbl">Consommation</div></div>`;
  const all=entries.sort((a,b)=>b.date.localeCompare(a.date)||b.ts-a.ts);
  document.getElementById('geHistHdr').innerHTML=`<span>${all.length} entrée(s) ce mois</span>`+
    `<button class="btn-export" onclick="exportGEMenu()" title="Exporter"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  document.getElementById('geList').innerHTML=all.map(e=>{
    const vals=[];
    if(e.heures)vals.push(fmt(e.heures)+' h');
    if(e.litres)vals.push(fmt(e.litres)+' L');
    return `<div class="mv" onclick="showGE('${e.id}')" style="cursor:pointer"><div class="ic GH">⚡</div><div class="b"><div class="t">${fdate(e.date)}</div><div class="d">${vals.join(' · ')}</div></div><div class="q GH">${vals.join(' + ')}</div></div>`}).join('')||'<div class="empty">Aucune entrée ce mois</div>';
}
function resetGE(){const F=document.getElementById('fGE');F.reset();F.id.value='';F.date.value=todayISO();
  document.getElementById('subGE').textContent='Enregistrer';document.getElementById('cancelGE').style.display='none'}
document.getElementById('fGE').onsubmit=async e=>{e.preventDefault();const F=e.target;
  const h=parseFloat(F.heures.value)||0;const l=parseFloat(F.litres.value)||0;
  if(h<=0&&l<=0)return toast('Renseignez au moins les heures ou le carburant','err');
  const id=F.id.value;const data={date:F.date.value,heures:h,litres:l,group:curGE};
  if(id){Object.assign(S.ge.find(x=>x.id===id),data)}else{S.ge.push({id:uid(),ts:Date.now(),...data})}
  await save();toast(id?'Modifié':'Enregistré ✓','ok');resetGE();renderGE()};
async function showGE(id){const e=(S.ge||[]).find(x=>x.id===id);if(!e)return;
  const g=S.geGroups.find(x=>x.id===e.group);
  const rows=[['Groupe',g?g.nom:'—'],['Date',fdate(e.date)]];
  if(e.heures)rows.push(['Heures',fmt(e.heures)+' h']);
  if(e.litres)rows.push(['Carburant',fmt(e.litres)+' L']);
  if(e.heures&&e.litres)rows.push(['Consommation',fmt(e.litres/e.heures)+' L/h']);
  rows.push(['Saisi le',fdatetime(e.ts)]);
  const r=await modal(`<h3>Détail</h3><div class="kv">${rows.map(([k,x])=>`<div><b>${k}</b>${esc(x)}</div>`).join('')}</div>`,[{t:'Supprimer',cls:'ghost'},{t:'Modifier',cls:'ghost'},{t:'Fermer',cls:''}]);
  if(r===0){const c=await modal('<h3>Supprimer cette entrée ?</h3>',[{t:'Annuler'},{t:'Supprimer',cls:'out'}]);if(c===1){const c2=await modal('<h3>Confirmer la suppression</h3><p>Cette action est irréversible.</p>',[{t:'Annuler'},{t:'Confirmer',cls:'out'}]);if(c2===1){S.ge=S.ge.filter(x=>x.id!==id);await save();toast('Supprimé','del');renderGE()}}}
  if(r===1){editGE(e)}}
function editGE(e){if(e.group&&e.group!==curGE){curGE=e.group;renderGEGroups()}
  const F=document.getElementById('fGE');F.id.value=e.id;F.date.value=e.date;
  F.heures.value=e.heures||'';F.litres.value=e.litres||'';
  document.getElementById('subGE').textContent='Enregistrer la modification';document.getElementById('cancelGE').style.display='block';
  F.querySelector('input[name="date"]').scrollIntoView({behavior:'smooth',block:'center'})}
async function editGEGroup(gid){
  const g=S.geGroups.find(x=>x.id===(gid||curGE))||curGEGroup();curGE=g.id;renderGEGroups();renderGE();
  const r=await modal(`<h3>Modifier le groupe</h3><label>Nom</label><input id="mdGEName" value="${esc(g.nom)}"><label>Référence <span class="opt">(optionnel)</span></label><input id="mdGERef" value="${esc(g.ref||'')}">`,[{t:'Enregistrer'},{t:'Supprimer le groupe',cls:'ghost out'},{t:'Annuler',cls:'ghost'}]);
  if(r===0){g.nom=document.getElementById('mdGEName').value.trim()||g.nom;g.ref=document.getElementById('mdGERef').value.trim();await save();renderGEGroups();toast('Groupe modifié','ok')}
  if(r===1){if(S.geGroups.length<=1)return toast('Il faut au moins un groupe','err');
    const ge=geEntries();if(ge.length>0){const c=await modal(`<h3>Supprimer « ${esc(g.nom)} » ?</h3><p>${ge.length} entrée(s) seront supprimées.</p>`,[{t:'Annuler'},{t:'Supprimer',cls:'out'}]);if(c!==1)return;const c2=await modal('<h3>Confirmer la suppression</h3><p>Cette action est irréversible.</p>',[{t:'Annuler'},{t:'Confirmer',cls:'out'}]);if(c2!==1)return;S.ge=S.ge.filter(x=>x.group!==g.id)}
    S.geGroups=S.geGroups.filter(x=>x.id!==g.id);curGE=S.geGroups[0].id;await save();renderGEGroups();renderGE();toast('Groupe supprimé','del')}
}
async function exportGEMenu(){
  const g=curGEGroup();const all=geEntries().sort((a,b)=>a.date.localeCompare(b.date)||a.ts-b.ts);
  const r=await modal(`<h3>Exporter — ${esc(g.nom)}</h3><p>${all.length} entrée(s)</p>`,[{t:'Excel (.xlsx)',cls:''},{t:'PDF',cls:'ghost'},{t:'Annuler',cls:'ghost'}]);
  if(r===0)exportGEXLSX(g,all);if(r===1)exportGEPDF(g,all);
}
function exportGEXLSX(g,all){
  const s=XLSX.S;const r2=v=>Math.round(v*100)/100;const label=g.nom+(g.ref?' — '+g.ref:'');
  const tH=all.reduce((a,e)=>a+(e.heures||0),0);const tL=all.reduce((a,e)=>a+(e.litres||0),0);
  const rows=[[{v:label,s:s.TITLE}],[{v:'Total : '+r2(tH)+' h · '+r2(tL)+' L'+(tH>0?' · '+r2(tL/tH)+' L/h':''),s:0}],[]];
  rows.push(['Date','Heures','Litres','L/h'].map(h=>({v:h,s:s.HDR})));
  for(const e of all){const ch=e.heures&&e.litres?r2(e.litres/e.heures):0;
    rows.push([{v:fdate(e.date),s:s.GE},{v:parseFloat(e.heures)||0,s:s.GE_N},{v:parseFloat(e.litres)||0,s:s.GE_N},{v:ch||'',s:ch?s.GE_N:s.GE}])}
  const data=XLSX.book([{name:g.nom,rows,cols:[13,14,14,14],freeze:4,merges:['A1:D1']}]);
  download(`GE_${g.nom.replace(/\s+/g,'_')}_${todayISO()}.xlsx`,data,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');toast('Export Excel téléchargé','ok');
}
function exportGEPDF(g,all){
  const r2=v=>Math.round(v*100)/100;const label=g.nom+(g.ref?' — '+g.ref:'');
  const rows=[];for(const e of all){const ch=e.heures&&e.litres?fmt(r2(e.litres/e.heures)):'';
    rows.push({cells:[fdate(e.date),e.heures?fmt(r2(e.heures)):'',e.litres?fmt(r2(e.litres)):'',ch],type:'E'})}
  const data=PDFG.table({title:label,subtitle:'Exporté le '+fdate(todayISO())+' · '+all.length+' entrée(s)',
    headers:['Date','Heures (h)','Litres (L)','Consommation (L/h)'],colWidths:[20,20,20,25],rightAlign:{1:true,2:true,3:true},rows});
  download(`GE_${g.nom.replace(/\s+/g,'_')}_${todayISO()}.pdf`,data,'application/pdf');toast('Export PDF téléchargé','ok');
}

/* ========= Réglages ========= */
function renderMats(){
  document.getElementById('matBody').innerHTML=S.mats.map(m=>`<tr><td><input value="${esc(m.nom)}" onchange="updMat('${m.id}','nom',this.value)"></td><td><input value="${esc(m.unite)}" onchange="updMat('${m.id}','unite',this.value)"></td><td><input type="number" step="any" min="0" inputmode="decimal" value="${m.seuil}" onchange="updMat('${m.id}','seuil',this.value)"></td><td><button class="del" onclick="delMat('${m.id}')">×</button></td></tr>`).join('');
  navigator.storage?.estimate?.().then(e=>{document.getElementById('storeInfo').textContent=`${S.mv.length} mouvements + ${(S.ge||[]).length} entrées GE sur cet appareil · espace utilisé ${(e.usage/1048576).toFixed(1)} Mo. Données stockées uniquement dans ce navigateur, sans internet.`})}
async function updMat(id,k,val){const m=matById(id);if(k==='seuil')val=Math.max(0,parseFloat(val)||0);else{val=val.trim();if(!val)return renderMats()}
  if(k==='nom'&&S.mats.some(x=>x.id!==id&&x.nom.toLowerCase()===val.toLowerCase())){toast('Ce nom existe déjà','err');return renderMats()}m[k]=val;await save();toast('Enregistré','ok')}
async function addMat(){let n=1;while(S.mats.some(m=>m.nom==='Nouveau matériau '+n))n++;S.mats.push({id:uid(),nom:'Nouveau matériau '+n,unite:'T',seuil:0});await save();renderMats();const ins=document.querySelectorAll('#matBody tr:last-child input');ins[0].focus();ins[0].select()}
async function delMat(id){if(S.mv.some(v=>v.mat===id))return modal('<h3>Suppression impossible</h3><p>Ce matériau a des mouvements enregistrés. Supprimez-les d\'abord dans l\'historique, ou renommez le matériau.</p>');
  const r=await modal(`<h3>Supprimer « ${esc(matById(id).nom)} » ?</h3>`,[{t:'Annuler'},{t:'Supprimer',cls:'out'}]);if(r!==1)return;const r2=await modal('<h3>Confirmer la suppression</h3><p>Cette action est irréversible.</p>',[{t:'Annuler'},{t:'Confirmer',cls:'out'}]);if(r2!==1)return;S.mats=S.mats.filter(m=>m.id!==id);await save();renderMats()}

function download(name,content,type){const b=new Blob([content],{type});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function exportCSV(){const q=s=>'"'+String(s??'').replace(/"/g,'""')+'"';const n=x=>String(Math.round(x*100)/100).replace('.',',');
  let L=['ÉTAT DU STOCK au '+fdate(todayISO()),['Matériau','Unité','Total entrées','Total sorties','Stock disponible','Seuil','Statut'].map(q).join(';')];
  for(const m of S.mats){let e=0,s=0;S.mv.forEach(v=>{if(v.mat===m.id)v.type==='E'?e+=v.qte:s+=v.qte});L.push([q(m.nom),q(m.unite),n(e),n(s),n(e-s),n(m.seuil),q(statut(e-s,m.seuil)[0])].join(';'))}
  L.push('','MOUVEMENTS',['Date','Type','Matériau','Quantité','Unité','N° bon','Fournisseur','Observation','Photo'].map(q).join(';'));
  for(const v of [...S.mv].sort((a,b)=>a.date.localeCompare(b.date)||a.ts-b.ts)){const m=matById(v.mat)||{nom:'?',unite:''};L.push([fdate(v.date),q(v.type==='E'?'Entrée':'Sortie'),q(m.nom),n(v.qte),q(m.unite),q(v.bon),q(v.fournisseur),q(v.obs),q(v.photo?'oui':'')].join(';'))}
  if(S.ge?.length){for(const g of S.geGroups){const ge=[...S.ge].filter(e=>e.group===g.id).sort((a,b)=>a.date.localeCompare(b.date)||a.ts-b.ts);
    if(!ge.length)continue;L.push('',g.nom+(g.ref?' — '+g.ref:''),['Date','Heures','Litres','L/h'].map(q).join(';'));
    for(const e of ge){const ch=e.heures&&e.litres?n(e.litres/e.heures):'';L.push([fdate(e.date),e.heures?n(e.heures):'',e.litres?n(e.litres):'',ch].join(';'))}}}
  download(`Stock_${todayISO()}.csv`,'﻿'+L.join('\r\n'),'text/csv;charset=utf-8');toast('Export téléchargé','ok')}
function exportXLSX(){const s=XLSX.S;const today=fdate(todayISO());
  const r2=v=>Math.round(v*100)/100;
  // Feuille Stock
  const sR=[[{v:'RÉCAPITULATIF DU STOCK',s:s.TITLE}],[{v:'Exporté le '+today,s:0}],[]];
  sR.push(['Matériau','Unité','Stock actuel','Seuil alerte','Entrées totales','Sorties totales','Statut'].map(h=>({v:h,s:s.HDR})));
  for(const m of S.mats){let ei=0,so=0;S.mv.forEach(v=>{if(v.mat===m.id){v.type==='E'?ei+=v.qte:so+=v.qte}});
    const st=ei-so;const[lab]=statut(st,m.seuil);const ss=lab==='OK'?s.OK:lab==='À commander'?s.WARN:s.BAD;
    sR.push([{v:m.nom,s:s.CELL},{v:m.unite,s:s.CELL},{v:r2(st),s:s.NUM},{v:parseFloat(m.seuil)||0,s:s.NUM},{v:r2(ei),s:s.NUM},{v:r2(so),s:s.NUM},{v:lab,s:ss}])}
  // Feuille Mouvements
  const mR=[[{v:'JOURNAL DES MOUVEMENTS',s:s.TITLE}],[]];
  mR.push(['Date','Type','N° bon','Matériau','Quantité','Unité','Fournisseur','Observation'].map(h=>({v:h,s:s.HDR})));
  for(const v of[...S.mv].sort((a,b)=>a.date.localeCompare(b.date)||a.ts-b.ts)){
    const isE=v.type==='E';const sc=isE?s.IN:s.OUT;const sn=isE?s.IN_N:s.OUT_N;const m=matById(v.mat)||{nom:'?',unite:''};
    mR.push([{v:fdate(v.date),s:sc},{v:isE?'Entrée':'Sortie',s:sc},{v:v.bon||'',s:sc},{v:m.nom,s:sc},{v:r2(v.qte),s:sn},{v:m.unite,s:sc},{v:v.fournisseur||'',s:sc},{v:v.obs||'',s:sc}])}
  // Feuilles Groupes Électrogènes (un onglet par groupe)
  const geSheets=[];
  for(const g of S.geGroups){const ge=(S.ge||[]).filter(e=>e.group===g.id).sort((a,b)=>a.date.localeCompare(b.date)||a.ts-b.ts);
    const label=g.nom+(g.ref?' — '+g.ref:'');
    const tH=ge.reduce((a,e)=>a+(parseFloat(e.heures)||0),0);const tL=ge.reduce((a,e)=>a+(parseFloat(e.litres)||0),0);
    const gR=[[{v:label,s:s.TITLE}],[{v:'Total : '+r2(tH)+' h · '+r2(tL)+' L'+(tH>0?' · '+r2(tL/tH)+' L/h':''),s:0}],[]];
    gR.push(['Date','Heures','Litres','L/h'].map(h=>({v:h,s:s.HDR})));
    for(const e of ge){const ch=e.heures&&e.litres?r2(e.litres/e.heures):0;
      gR.push([{v:fdate(e.date),s:s.GE},{v:parseFloat(e.heures)||0,s:s.GE_N},{v:parseFloat(e.litres)||0,s:s.GE_N},{v:ch||'',s:ch?s.GE_N:s.GE}])}
    geSheets.push({name:g.nom.slice(0,31),rows:gR,cols:[13,14,14,14],freeze:4,merges:['A1:D1']})}
  const data=XLSX.book([
    {name:'Stock',rows:sR,cols:[24,10,15,14,16,16,15],freeze:4,merges:['A1:G1']},
    {name:'Mouvements',rows:mR,cols:[13,10,14,24,14,10,20,30],freeze:3,merges:['A1:H1']},
    ...geSheets
  ]);
  download(`Export_Stock_${todayISO()}.xlsx`,data,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');toast('Export XLSX téléchargé','ok')}
async function backup(){const data={app:'stock-materiaux',version:1,date:new Date().toISOString(),state:S,photos:await phAll()};download(`Sauvegarde_Stock_${todayISO()}.json`,JSON.stringify(data),'application/json');toast('Sauvegarde téléchargée','ok')}
document.getElementById('fileR').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const d=JSON.parse(await f.text());if(d.app!=='stock-materiaux'||!d.state?.mats)throw 0;
  const r=await modal(`<h3>Restaurer la sauvegarde ?</h3><p>Sauvegarde du ${new Date(d.date).toLocaleString('fr-FR')} : ${d.state.mv.length} mouvements. Les données actuelles seront remplacées.</p>`,[{t:'Annuler'},{t:'Restaurer',cls:'out'}]);if(r!==1)return;
  if(db)await idb('photos','readwrite',s=>s.clear());else memPhotos={};for(const[k,v]of Object.entries(d.photos||{}))await phSet(k,v);S=d.state;S.ge=S.ge||[];await save();toast('Restauration terminée','ok');go('stock')}catch(x){modal('<h3>Fichier invalide</h3><p>Ce fichier n\'est pas une sauvegarde de cette application.</p>')}};

/* ========= Mot de passe ========= */
async function hashPwd(pwd){
  const enc=new TextEncoder().encode(pwd);
  const buf=await crypto.subtle.digest('SHA-256',enc);
  return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}
function initLock(){
  return new Promise(async res=>{
    const hash=await kvGet('pwd');
    const ls=document.getElementById('lockScreen');
    if(!hash){
      document.getElementById('lockSetup').style.display='block';
      document.getElementById('pwd1').focus();
    }else{
      document.getElementById('lockLogin').style.display='block';
      document.getElementById('pwdIn').focus();
    }
    ls._unlock=res;
  });
}
async function setPwd(){
  const p1=document.getElementById('pwd1').value;
  const p2=document.getElementById('pwd2').value;
  const err=document.getElementById('pwdSetErr');
  err.classList.remove('on');
  if(p1.length<4){err.textContent='Minimum 4 caractères';err.classList.add('on');return}
  if(p1!==p2){err.textContent='Les mots de passe ne correspondent pas';err.classList.add('on');return}
  await kvSet('pwd',await hashPwd(p1));
  document.getElementById('lockScreen').style.display='none';
  document.getElementById('lockScreen')._unlock();
  toast('Mot de passe créé','ok');
}
async function checkPwd(){
  const inp=document.getElementById('pwdIn');
  const hash=await hashPwd(inp.value);
  const stored=await kvGet('pwd');
  if(hash===stored){
    document.getElementById('lockScreen').style.display='none';
    document.getElementById('lockScreen')._unlock();
  }else{
    const err=document.getElementById('pwdLogErr');
    err.textContent='Mot de passe incorrect';err.classList.add('on');
    inp.value='';inp.focus();sndErr();
  }
}
async function changePwd(){
  const old=document.getElementById('cpOld');
  const nw=document.getElementById('cpNew');
  const nw2=document.getElementById('cpNew2');
  const err=document.getElementById('cpErr');
  err.classList.remove('on');
  const stored=await kvGet('pwd');
  if(await hashPwd(old.value)!==stored){err.textContent='Mot de passe actuel incorrect';err.classList.add('on');sndErr();return}
  if(nw.value.length<4){err.textContent='Minimum 4 caractères';err.classList.add('on');return}
  if(nw.value!==nw2.value){err.textContent='Les mots de passe ne correspondent pas';err.classList.add('on');return}
  await kvSet('pwd',await hashPwd(nw.value));
  old.value='';nw.value='';nw2.value='';
  toast('Mot de passe modifié','ok');
}

/* ========= Démarrage ========= */
(async()=>{
  document.getElementById('today').textContent=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  db=await openDB();
  if(!db){document.getElementById('warnstore').style.display='block';document.getElementById('lockScreen').style.display='none'}
  try{navigator.storage?.persist?.()}catch(e){}
  if(db)await initLock();
  const st=db?await kvGet('state'):null;S=st||seed();S.ge=S.ge||[];S.conv=S.conv||{};initGEGroups();if(!st)await save();
  document.getElementById('fE').date.value=todayISO();document.getElementById('fS').date.value=todayISO();document.getElementById('fGE').date.value=todayISO();
  renderGEGroups();fillSelects();renderStock();
})();
