/* ---- escribir en el celular (tec_): al salir el teclado, el cuadro se acomoda en lo que queda visible.
   Con el celular parado el juego va girado 90 grados pero el teclado no: mientras se escribe, el cuadro se endereza para quedar igual que el teclado.
   El mundo no cambia de tamaño mientras tanto. ---- */
const TEC={r:null,d:null,t:0};
{const s=document.createElement('style');s.textContent=`.tec{box-sizing:border-box!important;z-index:41!important;place-items:start center!important;overflow:auto}
#rk2.tecmin{padding-inline:max(8px,var(--sl,0px)) max(8px,var(--sr,0px))}#rk2.tecmin form{grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px 10px;margin:5px;padding:8px 10px;width:min(100% - 10px,640px);box-shadow:0 0 0 3px var(--ink)}
#rk2.tecmin h2,#rk2.tecmin p:not(.er),#rk2.tecmin .bs button:not(.ok){display:none}#rk2.tecmin label{font-size:0;gap:0}#rk2.tecmin input{min-height:46px}#rk2.tecmin .er{grid-column:1/-1;grid-row:2;font-size:15px;line-height:1.2}#rk2.tecmin .bs button{flex:none;min-height:46px;padding:0 20px}#rk2.tecmin form:has(textarea){grid-template-columns:minmax(0,1fr) auto}`;document.head.append(s)}
const tec_campo=q=>q&&q.matches&&q.matches('input:not([type=range]):not([type=checkbox]):not([type=radio]),textarea')&&!q.readOnly;
function tec_pone(){const r=TEC.r,v=window.visualViewport;if(!r)return;if(r.hidden||!r.isConnected||!r.querySelector('input,textarea'))return tec_quita();
 const W=TEC.w,H=TEC.h,sv=v?Math.min(H,v.height):H,arr=v?Math.max(0,v.offsetTop):0,aba=Math.max(0,H-sv-arr),min=sv<260,s=r.style;
 r.classList.add('tec');r.classList.toggle('tecmin',min);
 s.inset='0 auto auto 0';s.width=W+'px';s.height=H+'px';s.paddingTop=arr+(min?0:12)+'px';s.paddingBottom=aba+(min?0:8)+'px';s.transformOrigin='0 0';s.transform=gira?`matrix(0,-1,1,0,0,${W})`:'none'}
function tec_quita(){const r=TEC.r;if(!r)return;TEC.r=null;if(TEC.o)TEC.o.disconnect();r.classList.remove('tec','tecmin');for(const k of['inset','width','height','paddingTop','paddingBottom','transformOrigin','transform'])r.style[k]='';setTimeout(()=>{if(!TEC.r){TEC.d=null;try{scrollTo(0,0)}catch(e){}tam()}},260)}
/* solo en pantallas de tocar: en computador no hay teclado que tape */
$('esc').addEventListener('focusin',q=>{if(CTRL.pc||!tec_campo(q.target))return;let r=q.target;while(r&&r.parentNode!==$('esc'))r=r.parentNode;if(!r||r.id==='hud'||r.id==='ini')return;
 if(TEC.r!==r){tec_quita();if(!TEC.d){TEC.w=innerWidth;TEC.h=innerHeight;TEC.d=giraPantalla()}TEC.r=r;TEC.o=new MutationObserver(tec_pone);TEC.o.observe(r,{attributes:true,attributeFilter:['hidden'],childList:true})}tec_pone();setTimeout(tec_pone,350)});
{const g=giraPantalla;giraPantalla=function(){return TEC.r&&TEC.d||g()}}
if(window.visualViewport)for(const k of['resize','scroll'])visualViewport.addEventListener(k,()=>{if(!TEC.r)return;clearTimeout(TEC.t);TEC.t=setTimeout(()=>{try{if(scrollY)scrollTo(0,0)}catch(e){}tec_pone()},30)});
/* si de verdad gira el celular mientras escribe, se vuelve a medir */
addEventListener('orientationchange',()=>{const r=TEC.r;if(!r)return;const f=document.activeElement;if(f&&r.contains(f))f.blur();tec_quita()});
