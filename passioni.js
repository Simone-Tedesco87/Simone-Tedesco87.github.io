// Oltre il codice – contenuti, icone e stile della sezione.
(() => {
  const contatti = document.getElementById('contact');
  if (!contatti || document.getElementById('passioni')) return;
  const schede = [
    {
      it: ['Calcio','Il piacere di giocare','Mi alleno con costanza perché mi diverto. Dopo una giornata piena, mi basta scendere in campo e scambiare due passaggi con i compagni per staccare la spina.'],
      en: ['Football','The joy of playing','I train regularly because I enjoy it. After a busy day, all it takes is getting out on the pitch and passing the ball around with my teammates to clear my head.'],
      path: '<circle cx="24" cy="24" r="20"/><path d="M24 14l10 7-4 12H18l-4-12zM24 14V8l-7-3m7 3 7-3M14 21l-6-2-2-4m2 4-4 7m30-5 6-2 2-4m-2 4 4 7M18 33l-4 6-5-2m5 2 4 4m12-10 4 6 5-2m-5 2-4 4"/>'
    },
    {
      it: ['Palestra','Un momento per me','Mi alleno con costanza per stare bene con me stesso. La palestra è un momento che dedico a me, in cui posso liberare la mente e apprezzare i piccoli progressi che faccio nel tempo.'],
      en: ['Gym','Time for myself','I work out regularly because it makes me feel good about myself. The gym gives me time to clear my head and appreciate the small improvements I make along the way.'],
      path: '<g transform="rotate(-35 24 24)"><rect x="7" y="12" width="7" height="24" rx="2"/><rect x="34" y="12" width="7" height="24" rx="2"/><path d="M14 21h20m-20 6h20M7 17H3v14h4m34-14h4v14h-4"/></g>'
    },
    {
      it: ['Cinema','Realtà e illusioni','Da The Truman Show a Matrix, mi affascinano i film che ti fanno dubitare di quello che stai guardando. Di Blade Runner amo soprattutto l’atmosfera. I neon e i riflessi sull’asfalto della home sono il mio omaggio a quel mondo.'],
      en: ['Cinema','Reality and illusion','From The Truman Show to The Matrix, I love films that make me question what I’m seeing. What draws me to Blade Runner is its atmosphere. The neon lights and reflections on the wet pavement of my homepage are my tribute to that world.'],
      path: '<path d="M5 20h38v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM5 20 3 12l37-8 2 8zM12 10l7 7m5-10 7 7M5 28h38m-27-8-6 8m18-8-6 8m18-8-6 8"/>'
    },
    {
      it: ['Grafica digitale','Il calcio fuori dal campo','Creo grafiche per i social della squadra, dalle locandine delle partite ai risultati finali. Mi diverto a partire da un’idea, magari presa da un film o da un videogioco, e adattarla ai colori e alla storia della partita.'],
      en: ['Digital design','Football off the pitch','I create graphics for my team’s social media, from match posters to full-time scores. I enjoy taking an idea from a film or a video game and adapting it to the team’s colours and the story of each match.'],
      path: '<path d="M5 5l25 6 6 18-7 7-18-6zM5 5l13 13M26 39l13-13 5 5-13 13z"/><circle cx="21" cy="21" r="4"/>'
    },
    {
      it: ['Videogames','Dentro la storia','Nei videogiochi mi piace poter entrare nella storia e scegliere come muovermi. A volte mi ritrovo a esplorare un posto solo per vedere cosa c’è dietro l’angolo.'],
      en: ['Video games','Inside the story','I love stepping into a story and deciding where to go next. Sometimes I find myself exploring a place just to see what’s around the corner.'],
      path: '<path d="M17 11h14c6 0 9 4 11 12l2 10c1 7-5 9-9 4l-5-6H18l-5 6c-4 5-10 3-9-4l2-10c2-8 5-12 11-12zM11 21h10m-5-5v10"/><circle cx="30" cy="23" r="1.6"/><circle cx="35" cy="18" r="1.6"/>'
    }
  ];
  const stile = document.createElement('style');
  stile.textContent = `
  @media(min-width:821px) and (max-width:1070px){
    .navbar .nav-links{gap:clamp(10px,calc(10vw - 72px),35px)}
  }
 @media(max-width:820px){
    .navbar .nav-links a {
        font-size: min(3vw, 14px);
    }
}
  #passioni {scroll-margin-top:18px;background:var(--paper);color:var(--ink);padding-top:0}
  #passioni h2 {font:700 clamp(30px,4vw,37px)/1.2 var(--serif);letter-spacing:-.04em;margin-bottom:32px;color:inherit}
  .passioni-grid {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}
  .passioni-grid button,#passione-info {--tinta:#a3dfc5}
  .passioni-grid button:nth-child(2),#passione-info[data-i="1"] {--tinta:#a7d6ef}
  .passioni-grid button:nth-child(3),#passione-info[data-i="2"] {--tinta:#ffb997}
  .passioni-grid button:nth-child(4),#passione-info[data-i="3"] {--tinta:#cbb6ed}
  .passioni-grid button {position:relative;display:grid;justify-items:start;gap:32px;align-content:space-between;padding:25px;border:1px solid var(--st-edge);border-radius:16px;background:var(--wash);background:color-mix(in srgb,var(--paper),var(--tinta) 22%);line-height:1.2;font-family:inherit;font-weight:600;font-size:19px;color:inherit;text-align:left;cursor:pointer}
  .passioni-grid button:after {content:"↗";position:absolute;right:19px;top:15px;font:22px var(--mono)}
  .passioni-grid button:is(:hover,:focus-visible){background:color-mix(in srgb,var(--paper),var(--tinta) 38%)}
  #passioni button:focus-visible,#passione-info button:focus-visible{outline:2px solid var(--aqua);outline-offset:3px}
  @media(prefers-reduced-motion:no-preference){
    .passioni-grid button{transition:transform .22s,background .22s}
    .passioni-grid button:hover{transform:translateY(-5px)}
  }
  #passione-info {position:fixed;inset:0;margin:auto;padding:clamp(24px,5vw,44px);max-height:85svh;width:min(510px,92vw);background:var(--paper);color:var(--ink);border:1px solid var(--st-edge);border-radius:20px;text-align:left}
  #passione-info::backdrop {background:#03141e99;backdrop-filter:blur(6px)}
  body:has(#passione-info[open]) {overflow:hidden}
  #passione-info button {position:absolute;right:12px;top:12px;width:44px;height:44px;background:transparent;color:inherit;border:0;font:28px/1 sans-serif;cursor:pointer}
  #passione-info .passione-label {display:flex;align-items:center;gap:12px;position:static;background:transparent;box-shadow:none;border:0;font:600 15px var(--mono)}
  #passione-info svg {padding:8px;background:color-mix(in srgb,var(--paper),var(--tinta) 30%);border-radius:12px}
  #passione-info h3 {font:700 29px/1.15 var(--serif);margin:26px 0 14px}
  #passione-info p {font-size:17px;line-height:1.6;color:inherit}
  .passioni-grid button:nth-child(5),#passione-info[data-i="4"] {--tinta:#f7d56d}
  @media(max-width:1200px){.passioni-grid button{padding:18px;font-size:17px}}
  @media(max-width:1050px){.passioni-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.passioni-grid button:last-child{grid-column:1/-1;display:flex;align-items:center;justify-content:flex-start;gap:14px}}
  @media(max-width:540px){.passioni-grid{gap:10px}.passioni-grid button{padding:16px 12px;font-size:16px;gap:22px}.passioni-grid button:after{right:10px;top:10px}}
  `;
  document.head.append(stile);
  const blocco = document.createElement('section');
  blocco.id='passioni';
  blocco.className='section';
  const voce=document.createElement('a');
  voce.href='#passioni';
  const contatto=document.querySelector('.nav-links a[href="#contact"]');
  contatto.before(voce);
  blocco.setAttribute('aria-labelledby','passioni-titolo');
  blocco.innerHTML='<h2 id="passioni-titolo" class="section-title"></h2><div class="passioni-grid"></div>';
  contatti.before(blocco);
  const finestra=document.createElement('dialog');
  finestra.id='passione-info';
  finestra.setAttribute('aria-labelledby','passione-titolo');
  finestra.innerHTML='<button type="button" autofocus>×</button><div class="passione-label"></div><h3 id="passione-titolo"></h3><p></p>';
  document.body.append(finestra);
  const chiudi=finestra.querySelector('button');
  chiudi.onclick=()=>finestra.close();
  finestra.onclick=e=>{
    const r=finestra.getBoundingClientRect();
    if(e.target===finestra && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) finestra.close();
  };
  const lingua=()=>document.documentElement.lang==='en'?'en':'it';
  const pulsanti=schede.map((scheda,i)=>{
    const pulsante=document.createElement('button');
    pulsante.type='button';
    pulsante.setAttribute('aria-haspopup','dialog');
    const icona='<svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+scheda.path+'</svg>';
    pulsante.innerHTML=icona+'<span></span>';
    pulsante.onclick=()=>{
      const [nome,titolo,testo]=scheda[lingua()];
      finestra.dataset.i=i;
      finestra.querySelector('.passione-label').innerHTML=icona+nome;
      finestra.querySelector('h3').textContent=titolo;
      finestra.querySelector('p').textContent=testo;
      finestra.showModal();
    };
    blocco.lastElementChild.append(pulsante);
    return pulsante;
  });
const mobile = matchMedia("(max-width:820px)");
mobile.addEventListener("change", traduci);

function traduci(){    const en=lingua()==='en';
    blocco.firstElementChild.textContent=en?'Beyond the code.':'Oltre il codice.';
voce.textContent = mobile.matches
    ? (en ? 'Hobbies' : 'Hobby')
    : (en ? 'Beyond the code' : 'Oltre il codice');    chiudi.setAttribute('aria-label',en?'Close':'Chiudi');
    pulsanti.forEach((b,i)=>b.querySelector('span').textContent=schede[i][lingua()][0]);
  }
  traduci();
  document.addEventListener('languageChanged',traduci);

  // Su schermi alti il fondo della pagina può essere raggiunto già da questa sezione.
  function evidenzia(){
    if (location.hash !== '#passioni' || blocco.getBoundingClientRect().top < 0 ||
        window.scrollY + innerHeight < document.documentElement.scrollHeight - 5) return;
    document.querySelectorAll('.nav-links a').forEach(a=>a.classList.toggle('active',a===voce));
  }
  document.addEventListener('DOMContentLoaded',()=>{
    for(const evento of ['scroll','hashchange','load']) window.addEventListener(evento,evidenzia);
    document.addEventListener('languageChanged',evidenzia);
    contatto.addEventListener('click',()=>{voce.classList.remove('active');contatto.classList.add('active')});
    voce.addEventListener('click',()=>requestAnimationFrame(evidenzia));
  });
})();
