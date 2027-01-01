/* musique d'ambiance : le navigateur n'autorise le son qu'après un premier geste (clic, touche, toucher) */
(function(){
const a=new Audio('img/musique.mp3');a.loop=true;a.volume=0;a.preload='auto';
const b=document.createElement('button');b.id='snd';b.setAttribute('aria-label','Musique');b.innerHTML='<span class="eq"><i></i><i></i><i></i><i></i></span><span class="lb">Son</span>';document.body.appendChild(b);
const st=document.createElement('style');st.textContent=`#snd{position:fixed;left:18px;bottom:18px;z-index:400;display:flex;align-items:center;gap:8px;border:0;background:rgba(255,255,255,.85);backdrop-filter:blur(10px);color:#16213d;border-radius:99px;padding:10px 14px;font:400 13px/1 'DM Serif Text',serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;box-shadow:0 8px 24px rgba(22,33,61,.12)}
#snd .eq{display:flex;gap:2px;align-items:flex-end;height:14px}#snd .eq i{width:3px;height:4px;background:currentColor;border-radius:1px}
#snd.on .eq i{animation:eq .9s ease-in-out infinite}#snd.on .eq i:nth-child(2){animation-delay:.2s}#snd.on .eq i:nth-child(3){animation-delay:.4s}#snd.on .eq i:nth-child(4){animation-delay:.1s}
@keyframes eq{0%,100%{height:4px}50%{height:14px}}`;document.head.appendChild(st);
let on=false,want=true,t,unlocked=false;const ok=()=>window.pfMusicOK===undefined||window.pfMusicOK;
function fade(to){clearInterval(t);t=setInterval(()=>{const v=a.volume+(to>a.volume?.008:-.005);if((to>a.volume&&v>=to)||(to<=a.volume&&v<=to)){a.volume=Math.max(0,Math.min(1,to));clearInterval(t);if(to===0)a.pause();return}a.volume=Math.max(0,Math.min(1,v))},60)}
function play(){if(!ok()){b.querySelector('.lb').textContent='Son';return}a.play().then(()=>{on=true;b.classList.add('on');b.querySelector('.lb').textContent='Couper le son';unlocked=true;fade(.16);document.dispatchEvent(new Event('pf-sound'))}).catch(()=>{})}
function stop(){on=false;b.classList.remove('on');b.querySelector('.lb').textContent='Activer le son';fade(0)}
b.addEventListener('click',e=>{e.stopPropagation();if(on){want=false;stop()}else{want=true;play()}});
const first=()=>{unlocked=true;if(want&&!on)play();['pointerdown','keydown','touchstart'].forEach(ev=>removeEventListener(ev,first,true))};
['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,first,true));
b.querySelector('.lb').textContent='Activer le son';
play();if(document.readyState!=='complete')addEventListener('load',()=>{if(want&&!on)play()});
addEventListener('scroll',()=>{if(!unlocked||!want)return;if(!ok()&&on){on=false;b.classList.remove('on');fade(0)}else if(ok()&&!on)play()},{passive:true});
})();
