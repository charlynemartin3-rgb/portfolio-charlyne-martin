/* Contenu commun aux 5 propositions : textes et images repris du portfolio, sans détourage ajouté */
(function(){
const I=n=>/^(img\/|https?:|blob:|data:|\/)/.test(n)?n:'img/'+n+'.webp';
window.I=I;
window.PF={
 me:{mail:'charlynemartin3@gmail.com',tel:'06 76 28 08 44',telh:'0676280844',dispo:'Stage dès le 12 avril 2027 · Alternance en septembre 2027',
  lecture:'J’ai 21 ans et je suis originaire de Quimper. Je suis en troisième année de design produit à l’ESDAC Rennes. Je m’intéresse au design lié au sport et au packaging, mais je suis curieuse de tout. Sur la piste, je cours le 60 et le 100 mètres haies : l’athlétisme m’apprend la persévérance, l’exigence et le dépassement de soi. Je les applique à chaque projet.',
  outils:['Rhino','Blender','Illustrator','InDesign','Photoshop','VS Code','Claude Code']},
 projets:[
 {id:'reball',c:'#d86a1a',t:'Reball',cat:'Accessoire',w:'une matière',ev:'reball-full',sub:'Une seconde vie.',
  desc:'Dans le cadre d’une collaboration avec L’Équipière, nous avons créé avec mon binôme un sac banane upcyclé à partir de ballons de basket et de football, complétés par du filet de badminton et une demi-balle de tennis pour la fermeture. Un accessoire tendance, coloré et durable, qui donne une seconde vie à des équipements de sport.',
  tags:['Upcycling','En binôme','Workshop L’Équipière'],
  g:[['reball-porte','Porté'],['reball-interieur','L’intérieur et la fermeture'],['reball-matieres','Les matières'],['reball-epaule','En bandoulière'],['reball-dos','Dans le dos'],['reball-materiaux','Filet de badminton, demi-balle de tennis, ballons de foot et de basket']]},
 {id:'banc',c:'#1f7a4d',t:'Banc Roland-Garros',cat:'Mobilier',w:'une couleur',ev:'banc-3d2',sub:'Et si on faisait une vraie pause pendant Roland-Garros ?',
  desc:'En partant de cette idée, j’imagine une alcôve arrondie en béton peint, assez haute, qui crée un coin à l’écart, presque coupé du reste. Les poufs-glacières en cuir se déplacent selon la position souhaitée et gardent le nécessaire au frais. Un espace simple, pour un moment au calme, loin de l’agitation du public.',
  tags:['Rough aux Promarkers','Maquette','Banc réalisé en 3D'],
  g:[['banc-3d','Le banc réalisé en 3D'],['banc-maquette','La maquette'],['banc-zoom1','Détail de la maquette'],['banc-rough','Rough réalisé aux Promarkers'],['banc-zoom2','Le lettrage']]},
 {id:'ironman',c:'#b3261e',t:'Sèche-mains Iron Man',cat:'Objet',w:'un geste',ev:'ironman-photo',sub:'Le pouvoir de l’arc-reactor, au bout des doigts.',
  desc:'Inspiré du cœur d’Iron Man, ce sèche-mains à air pulsé reprend les codes visuels de l’arc-reactor. Les contrastes rouge, jaune et bleu rappellent l’énergie du réacteur, tandis que sa forme conique guide naturellement les mains vers le centre du flux d’air. Réalisé en ABS recyclé, il est pensé pour un séchage rapide et intuitif.',
  tags:['ABS recyclé','Recherche de concept','Mise en situation'],
  g:[['ironman-situation','Mise en situation'],['ironman-arc','L’arc-reactor'],['ironman-silhouette','L’entrée des mains'],['ironman-main','Recherche de concept'],['ironman-c3','Recherche de concept'],['ironman-c4','Recherche de concept'],['ironman-c1','Recherche de concept']]},
 {id:'porsche',c:'#c48a0c',t:'Borne de recharge Porsche',cat:'Objet',w:'une silhouette',ev:'porsche-ia2',sub:'Quatre concepts, une seule silhouette : celle de la 911.',
  desc:'Objectif : développer la capacité d’itération à travers la création d’une borne de recharge électrique Porsche, déclinée en vues de face, de côté et en perspective. Le concept retenu s’inspire de la célèbre Porsche 911 : polyéthylène brillant, polycarbonate et carrosserie en carbonate.',
  tags:['Croquis','Promarkers','Rendu généré par IA'],
  g:[['porsche-ia','Rendu généré par intelligence artificielle'],['porsche-final','Le concept retenu'],['porsche-c1','Concept 1'],['porsche-c2','Concept 2'],['porsche-c3','Concept 3'],['porsche-concept','Le concept, inspiré de la 911']]},
 {id:'spike',c:'#5b4fc4',t:'Spike',cat:'Bijou',w:'une attitude',ev:'spike-cut',sub:'La mode oui. Le contact physique non.',
  desc:'Un bijou d’épaule en épingles à cheveux, inspiré du hérisson. Loin des bijoux traditionnels, il investit le corps comme une véritable œuvre d’expression : audacieux, surprenant et mémorable. Il est livré avec sa notice de fabrication en dépliant, 8 étapes et 45 minutes.',
  tags:['Épingles à cheveux','Notice en 8 étapes','Projet d’école'],
  g:[['spike-epaule','Porté sur l’épaule'],['spike-pull','Sur un pull'],['spike-objet','L’objet seul'],['spike-notice1','La notice de fabrication'],['spike-notice2','Chaque geste est dessiné']]},
 {id:'stage',c:'#56637a',t:'Vide-poche ByKarbon',lab:'Projet de stage · ByKarbon',w:'une ligne',ev:'stage-rendu',sub:'Le carbone recyclé de la voile, en objet du quotidien.',
  desc:'À Quimper, ByKarbon transforme le carbone recyclé de la voile et du sport automobile en objets d’exception. Ce vide-poche s’inspire des lignes de la voile de haute performance. Il est fait de facettes collées, pour une fabrication en série.',
  tags:['Projet de stage','Carbone monolithique','Rendu Blender'],
  g:[['stage-rendu','Rendu réaliste, réalisé sur Blender'],['stage-carbone','Carbone monolithique'],['stage-moodboard','Moodboard : la voile de haute performance'],['stage-plan','Plan du vide-poche'],['stage-cote','Vue de côté'],['stage-perspective','Vue en perspective']]}
 ],
 savoir:[
  {id:'dessin',t:'Dessin & rough',p:'Je commence toujours à la main. Le croquis me sert à chercher vite, le rough au feutre à montrer l’intention avant la 3D.',
   items:[['dessin-chanel','Sac Chanel × Ester Expósito','Un sac en forme de robe, rouge comme la marquise d’Élite, avec la chaîne du 2.55.'],['dessin-montres','Montres','Dessin'],['dessin-lego','Playmobil et Lego','Dessin'],['dessin-creet','Mobilier CREET','Rough aux Promarkers'],['dessin-coin','Coin artiste','Rough'],['dessin-comptoir','Comptoir de paiement','Rough']]},
  {id:'maquettage',t:'Maquettage',p:'Fabriquer en vrai pour comprendre un objet : ses volumes, ses assemblages, ses détails. Carton, papier, impression 3D.',
   items:[['mq-jordan','La Jordan 1','Maquette en papier de l’Air Jordan 1 « Chicago ».',['7163','7172','7173','7174','7175','7178','7179','7180','7181','7184','7185','7186','7187'].map(n=>'mq-jordan-'+n)],
          ['mq-trophee','Le trophée','Le trophée de la Ligue des Champions, uniquement en carton.',['7133','7135','7140','7143','7148','7149','7150','7151','7152','7153','7157','7158'].map(n=>'mq-trophee-'+n)],
          ['mq-lampe','La lampe PH 3/2','Lampe de Poul Henningsen à l’échelle 1/6, en papier.'],['mq-theiere','La théière l’Utah','D’après un modèle 3D, assemblée avec des connecteurs imprimés en 3D et des pics à brochette cintrés.']]},
  {id:'3d',t:'Modélisation 3D',p:'Rhino pour construire une forme précise et la préparer à la fabrication. Blender pour la montrer en rendu réaliste, comme si l’objet existait déjà.',
   items:[['3d-roue','La roue de la fortune · Rhino','Une roue murale en PEHD recyclé et verre, pour que les voisins d’un immeuble partagent leurs jeux de société.',['3d-roue-zoom']],['3d-stabilo','Le Stabilo · Rhino','Un objet du quotidien, modélisé au détail près.',['3d-stabilo2']],['3d-ricard-verre','Les carafes Ricard · Blender','Une re-conception en terre cuite jaune, à partir du verre, du doseur et de l’étiquette historique.'],['3d-ricard-dose','La Juste Dose · Blender',''],['3d-ricard-etiquette','L’Étiquette · Blender','']]}
 ]
};
/* visionneuse partagée */
let lb,li,lp,grp=[],gi=0;
function build(){lb=document.createElement('div');lb.id='pf-lb';lb.innerHTML='<button class="x" aria-label="Fermer">×</button><button class="pv" aria-label="Précédente">←</button><figure><img alt=""><figcaption></figcaption></figure><button class="nx" aria-label="Suivante">→</button>';document.body.appendChild(lb);li=lb.querySelector('img');lp=lb.querySelector('figcaption');
 const st=document.createElement('style');st.textContent='#pf-lb{position:fixed;inset:0;z-index:999;background:rgba(244,242,238,.97);display:grid;place-items:center;opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s;padding:6vh 7vw}#pf-lb.open{opacity:1;visibility:visible;transition:opacity .3s}#pf-lb figure{margin:0;text-align:center}#pf-lb img{max-width:86vw;max-height:80vh;object-fit:contain;margin:0 auto;transform:scale(.96);transition:transform .4s cubic-bezier(.2,.8,.2,1)}#pf-lb.open img{transform:none}#pf-lb figcaption{margin-top:12px;font:14px/1.4 system-ui,sans-serif;color:#18243f;opacity:.75}#pf-lb button{position:absolute;border:0;background:#fff;color:#18243f;width:48px;height:48px;border-radius:50%;cursor:pointer;font-size:20px;box-shadow:0 6px 20px rgba(0,0,0,.08)}#pf-lb .pv{left:2vw;top:50%}#pf-lb .nx{right:2vw;top:50%}#pf-lb .x{right:2vw;top:2vw}#pf-lb.one .pv,#pf-lb.one .nx{display:none}#pf-lb figcaption{font-family:\'DM Serif Text\',serif}';document.head.appendChild(st);
 lb.addEventListener('click',e=>{if(lb.dataset.sw)return;if(e.target.closest('.nx'))return go(1);if(e.target.closest('.pv'))return go(-1);close()});
 let tx=null,wa=0,wl=0;lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>45&&grp.length>1){lb.dataset.sw=1;go(dx<0?1:-1);setTimeout(()=>delete lb.dataset.sw,350)}},{passive:true});
 lb.addEventListener('wheel',e=>{e.preventDefault();if(grp.length<2)return;const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY,now=performance.now();if(now-wl<420){wl=now;return}wa+=d;if(Math.abs(wa)>30){go(wa>0?1:-1);wa=0;wl=now}},{passive:false});
 addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)})}
