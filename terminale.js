// ST / 87 — terminale segreto del portfolio. Nessuna dipendenza esterna.
(() => {
  const logo = document.querySelector('.navbar .logo');
  if (!logo || document.querySelector('#st87')) return;
  const host = document.createElement('div');
  host.id = 'st87';
  document.body.append(host);
  const root = host.attachShadow({mode:'open'});
  const minus = matchMedia('(prefers-reduced-motion: reduce)');
  const en = () => document.documentElement.lang === 'en';
  const t = (it,eng) => en() ? eng : it;
  root.innerHTML = `
<style>
*{box-sizing:border-box}
[hidden]{display:none!important}
dialog{background:transparent;color:#7aff95;position:fixed;inset:0;padding:0;border:0;margin:auto;width:min(880px,96vw);max-width:100%;max-height:98dvh;overflow:auto;font:16px/1.5 Consolas,"Courier New",monospace;scrollbar-color:#245d38 #020a06}
dialog::backdrop{background:radial-gradient(ellipse at center,#0c251dc9,#010604f7 85%)}
button,input{font:inherit;color:inherit;background:none;border:0}
button{cursor:pointer;touch-action:manipulation}
button:focus-visible,a:focus-visible{outline:2px solid #99ffae;outline-offset:2px}
.case{padding:clamp(10px,3vw,34px);padding-bottom:0;background:linear-gradient(140deg,#48514d,#252d29 46%,#171d1a);box-shadow:inset 1px 2px 3px #89938e,inset -3px -4px 5px #090e0b;border-radius:26px}
.rim{padding:clamp(7px,1.8vw,22px);background:linear-gradient(155deg,#090f0b 30%,#222b25 56%,#465047);border-radius:24px;box-shadow:0 1px 2px #738074,0 -1px 3px black}
.screen{position:relative;overflow:hidden;isolation:isolate;border-radius:5% / 8%;height:min(550px,70dvh,var(--vh,100vh));min-height:320px;background:radial-gradient(ellipse,#062815,#021609 68%,#000804);box-shadow:inset 0 0 24px #000,0 0 5px black;text-shadow:0 0 9px #35ff6966;display:flex;flex-direction:column;padding:clamp(16px,3vw,34px)}
.screen::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(#0000 0 2px,#0003 2px 3px),linear-gradient(155deg,#c7ffdb0d,transparent 35%);pointer-events:none;z-index:3}
canvas{position:absolute;inset:0;width:100%;height:100%;z-index:-1;opacity:.34;mask-image:linear-gradient(90deg,black,transparent 25%,transparent 75%,black)}
nav,footer,.prompt,.choices{display:flex;align-items:center}
nav{letter-spacing:.13em;font-size:12px;color:#75e194;border-bottom:1px solid #34744b85;gap:12px;padding-bottom:8px}
nav span{margin-right:auto}
nav button{font-size:22px;line-height:1;width:36px;height:36px}
nav button:hover{color:white}
footer{height:clamp(48px,8vh,74px);gap:18px;color:#a6afa8;font:700 13px Arial,sans-serif;letter-spacing:3px;text-shadow:0 2px 1px #000;padding:0 10px}
footer i{flex:1;max-width:145px;background:repeating-linear-gradient(90deg,#090f0b 0 3px,#515954 3px 4px,transparent 4px 7px);height:16px;margin-right:auto}
footer b{width:8px;height:8px;border-radius:50%;background:#74ff9a;box-shadow:0 0 10px #63ff97}
footer button{padding:0;width:32px;height:30px;border-radius:7px;box-shadow:0 1px 1px #525c57,inset 0 1px 4px black;color:#a1afa6;font:18px Arial}
.intro{margin:auto 0;text-align:center;padding:12px 0;overflow:auto}
small{font:12px/1.5 monospace;letter-spacing:.16em;color:#6bce88}
h2{font-size:clamp(20px,4.1vw,39px);line-height:1.16;letter-spacing:-.05em;min-height:3.5em;white-space:pre-line;margin:20px auto 28px;color:#95ffab;text-shadow:0 0 12px #4aff7170}
h2:after{content:'_';animation:cursor 1.4s steps(2) infinite}
@keyframes cursor{50%{opacity:.3}}
.choices{justify-content:center;gap:clamp(8px,6vw,80px)}
.choices button{font-size:14px;width:160px;padding:12px 0;text-shadow:inherit}
.choices i{position:relative;display:block;margin:0 auto 24px;width:clamp(68px,11vw,105px);aspect-ratio:2.6;border-radius:99px;background:radial-gradient(ellipse at 29% 21%,#fff9,transparent 20%),linear-gradient(#ffbeb5,#ff362f 20%,#ef1219 52%,#790309 86%,#ff4a45);box-shadow:inset 0 0 5px #380403ab,0 0 30px #ff25255c,0 13px 10px #0008;transform:rotate(-18deg);transition:scale .25s}
.choices i:after{content:'';position:absolute;left:49%;width:2px;height:100%;background:#0005;box-shadow:1px 0 #fff5}
.choices button+button i{filter:hue-rotate(218deg);transform:rotate(18deg)}
.choices button:is(:hover,:focus-visible) i{scale:1.1}
.shell{display:flex;flex-direction:column;min-height:0;flex:1;gap:8px}
.log{flex:1;min-height:0;overflow:auto;padding:12px 2px;white-space:pre-wrap;overflow-wrap:anywhere;scrollbar-color:#26733b transparent}
.log div{margin:0 0 10px}
.cmd,a{color:#bbffc5}
.prompt{gap:9px;padding-top:10px;border-top:1px solid #337844}
input{flex:1;width:0;min-width:0;outline:0;caret-color:#96ffac;padding:4px 0;border-radius:0}
.keys{display:flex;gap:7px;overflow:auto;padding:4px}
.keys button,.prompt button{font-size:13px;border:1px solid #337844;border-radius:4px;padding:5px 6px}
.keys button:hover,.prompt button:hover{background:#154f2c}
@media(max-width:550px){
.screen{height:min(74dvh,var(--vh,100vh));border-radius:15px}
nav,small{font-size:10px;letter-spacing:.07em}
.choices button{font-size:12px}
h2{min-height:3.6em}
.shell{font-size:14px}
input{font-size:16px}
}
@media(max-height:520px){.case{padding:6px}.rim{padding:4px}footer{display:none}.screen{height:min(89dvh,var(--vh,100vh));min-height:0;padding:10px 18px}.intro{margin:auto 0}h2{font-size:19px;margin:6px 0;min-height:3.5em}.choices i{width:60px;margin-bottom:10px}.keys{display:none}}

.intro{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:safe center}
h2{font-size:clamp(20px,3vw,30px);margin:10px auto 16px}
.choices i{width:clamp(60px,10vw,76px);margin-bottom:14px}
.choices button{padding:10px 0}
.shell{flex:1}
.intro:not([hidden])+.shell{flex:none}
.intro:not([hidden])+.shell .log:empty{display:none}
.prompt{background:#041a0d;border:1px solid #34744b;border-radius:6px;padding:5px 8px;cursor:text}
.prompt:focus-within{border-color:#7aff95}
input::placeholder{color:#8acc9b}
.keys{display:flex;flex-shrink:0;flex-wrap:wrap;justify-content:center;gap:5px}
.keys button{flex:auto}
@media(max-width:550px){.keys{display:grid;grid-template-columns:repeat(5,1fr)}.keys button{padding:8px 0;font-size:clamp(9px,2.7vw,13px)}.prompt{font-size:12px;gap:4px}.choices{gap:4px}.choices button{font-size:11px}}
@media(max-height:600px){.intro small, .intro h2{display:none}.screen{min-height:0;height:88dvh}.case{padding:6px}footer{display:none}.rim{padding:4px}.keys{flex-wrap:nowrap;justify-content:flex-start;display:flex}.keys button{padding:6px}.choices i{width:48px;margin-bottom:8px}}
@media(max-height:350px){.intro:not([hidden])+.shell .keys{display:none}.choices i{display:none}}
@media(prefers-reduced-motion:reduce){h2:after{animation:none}.choices i{transition:none}}
@media(prefers-reduced-motion:no-preference){
  dialog[open] .screen{animation:accensione .65s ease-out}
  @keyframes accensione{0%{opacity:.15;filter:brightness(.4)}60%{opacity:1;filter:brightness(1.12)}100%{filter:brightness(1)}}
}
</style>
<dialog aria-label="ST / 87"><div class="case"><div class="rim"><div class="screen">
<canvas hidden aria-hidden="true"></canvas>
<nav><span>ST / 87 &nbsp;·&nbsp; SIMONE TEDESCO</span><button class="close">×</button></nav>
<div class="intro"><small></small><h2></h2>
<div class="choices"><button id="red"><i></i><span></span></button><button id="blue"><i></i><span></span></button></div></div>
<div class="shell"><div class="log" role="log" aria-live="polite"></div>
<form class="prompt"><label for="entry">st@87:~$</label><input id="entry" autofocus autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="100"><button>↵</button></form>
<div class="keys"></div></div>
</div></div><footer>ST-87<i></i><b></b><button>⏻</button></footer></div></dialog>`;
  const $ = s=>root.querySelector(s);
  const modal=$('dialog'), log=$('.log'), input=$('input'), canvas=$('canvas');
  let rain, writer, oldOverflow, drops=[], history=[], pos=0;
  function paint(){
    if(canvas.width!==canvas.clientWidth || canvas.height!==canvas.clientHeight){
      canvas.width=canvas.clientWidth; canvas.height=canvas.clientHeight;
      drops=Array.from({length:Math.ceil(canvas.width/16)},()=>Math.random()*canvas.height);
    }
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#03140930';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.font='13px monospace';ctx.fillStyle='#51e37b';
    drops.forEach((y,i)=>{
      ctx.fillText('01ST87<>/{}+*アカミム'[Math.floor(Math.random()*16)],16*i,y);
      drops[i]=y>canvas.height+60 ? -Math.random()*150:y+15;
    });
  }
  function matrix(on){
    clearInterval(rain);rain=null;
    canvas.hidden=!on;
    if(!on)return;
    paint();
    if(!minus.matches)rain=setInterval(paint,130);
  }
  const close=()=>modal.close();
  $('.close').onclick=$('footer button').onclick=$('#blue').onclick=close;
  modal.onclose=()=>{
    clearInterval(writer);
    matrix(false);
    document.documentElement.style.overflow=oldOverflow;
    log.replaceChildren();input.value='';history=[];pos=0;
  };
  function open(){
    oldOverflow=document.documentElement.style.overflow;
    document.documentElement.style.overflow='hidden';
    $('.intro').hidden=false;
    log.replaceChildren();input.value='';history=[];pos=0;
    input.placeholder=t('Scrivi qui…','Type here…');
    $('small').textContent=t('> SEGNALE RICEVUTO','> SIGNAL RECEIVED');
    $('#red span').textContent=t('Mostra comandi','Show commands');
    $('#blue span').textContent=t('Torna al portfolio','Back to portfolio');
    for(const node of [$('.close'),$('footer button')])node.setAttribute('aria-label',t('Chiudi','Close'));
    $('.prompt button').setAttribute('aria-label',t('Invia','Send'));
    const msg=t('Segui il segnale.\nEntra nel mondo di\nSimone Tedesco.','Follow the signal.\nEnter Simone Tedesco’s world.');
    const title=$('h2');
    title.textContent=minus.matches ? msg : '';
    title.setAttribute('aria-label',msg);
    clearInterval(writer);
    if(!minus.matches){
      let i=0;
      writer=setInterval(()=>{
        title.textContent=msg.slice(0,++i);
        if(i>=msg.length)clearInterval(writer);
      },42);
    }
    modal.showModal();
    input.focus({preventScroll:true});
    matrix(true);
  }
  function line(text,css=''){
    const el=document.createElement('div');el.className=css;el.textContent=text;
    log.append(el);log.scrollTop=log.scrollHeight;return el;
  }
  const read=s=>Array.from(document.querySelectorAll(s),x=>x.textContent.trim().replace(/\s+/g,' ')).join('\n');
  const help=()=>t('Chi sono · percorso · competenze','About me · education · skills')+'\n  about   education   skills\n'+t('Progetti · passioni · contatti','Projects · hobbies · contact')+'\n  projects   hobbies   contact\n'+t('Pioggia digitale · pulisci · esci','Digital rain · clear · exit')+'\n  matrix   clear   exit';
  function run(raw){
    const command=raw.trim().toLowerCase();input.value='';
    if(!command){if(!$('.intro').hidden)run('help');return;}
    if(!$('.intro').hidden){
      clearInterval(writer);
      matrix(false);
      $('.intro').hidden=true;
    }
    history.push(command);pos=history.length;
    line('st@87:~$ '+command,'cmd');
    switch(command){
      case 'help': line(help());break;
      case 'about':line('Simone Tedesco  /  IT Support & Software Development\n'+read('.about-content p:nth-of-type(2),.about-content p:nth-of-type(3)'));break;
      case 'skills':line(read('#skills .skill span').split('\n').join('  ·  '));break;
      case 'projects':line(read('#projects h3'));break;
      case 'education':line(read('.about-content p:first-of-type'));break;
      case 'hobbies':line(read('#passioni .passioni-grid span') || t('Calcio · Palestra · Cinema · Grafica digitale · Videogames','Football · Gym · Cinema · Digital design · Video games'));break;
      case 'contact':
        document.querySelectorAll('#contact a[href]').forEach(a=>{
          const link=document.createElement('a');link.href=a.href;link.textContent=a.href.replace('mailto:','');
          if(a.protocol==='https:'){link.target='_blank';link.rel='noopener noreferrer'}
          line('').append(link);
        });break;
      case 'matrix':matrix(canvas.hidden);line(canvas.hidden?'Matrix OFF':'Matrix ON');break;
      case 'clear':log.replaceChildren();break;
      case 'exit':close();return;
      default:line(t('Comando sconosciuto. Digita help.','Unknown command. Type help.'));
    }
    log.scrollTop=log.scrollHeight;if(matchMedia("(pointer:fine)").matches)input.focus({preventScroll:true});
  }
  $('#red').onclick=()=>run('help');
  $('.prompt').onclick=e=>{if(e.target===$('.prompt'))input.focus()};
  $('.screen').onclick=e=>{if(!e.target.closest('button,input,a,label') && !window.getSelection()?.toString())input.focus({preventScroll:true})};
  modal.addEventListener('keydown',e=>{
    if(e.target===input||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
    if(/^[a-zA-Z]$/.test(e.key)){
      e.preventDefault();input.focus({preventScroll:true});input.value+=e.key;
    }
  });
  for(const name of 'help about skills projects hobbies education contact matrix clear exit'.split(' ')){
    const btn=document.createElement('button');btn.textContent=name;btn.onclick=()=>run(name);$('.keys').append(btn);
  }
  $('form').onsubmit=e=>{e.preventDefault();run(input.value)};
  input.onkeydown=e=>{
    if(!['ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();pos=Math.min(history.length,Math.max(0,pos+(e.key==='ArrowUp'?-1:1)));input.value=history[pos]||'';
  };
  if(window.visualViewport){
    const resize=()=>{modal.style.setProperty("--vh",Math.max(210,window.visualViewport.height-140)+"px");modal.style.maxHeight=window.visualViewport.height*.96+'px';if(modal.open && root.activeElement===input)input.scrollIntoView({block:'nearest'})};
    window.visualViewport.addEventListener('resize',resize);resize();
  }
  // Un clic per la home, doppio clic sinistro per il terminale.
  let ritorno = null;
  logo.style.touchAction='manipulation';
  logo.style.userSelect='none';
  logo.addEventListener('click', e=>{
    if(e.button!==0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.defaultPrevented)return;
    if(e.detail===0 && e.pointerType!=='touch')return;
    e.preventDefault();
    if(ritorno!==null || e.detail===2){
      clearTimeout(ritorno);
      ritorno=null;
      if(!modal.open)open();
      return;
    }
    ritorno=setTimeout(()=>{
      ritorno=null;
      if(!modal.open)location.assign(logo.href);
    },450);
  });
})();
