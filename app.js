'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const CATS={energie:['Énergie','⚡'],eau:['Eau','💧'],mobilite:['Mobilité','🚲'],dechets:['Déchets','♻️'],conso:['Consommation','🛒']};
const DIFF=['Facile','Moyen','Difficile'];
const D=(id,titre,cat,diff,pts,duree,consigne)=>({id,titre,cat,diff,pts,duree,consigne});
const DEFIS=[
D(1,'Éteindre les veilles','energie',0,10,10,'Débranchez tous les appareils en veille de votre salon pendant 7 jours.'),
D(2,'Douche express','eau',0,10,5,'Limitez chaque douche à 5 minutes pendant une semaine.'),
D(3,'Zéro sac plastique','dechets',0,10,15,'Faites vos courses avec un sac réutilisable pendant 7 jours.'),
D(4,'Marcher au lieu de conduire','mobilite',1,20,30,'Remplacez 3 trajets de moins de 2 km par la marche.'),
D(5,'Lessive à 30 °C','energie',0,10,10,'Lavez tout votre linge à 30 °C pendant 2 semaines.'),
D(6,'Récupérer l’eau de pluie','eau',1,20,45,'Installez un seau ou un récupérateur pour arroser les plantes.'),
D(7,'Tri sélectif complet','dechets',1,20,20,'Triez papier, plastique, verre et organique pendant 10 jours.'),
D(8,'Semaine sans viande','conso',1,20,60,'Préparez 7 jours de repas végétariens.'),
D(9,'Covoiturage','mobilite',1,20,40,'Partagez votre trajet quotidien avec au moins un collègue.'),
D(10,'Réparer plutôt que jeter','conso',2,40,90,'Réparez un objet cassé (vêtement, appareil, meuble).'),
D(11,'Compost maison','dechets',2,40,120,'Mettez en place un composteur et alimentez-le 3 semaines.'),
D(12,'Audit énergétique','energie',2,40,90,'Relevez votre consommation et identifiez 3 économies possibles.'),
D(13,'Vélo toute la semaine','mobilite',2,40,150,'Utilisez le vélo pour tous vos déplacements domicile-travail.'),
D(14,'Détecter les fuites','eau',1,20,25,'Vérifiez robinets et chasse d’eau, notez et corrigez les fuites.'),
D(15,'Achat local et de saison','conso',0,10,30,'Achetez uniquement des fruits et légumes de saison sur un marché local.')];
const BADGES=[{n:'Graine',s:30,i:'🌱'},{n:'Pousse',s:100,i:'🌿'},{n:'Arbre',s:200,i:'🌳'},{n:'Forêt',s:300,i:'🏞️'}];
const PLAYERS=[['Amira B.',310],['Youssef K.',265],['Salma T.',220],['Karim M.',180],['Nour H.',145],['Mehdi A.',90],['Lina S.',60],['Omar D.',25]];
const TIPS=[['energie','Chauffage','Baisser le thermostat d’un degré réduit la facture d’environ 7 %.'],['energie','LED','Une ampoule LED consomme jusqu’à 80 % d’énergie en moins.'],['eau','Robinets','Un robinet qui goutte peut perdre plus de 100 litres par jour.'],['eau','Arrosage','Arrosez le soir pour limiter l’évaporation.'],['mobilite','Transports','Pour les petites distances, privilégiez la marche, le vélo ou les transports en commun.'],['mobilite','Conduite souple','Une conduite souple peut économiser jusqu’à 15 % de carburant.'],['dechets','Tri','Rincez rapidement vos emballages : un tri propre se recycle mieux.'],['dechets','Compost','Les déchets organiques représentent près d’un tiers de nos poubelles.'],['conso','Seconde main','Acheter d’occasion évite la production d’un objet neuf.'],['conso','Anti-gaspi','Planifiez vos repas de la semaine pour réduire le gaspillage alimentaire.']];
const QUIZ=[['Quel geste économise le plus d’eau ?',['Douche courte','Bain quotidien','Laisser couler le robinet'],0,'Une douche de 5 minutes consomme bien moins qu’un bain.'],['Que faire des appareils en veille ?',['Les laisser','Les débrancher','Les allumer plus'],1,'Les veilles consomment de l’électricité en continu.'],['Quel mode de transport émet le moins de CO₂ ?',['Voiture seule','Vélo','Moto'],1,'Le vélo n’émet aucun CO₂ à l’usage.'],['Où jeter une bouteille en verre ?',['Poubelle ordinaire','Bac de tri du verre','Nature'],1,'Le verre se recycle indéfiniment.'],['Que signifie « produit de saison » ?',['Importé par avion','Cultivé à la bonne période locale','Surgelé'],1,'Moins de transport et moins de chauffage de serres.']];
/* ---------- état local ---------- */
const KEY='ecochallenge_v1';
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){S=null}
if(!S||!S.mine){S={mine:{3:'termine',8:'termine',1:'encours'},msgs:[]};save()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const points=()=>DEFIS.filter(d=>S.mine[d.id]==='termine').reduce((a,d)=>a+d.pts,0);
function setStatus(id,st){S.mine[id]=st;save();$('#pill').textContent='🌱 '+points()+' pts'}
/* ---------- gabarit commun ---------- */
const PAGES=[['index.html','Accueil','home'],['defis.html','Défis','defis'],['parcours.html','Mon parcours','parcours'],['classement.html','Classement','classement'],['conseils.html','Conseils','conseils'],['conseils.html#contact','Contact','contact']];
const page=document.body.dataset.page;
document.body.insertAdjacentHTML('afterbegin',`<a class="skip" href="#main">Aller au contenu</a><header class="site-header"><a class="logo" href="index.html">-EcoChallenge</a><button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button><nav class="nav" id="nav" aria-label="Navigation principale">${PAGES.map(p=>`<a href="${p[0]}"${p[2]===page?' aria-current="page"':''}>${p[1]}</a>`).join('')}</nav><a class="pill" id="pill" href="parcours.html" aria-label="Mes points">🌱 ${points()} pts</a></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="fgrid"><div class="l"><h2>Rejoignez le mouvement</h2><form id="news" novalidate><input type="email" id="nm" placeholder="Votre email" aria-label="Email"><button class="btn" type="submit">S’inscrire</button></form><p class="err" id="nerr" role="status"></p></div><div class="r"><ul>${PAGES.slice(0,3).map(p=>`<li><a href="${p[0]}">${p[1]}</a></li>`).join('')}</ul><ul>${PAGES.slice(3).map(p=>`<li><a href="${p[0]}">${p[1]}</a></li>`).join('')}</ul></div></div><div class="legal"><span>© 2026 EcoChallenge – projet pédagogique, données fictives</span><span>ISG Sousse</span></div></footer>`);
$('.menu-btn').onclick=e=>{const o=$('#nav').classList.toggle('open');e.target.setAttribute('aria-expanded',o)};
$('#news').onsubmit=e=>{e.preventDefault();const v=$('#nm').value.trim(),m=$('#nerr');if(!/^\S+@\S+\.\S+$/.test(v)){m.textContent='Entrez un email valide.';return}m.textContent='Inscription enregistrée localement (simulation, aucun email envoyé).';$('#nm').value=''};
/* révélations + parallaxe */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
const reveal=()=>$$('.rv:not(.in)').forEach(e=>io.observe(e));
addEventListener('scroll',()=>$$('.fl').forEach(e=>e.style.setProperty('--sy',scrollY*.05+'px')),{passive:true});
/* helpers */
const badgeOf=d=>`<span class="tag d${d.diff}">${DIFF[d.diff]}</span><span class="tag">${d.pts} pts</span>`;
const catTag=d=>`<span class="tag">${CATS[d.cat][1]} ${CATS[d.cat][0]}</span>`;
const fill=(el,html)=>{el.innerHTML=html;reveal()};
/* ---------- ACCUEIL ---------- */
function home(){
 const L=$('.big');L.innerHTML=[...'ECO'].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('');
 let i=0;const w=$('#weekly');
 const show=()=>{const d=DEFIS[i%DEFIS.length];w.innerHTML=`<div><p class="label">Défi de la semaine</p><h3>${d.titre}</h3><p>${d.consigne}</p></div><a class="btn alt" href="defis.html?q=${encodeURIComponent(d.titre)}">Relever le défi</a>`;i++};
 show();setInterval(show,6000);
 fill($('#cats'),Object.entries(CATS).map(([k,v])=>`<article class="cat rv"><span class="ico" aria-hidden="true">${v[1]}</span><h3>${v[0]}</h3><p>${DEFIS.filter(d=>d.cat===k).length} défis</p><div class="ov"><a class="btn alt sm" href="defis.html?cat=${k}">Voir les défis</a></div></article>`).join(''));
 const st=[['Participants',1240],['Défis relevés',5830],['Points cumulés',92400],['kg CO₂ évités',3150]];
 fill($('#stats'),st.map(s=>`<div class="stat rv"><b data-n="${s[1]}">0</b><span class="label">${s[0]}</span></div>`).join(''));
 $$('[data-n]').forEach(b=>{const n=+b.dataset.n,t0=performance.now();(function f(t){const p=Math.min((t-t0)/1800,1);b.textContent=Math.round(n*(1-Math.pow(1-p,3))).toLocaleString('fr-FR');if(p<1)requestAnimationFrame(f)})(t0)});
}
/* ---------- DÉFIS ---------- */
function defis(){
 const q=$('#q'),fc=$('#fc'),fd=$('#fd'),so=$('#sort'),p=new URLSearchParams(location.search);
 fc.innerHTML='<option value="">Toutes catégories</option>'+Object.entries(CATS).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');
 fd.innerHTML='<option value="">Toutes difficultés</option>'+DIFF.map((d,i)=>`<option value="${i}">${d}</option>`).join('');
 if(p.get('cat'))fc.value=p.get('cat');if(p.get('q'))q.value=p.get('q');
 function draw(){
  let l=DEFIS.filter(d=>(!fc.value||d.cat===fc.value)&&(fd.value===''||d.diff==fd.value)&&(d.titre+' '+d.consigne).toLowerCase().includes(q.value.toLowerCase().trim()));
  const s=so.value;l.sort((a,b)=>s==='pts'?b.pts-a.pts:s==='duree'?a.duree-b.duree:a.id-b.id);
  $('#count').textContent=l.length+' défi(s)';
  fill($('#list'),l.length?l.map(d=>{const st=S.mine[d.id];return `<article class="card rv"><div class="tags">${catTag(d)}${badgeOf(d)}</div><h3>${d.titre}</h3><p>⏱ ${d.duree} min</p><div class="row"><button class="btn sm alt" data-i="${d.id}">Détails</button><button class="btn sm" data-a="${d.id}" ${st==='encours'||st==='termine'?'disabled':''}>${st==='termine'?'Terminé':st==='encours'?'En cours':'Relever le défi'}</button></div></article>`}).join(''):'<p class="empty">Aucun défi ne correspond. Modifiez vos filtres ou votre recherche.</p>');
 }
 [q,fc,fd,so].forEach(e=>e.addEventListener('input',draw));
 $('#list').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.a){setStatus(+b.dataset.a,'encours');draw()}
  if(b.dataset.i){const d=DEFIS.find(x=>x.id==b.dataset.i);$('#dc').innerHTML=`<h3>${d.titre}</h3><div class="tags">${catTag(d)}${badgeOf(d)}</div><p style="margin:1rem 0"><strong>Consigne :</strong> ${d.consigne}</p><p>Durée estimée : ${d.duree} min</p><div class="row" style="margin-top:1.5rem;display:flex;gap:.6rem"><button class="btn sm" id="dadd">Relever le défi</button><button class="btn sm alt" id="dx">Fermer</button></div>`;
   $('#dlg').showModal();$('#dx').onclick=()=>$('#dlg').close();$('#dadd').onclick=()=>{setStatus(d.id,'encours');$('#dlg').close();draw()}}};
 draw();
}
/* ---------- PARCOURS ---------- */
function parcours(){
 function draw(){
  const pt=points(),next=BADGES.find(b=>b.s>pt);
  $('#pts').textContent=pt;
  $('#bar i').style.width=Math.min(100,pt/BADGES[BADGES.length-1].s*100)+'%';
  $('#bar').setAttribute('aria-valuenow',pt);
  $('#next').textContent=next?`Encore ${next.s-pt} pts pour le badge « ${next.n} ».`:'Tous les badges sont débloqués. Bravo !';
  fill($('#badges'),BADGES.map(b=>`<div class="badge rv ${pt>=b.s?'':'off'}"><span aria-hidden="true">${b.i}</span><b>${b.n}</b><br><small>${b.s} pts</small></div>`).join(''));
  const col=(st,t,msg)=>{const l=DEFIS.filter(d=>S.mine[d.id]===st);return `<div><h3>${t} (${l.length})</h3>${l.length?l.map(d=>`<article class="card rv"><div class="tags">${badgeOf(d)}</div><h3>${d.titre}</h3><div class="row">${st==='encours'?`<button class="btn sm" data-t="${d.id}">Terminer</button><button class="btn sm alt" data-x="${d.id}">Abandonner</button>`:st==='abandonne'?`<button class="btn sm alt" data-r="${d.id}">Reprendre</button>`:'<span class="tag">+'+d.pts+' pts</span>'}</div></article>`).join(''):`<p class="empty">${msg}</p>`}</div>`};
  fill($('#lists'),col('encours','En cours','Aucun défi en cours. <a href="defis.html"><u>Choisissez-en un</u></a>.')+col('termine','Terminés','Aucun défi terminé pour l’instant.')+col('abandonne','Abandonnés','Aucun défi abandonné.'));
 }
 $('#lists').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.t)setStatus(+d.t,'termine');if(d.x)setStatus(+d.x,'abandonne');if(d.r)setStatus(+d.r,'encours');draw()};
 draw();
}
/* ---------- CLASSEMENT ---------- */
function classement(){
 const l=PLAYERS.map(p=>({n:p[0],p:p[1]})).concat({n:'Vous',p:points(),me:true});
 l.sort((a,b)=>b.p-a.p||(a.me?-1:1));l.forEach((x,i)=>x.r=i+1);
 const m=['🥇','🥈','🥉'],top=[l[1],l[0],l[2]];
 fill($('#podium'),top.map(x=>`<div class="pod r${x.r} ${x.me?'me':''} rv"><span class="m" aria-hidden="true">${m[x.r-1]}</span><b>${x.n}</b><span class="label">${x.p} pts</span></div>`).join(''));
 const me=l.find(x=>x.me);
 $('#tbody').innerHTML=l.map(x=>`<tr class="${x.me?'me':''}"><td>${x.r}</td><td>${x.n}${x.me?' (vous)':''}</td><td>${x.p}</td><td>${x.r<=3?'🏆 Podium':x.r<=6?'<span class="up">▲ En forme</span>':'<span class="down">▼ À rattraper</span>'}</td></tr>`).join('');
 $('#myrank').textContent=`Vous êtes ${me.r}${me.r===1?'er':'e'} avec ${me.p} pts.`;
}
/* ---------- CONSEILS + QUIZ + CONTACT ---------- */
function conseils(){
 const tc=$('#tipcat');tc.innerHTML='<option value="">Toutes catégories</option>'+Object.entries(CATS).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');
 const drawT=()=>fill($('#tips'),TIPS.filter(t=>!tc.value||t[0]===tc.value).map(t=>`<article class="card rv"><div class="tags"><span class="tag">${CATS[t[0]][1]} ${CATS[t[0]][0]}</span></div><h3>${t[1]}</h3><p>${t[2]}</p></article>`).join(''));
 tc.oninput=drawT;drawT();
 $('#quiz-qs').innerHTML=QUIZ.map((q,i)=>`<fieldset class="q" id="q${i}"><legend>${i+1}. ${q[0]}</legend>${q[1].map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join('')}<p class="fb" aria-live="polite"></p></fieldset>`).join('');
 $('#quiz').onsubmit=e=>{e.preventDefault();let sc=0,miss=0;
  QUIZ.forEach((q,i)=>{const c=$(`input[name=q${i}]:checked`),b=$('#q'+i),f=$('.fb',b);b.classList.remove('good','bad');
   if(!c){miss++;f.textContent='Réponse manquante.';return}
   if(+c.value===q[2]){sc++;b.classList.add('good');f.textContent='✔ Correct. '+q[3]}else{b.classList.add('bad');f.textContent='✘ Incorrect. Bonne réponse : '+q[1][q[2]]+'. '+q[3]}});
  const r=$('#qres');r.className='ok';r.textContent=miss?`Répondez aux ${miss} question(s) manquante(s) pour un score complet. Score actuel : ${sc}/5.`:`Score final : ${sc}/5 ${sc>=4?'– excellent !':sc>=3?'– bien joué !':'– relisez nos conseils et réessayez.'}`};
 const F=$('#cform');
 const rules={cn:v=>v.trim().length>=2||'Entrez votre nom (2 caractères minimum).',ce:v=>/^\S+@\S+\.\S+$/.test(v.trim())||'Entrez un email valide, ex. nom@mail.com.',cs:v=>v.trim().length>=3||'Entrez un sujet (3 caractères minimum).',cm:v=>v.trim().length>=10||'Votre message doit contenir au moins 10 caractères.'};
 F.onsubmit=e=>{e.preventDefault();let ok=true;
  Object.keys(rules).forEach(id=>{const el=$('#'+id),r=rules[id](el.value),er=$('#e'+id);er.textContent=r===true?'':r;el.setAttribute('aria-invalid',r!==true);if(r!==true)ok=false});
  const c=$('#cok');if(!ok){c.textContent='';c.className='';return}
  S.msgs.push({n:$('#cn').value,e:$('#ce').value,s:$('#cs').value,m:$('#cm').value,d:new Date().toISOString()});save();
  c.className='ok';c.textContent='Merci '+$('#cn').value.trim()+' ! Votre message est enregistré localement (simulation : aucun email n’est envoyé).';F.reset()};
}
({home,defis,parcours,classement,conseils})[page]?.();
reveal();