function show(){li.src=I(grp[gi][0]);lp.textContent=(grp[gi][1]||'')+(grp.length>1?`  ·  ${gi+1} / ${grp.length}`:'');lb.classList.toggle('one',grp.length<2);li.animate([{opacity:0},{opacity:1}],{duration:280})}
function go(d){gi=(gi+d+grp.length)%grp.length;show()}
function close(){lb.classList.remove('open')}
window.pfLightbox=function(list,i){if(!lb)build();grp=list;gi=i||0;show();requestAnimationFrame(()=>lb.classList.add('open'))};
/* texte qui se lit en défilant */
window.pfReveal=function(el,text){el.innerHTML=text.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');const ws=[...el.children];
 const f=()=>{const r=el.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.3)));const k=Math.round(p*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<k))};
 addEventListener('scroll',f,{passive:true});f();return f};
window.pfInView=function(sel,cls='in',th=.15){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add(cls);io.unobserve(e.target)}}),{threshold:th});document.querySelectorAll(sel).forEach(e=>io.observe(e))};
})();
/* fiche projet plein écran, partagée ; chaque proposition l'habille (.pf-sheet) */
(function(){
let s;
window.pfProjectHTML=function(p,i){return `<div class="sh-head"><span class="sh-n">${p.lab||('Projet 0'+(i+1))}</span><h2>${p.t}</h2><p class="sh-sub">${p.sub}</p><p class="sh-desc">${p.desc}</p><div class="sh-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></div>
 <div class="sh-gal">${p.g.map((g,k)=>`<figure data-k="${k}"><img src="${I(g[0])}" alt="${g[1]}" loading="lazy"><figcaption>${g[1]}</figcaption></figure>`).join('')}</div>`};
window.pfSheet=function(id,opt={}){
 const i=PF.projets.findIndex(p=>p.id===id),p=PF.projets[i];if(!p)return;
 if(!s){s=document.createElement('div');s.className='pf-sheet';document.body.appendChild(s);
  s.addEventListener('click',e=>{const f=e.target.closest('.sh-gal figure');if(f){const P=PF.projets[+s.dataset.i];pfLightbox(P.g,+f.dataset.k);return}
   if(e.target.closest('.sh-x'))close();const n=e.target.closest('.sh-next');if(n)pfSheet(PF.projets[(+s.dataset.i+1)%PF.projets.length].id,{x:innerWidth/2,y:innerHeight/2})});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&s.classList.contains('open')&&!document.querySelector('#pf-lb.open'))close()})}
 const nx=PF.projets[(i+1)%PF.projets.length];s.dataset.i=i;s.style.setProperty('--pc',p.c);
 s.style.setProperty('--ox',(opt.x??innerWidth/2)+'px');s.style.setProperty('--oy',(opt.y??innerHeight/2)+'px');
 s.innerHTML=`<button class="sh-x" aria-label="Fermer">×</button><div class="sh-in">${pfProjectHTML(p,i)}<button class="sh-next">Projet suivant : ${nx.t} →</button></div>`;
 s.scrollTop=0;s.classList.remove('open');void s.offsetWidth;s.classList.add('open');document.documentElement.style.overflow='hidden';
 function close(){s.classList.remove('open');document.documentElement.style.overflow=''}
 window.pfSheetClose=close;
};
})();
