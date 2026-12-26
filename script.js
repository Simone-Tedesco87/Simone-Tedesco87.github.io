// ========================================
// ANIMAZIONI DURANTE LO SCORRIMENTO
// ========================================

const elementi = document.querySelectorAll(
    ".section-title, #about p, .skill, .project-card, #contact p, .contact-links"
);

const animazioniRidotte = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (!animazioniRidotte.matches) {

    const osservatore = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.animate(
                        [
                            {
                                opacity: 0,
                                transform: "translateY(40px)"
                            },
                            {
                                opacity: 1,
                                transform: "translateY(0)"
                            }
                        ],
                        {
                            duration: 850,
                            easing: "cubic-bezier(0.22, 1, 0.36, 1)"
                        }
                    );

                    osservatore.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    elementi.forEach((elemento) => {
        osservatore.observe(elemento);
    });

}

// ========================================
// BARRA DI NAVIGAZIONE DINAMICA
// ========================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    header.classList.toggle(
        "scrolled",
        window.scrollY > 50
    );

});

// ========================================
// EVIDENZIAZIONE SEZIONE ATTIVA
// ========================================

const sezioni = document.querySelectorAll("main section");
const collegamenti = document.querySelectorAll(".nav-links a");

function aggiornaMenu() {

    let sezioneAttiva = "home";

    sezioni.forEach((sezione) => {

        if (sezione.getBoundingClientRect().top <= 150) {
            sezioneAttiva = sezione.id;
        }

    });

    if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
    ) {
        sezioneAttiva = "contact";
    }

    collegamenti.forEach((link) => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + sezioneAttiva
        );

    });

}

window.addEventListener("scroll", aggiornaMenu);

aggiornaMenu();

// Tema locale. Il cambio manuale vale solo nella fascia corrente.
(() => {
    const pulsante = document.getElementById("theme-toggle");
    const chiave = "st.tema.fascia";
    let scelta, timer;
    try { scelta = JSON.parse(localStorage.getItem(chiave)); } catch {}

    function aggiorna(manuale = false) {
        const ora = new Date();
        const h = ora.getHours();
        const notte = h < 6 || h >= 18;
        const fine = new Date(ora);
        fine.setHours(h < 6 ? 6 : h < 18 ? 18 : 30, 0, 0, 0);
        const scadenza = fine.getTime();
        if (manuale || scelta?.scadenza !== scadenza) {
            scelta = manuale ? { scadenza, scuro: !document.body.classList.contains("dark-mode") } : null;
            try {
                if (scelta) localStorage.setItem(chiave, JSON.stringify(scelta));
                else localStorage.removeItem(chiave);
            } catch {}
        }
        const scuro = scelta?.scuro ?? notte;
        const applica = () => document.body.classList.toggle("dark-mode", scuro);
        if (manuale && document.startViewTransition && !animazioniRidotte.matches) {
            const effetto = document.startViewTransition(applica);
            effetto.ready.catch(() => {});
        } else {
            applica();
        }
        clearTimeout(timer);
        timer = setTimeout(aggiorna, Math.min(60000, scadenza - ora.getTime()));
    }
    pulsante?.addEventListener("click", () => aggiorna(true));
    window.addEventListener("pageshow", () => aggiorna());
    window.addEventListener("focus", () => aggiorna());
    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) aggiorna();
    });
    aggiorna();
})();

// ===== FINESTRA RICERCA UNIVERSITARIA =====

document.addEventListener("DOMContentLoaded", function () {

    const pulsante = document.getElementById("open-research");
    const finestra = document.getElementById("research-modal");
    const contenuto = document.getElementById("research-frame");

    if (!pulsante || !finestra || !contenuto) return;

    // Apertura della ricerca

    pulsante.addEventListener("click", function () {

        const temaScuro =
            document.body.classList.contains("dark-mode");

        const lingua = document.documentElement.lang;
        const tema = temaScuro ? "dark" : "light";
        contenuto.src = `ricerca.html?lang=${lingua}#${tema}`;

        finestra.showModal();

    });

    // Chiusura dalla finestra della ricerca

    window.addEventListener("message", function (event) {

        if (event.source !== contenuto.contentWindow) return;

        if (event.data === "chiudi-ricerca") {
            finestra.close();
        }

    });

    // Ripristino del portfolio

    finestra.addEventListener("close", function () {

        contenuto.src = "about:blank";
        pulsante.focus({ preventScroll: true });

    });

});

// ===== TIMELINE INTERATTIVA =====

document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("timeline-container");

    if (!container) return;

    // ESPERIENZE PERSONALI

    const esperienzeIT = {

        2014: {
            titolo: "Liceo Scientifico",
            luogo: "Liceo Scientifico di Rotonda",
            descrizione: "Inizio del percorso di formazione scientifica, attraverso lo studio della matematica, della fisica e lo sviluppo del ragionamento logico.",
            competenze: ["Matematica", "Logica", "Problem Solving"]
        },

        2019: {
            titolo: "Diploma e Università",
            luogo: "Università degli Studi della Basilicata",
            descrizione: "Conseguimento del diploma di maturità scientifica e inizio del percorso universitario in Scienze e Tecnologie Informatiche.",
            competenze: ["Programmazione", "Algoritmi", "Basi di dati"]
        },

        2024: {
            titolo: "Università Pegaso",
            luogo: "Università Telematica Pegaso",
            descrizione: "Proseguimento degli studi universitari in Informatica per le Aziende Digitali, approfondendo l'integrazione tra tecnologie informatiche e processi aziendali.",
            competenze: ["Sistemi informativi", "Database", "Innovazione digitale"]
        },

        2025: {
            titolo: "Servizio Civile Universale",
            luogo: "Museo MUGEPA · Rotonda",
            descrizione: "Inizio dell'esperienza di Servizio Civile Universale. Gestione di dispositivi Meta Quest, tavoli interattivi, strumentazione multimediale e supporto tecnico durante eventi culturali.",
            competenze: ["IT Support", "Realtà virtuale", "Teamwork"]
        },

        2026: {
            titolo: "Esami conclusi e tesi approvata",
            luogo: "Università Telematica Pegaso",
            descrizione: "Conclusione del Servizio Civile Universale e degli esami universitari. Realizzazione e approvazione del project work dedicato ai Data Center per l'Intelligenza Artificiale. Sviluppo di progetti informatici personali.",
            competenze: ["Data Analysis", "Excel", "Software Development"]
        },

        2027: {
            titolo: "Laurea prevista",
            luogo: "Università Telematica Pegaso",
            descrizione: "Proclamazione prevista per il conseguimento della laurea triennale in Informatica per le Aziende Digitali.",
            competenze: ["In attesa della proclamazione"]
        }

    };

    const esperienzeEN = {
        2014: {
            titolo: "Science high school",
            luogo: "Liceo Scientifico di Rotonda",
            descrizione: "I started high school in Rotonda, where I studied mathematics and physics and developed my problem-solving skills.",
            competenze: ["Mathematics", "Logic", "Problem solving"]
        },
        2019: {
            titolo: "Starting university",
            luogo: "University of Basilicata",
            descrizione: "After graduating from high school, I began studying Computer Science at the University of Basilicata.",
            competenze: ["Programming", "Algorithms", "Databases"]
        },
        2024: {
            titolo: "Transfer to Pegaso",
            luogo: "Università Telematica Pegaso",
            descrizione: "I continued my studies in Computer Science for Digital Businesses at Pegaso, focusing on how information systems support business processes.",
            competenze: ["Information systems", "Databases", "Digital innovation"]
        },
        2025: {
            titolo: "National Civil Service",
            luogo: "MUGEPA Museum · Rotonda",
            descrizione: "I joined the museum through Italy’s Universal Civil Service programme. I helped visitors use Meta Quest headsets and interactive tables, managed audiovisual equipment and provided technical support at cultural events.",
            competenze: ["IT support", "Virtual reality", "Teamwork"]
        },
        2026: {
            titolo: "Exams passed and final project approved",
            luogo: "Università Telematica Pegaso",
            descrizione: "I completed my civil service placement and passed all my university exams. My final research project on AI data centres was approved. I also developed software for personal projects.",
            competenze: ["Data analysis", "Excel", "Software development"]
        },
        2027: {
            titolo: "Expected graduation",
            luogo: "Università Telematica Pegaso",
            descrizione: "I expect to receive my bachelor’s degree in Computer Science for Digital Businesses in 2027.",
            competenze: ["Awaiting graduation"]
        }
    };
    let esperienze = esperienzeIT;

    // STRUTTURA TIMELINE

    container.innerHTML = `

        <div class="timeline-header">

            <p>Seleziona un anno in blu per scoprire la tappa.</p>

            <div class="timeline-controls">

                <button id="timeline-prev"
                        type="button"
                        aria-label="Tappa precedente">
                    &#8249;
                </button>

                <button id="timeline-next"
                        type="button"
                        aria-label="Tappa successiva">
                    &#8250;
                </button>

            </div>

        </div>

        <div class="timeline-scroll">

            <div class="timeline-scale">

                <button class="timeline-preview" type="button">

                    <strong id="preview-title"></strong>

                    <span>Scopri di più ↗</span>

                </button>

            </div>

        </div>

        <div class="timeline-legend">

            <span>● Tappa raggiunta</span>
            <span>○ Tappa prevista</span>

        </div>

        <dialog id="timeline-modal"
                aria-labelledby="modal-title">

            <button id="timeline-close"
                    type="button"
                    aria-label="Chiudi">
                ×
            </button>

            <div id="modal-year"></div>

            <h2 id="modal-title"></h2>

            <h3 id="modal-place"></h3>

            <p id="modal-description"></p>

            <div id="modal-skills"></div>

            <div class="timeline-modal-navigation">

                <button id="modal-prev" type="button">
                    ‹ Precedente
                </button>

                <button id="modal-next" type="button">
                    Successiva ›
                </button>

            </div>

        </dialog>
    `;

    const scala = container.querySelector(".timeline-scale");
    const scroll = container.querySelector(".timeline-scroll");
    const preview = container.querySelector(".timeline-preview");
    const modal = document.getElementById("timeline-modal");

    const anni = Object.keys(esperienze).map(Number);

    let annoAttivo = 2026;

    // GENERAZIONE DELLE ANNATE

    for (let anno = 2014; anno <= 2027; anno++) {

        const importante = Boolean(esperienze[anno]);

        const elemento = document.createElement(
            importante ? "button" : "div"
        );

        elemento.className = "timeline-year";
        elemento.dataset.year = anno;

        elemento.innerHTML = `<span>${anno}</span>`;

        if (importante) {

            elemento.type = "button";
            elemento.classList.add("important");

            elemento.setAttribute("aria-haspopup", "dialog");

            elemento.setAttribute(
                "aria-label",
                anno + " - " + esperienze[anno].titolo
            );

            elemento.addEventListener("mouseenter", function () {
                selezionaAnno(anno);
            });

            elemento.addEventListener("click", function () {
                selezionaAnno(anno);
                apriFinestra();
            });

        }

        if (anno === 2027) {
            elemento.classList.add("future");
        }

        scala.appendChild(elemento);
    }

    // ===== ICONE PERSONALIZZATE TIMELINE =====

    const iconeTimeline = {

        // 2014 - LIBRO APERTO

        2014: `
        <path d="M12 7C9 4 5 4 2 5V19
                 C5 18 9 18 12 21
                 C15 18 19 18 22 19V5
                 C19 4 15 4 12 7Z"/>
        <path d="M12 7V21"/>
        <path d="M5 9L9 10"/>
        <path d="M15 10L19 9"/>
        <path d="M5 13L9 14"/>
        <path d="M15 14L19 13"/>
    `,

        // 2019 - UNIVERSITÀ

        2019: `
        <path d="M2 8L12 3L22 8L12 13Z"/>
        <path d="M6 10V15
                 Q12 20 18 15V10"/>
        <path d="M22 8V15"/>
        <path d="M4 20H20"/>
    `,

        // 2024 - COMPUTER CON CODICE

        2024: `
        <rect x="3" y="3" width="18"
              height="14" rx="2"/>
        <path d="M8 21H16"/>
        <path d="M12 17V21"/>
        <path d="M9 7L6 10L9 13"/>
        <path d="M15 7L18 10L15 13"/>
        <path d="M13 6L11 14"/>
    `,

        // 2025 - VISORE REALTÀ VIRTUALE

        2025: `
        <path d="M5 6H19
                 Q22 6 22 9V15
                 Q22 18 19 18H16
                 L13 15H11L8 18H5
                 Q2 18 2 15V9
                 Q2 6 5 6Z"/>
        <circle cx="7" cy="12" r="2.3"/>
        <circle cx="17" cy="12" r="2.3"/>
        <path d="M7 6V4H17V6"/>
    `,

        // 2026 - DOCUMENTO APPROVATO

        2026: `
        <path d="M5 2H14L20 8V20
                 Q20 22 18 22H5
                 Q3 22 3 20V4
                 Q3 2 5 2Z"/>
        <path d="M14 2V8H20"/>
        <path d="M8 15L11 18L16 12"/>
        <path d="M7 8H10"/>
    `,

        // 2027 - LAUREA

        2027: `
        <path d="M2 8L12 3L22 8L12 13Z"/>
        <path d="M6 10V16
                 Q12 21 18 16V10"/>
        <path d="M22 8V17"/>
        <path d="M21 19L22 17L23 19"/>
        <path d="M12 8L22 8"/>
    `

    };

    // GENERAZIONE ICONA SVG

    function generaIconaTimeline(anno) {

        return `
        <svg class="timeline-icon"
             xmlns="http://www.w3.org/2000/svg"
             width="32"
             height="32"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            ${iconeTimeline[anno] || ""}

        </svg>
    `;
    }

    // SELEZIONE ANNO

    function selezionaAnno(anno, centra = false) {

        annoAttivo = anno;

        // AGGIORNAMENTO ICONE TIMELINE

        const vecchiaIcona = preview.querySelector(".timeline-icon");

        if (vecchiaIcona) {
            vecchiaIcona.remove();
        }

        preview.insertAdjacentHTML(
            "afterbegin",
            generaIconaTimeline(anno)
        );

        // ICONA NELLA FINESTRA IN SOVRAIMPRESSIONE

        const vecchiaIconaModal = modal.querySelector(".timeline-icon");

        if (vecchiaIconaModal) {
            vecchiaIconaModal.remove();
        }

        document.getElementById("modal-year").insertAdjacentHTML(
            "beforebegin",
            generaIconaTimeline(anno)
        );

        container.querySelectorAll(".timeline-year")
            .forEach(elemento => {
                elemento.classList.remove("active");
            });

        const elemento = scala.querySelector(
            '[data-year="' + anno + '"]'
        );

        elemento.classList.add("active");

        document.getElementById("preview-title").textContent =
            esperienze[anno].titolo;

        const centro = elemento.offsetLeft +
            elemento.offsetWidth / 2;

        const posizione = Math.max(
            10,
            Math.min(
                centro - preview.offsetWidth / 2,
                scala.clientWidth - preview.offsetWidth - 10
            )
        );

        preview.style.left = posizione + "px";

        if (centra) {

            scroll.scrollTo({
                left: centro - scroll.clientWidth / 2,
                behavior: animazioniRidotte.matches ? "instant" : "smooth"
            });

        }

        const indice = anni.indexOf(annoAttivo);

        document.getElementById("timeline-prev").disabled =
            indice === 0;

        document.getElementById("timeline-next").disabled =
            indice === anni.length - 1;

        document.getElementById("modal-prev").disabled =
            indice === 0;

        document.getElementById("modal-next").disabled =
            indice === anni.length - 1;
    }

    // FINESTRA IN SOVRAIMPRESSIONE

    function apriFinestra() {

        const dati = esperienze[annoAttivo];

        document.getElementById("modal-year").textContent =
            annoAttivo;

        document.getElementById("modal-title").textContent =
            dati.titolo;

        document.getElementById("modal-place").textContent =
            dati.luogo;

        document.getElementById("modal-description").textContent =
            dati.descrizione;

        document.getElementById("modal-skills").innerHTML =
            dati.competenze.map(competenza =>
                `<span>${competenza}</span>`
            ).join("");

        if (!modal.open) {
            modal.showModal();
        }
    }

    preview.addEventListener("click", apriFinestra);

    // NAVIGAZIONE TRA LE ESPERIENZE

    function cambiaAnno(direzione) {

        const indice = anni.indexOf(annoAttivo);
        const prossimo = anni[indice + direzione];

        if (prossimo !== undefined) {

            selezionaAnno(prossimo, true);

            if (modal.open) {
                apriFinestra();
            }
        }
    }

    document.getElementById("timeline-prev").onclick =
        () => cambiaAnno(-1);

    document.getElementById("timeline-next").onclick =
        () => cambiaAnno(1);

    document.getElementById("modal-prev").onclick =
        () => cambiaAnno(-1);

    document.getElementById("modal-next").onclick =
        () => cambiaAnno(1);

    // CHIUSURA FINESTRA

    document.getElementById("timeline-close").onclick =
        () => modal.close();

    modal.addEventListener("click", function (event) {

        if (event.target !== modal) return;

        const area = modal.getBoundingClientRect();

        if (
            event.clientX < area.left ||
            event.clientX > area.right ||
            event.clientY < area.top ||
            event.clientY > area.bottom
        ) {
            modal.close();
        }

    });

    // ADATTAMENTO ALLO SCHERMO

    window.addEventListener("resize", function () {
        selezionaAnno(annoAttivo, true);
    });

    document.addEventListener("languageChanged", ({detail}) => {
        esperienze = detail === "en" ? esperienzeEN : esperienzeIT;
        for (const tick of scala.querySelectorAll("button[data-year]")) {
            const year = tick.dataset.year;
            tick.setAttribute("aria-label", year + " - " + esperienze[year].titolo);
        }
        selezionaAnno(annoAttivo);
        if (modal.open) apriFinestra();
    });

    // ANNO INIZIALE

    selezionaAnno(2026, true);

});

// ===== COPIA INDIRIZZO EMAIL =====

document.addEventListener("DOMContentLoaded", function () {

    const pulsanteCopia = document.getElementById("copy-email");

    if (!pulsanteCopia) return;

    const testo = document.getElementById("copy-text");
    const icona = pulsanteCopia.querySelector("svg");

    const iconaOriginale = icona.innerHTML;

    let timer;

    pulsanteCopia.addEventListener("click", async function () {

        const email = "simted2000@gmail.com";

        clearTimeout(timer);

        try {

            await navigator.clipboard.writeText(email);

            testo.textContent = document.documentElement.lang === "en" ? "Email address copied!" : "Email copiata!";

            pulsanteCopia.classList.add("copied");

            icona.innerHTML = `
                <path d="M5 12L10 17L20 7"
                      stroke-width="2.3"/>
            `;

        } catch (errore) {

            pulsanteCopia.classList.remove("copied");

            icona.innerHTML = iconaOriginale;

            window.prompt(
                document.documentElement.lang === "en" ? "Copy my email address:" : "Copia il mio indirizzo email:",
                email
            );

        }

        timer = setTimeout(function () {

            testo.textContent = document.documentElement.lang === "en" ? "Copy email address" : "Copia indirizzo email";

            pulsanteCopia.classList.remove("copied");

            icona.innerHTML = iconaOriginale;

        }, 2500);

    });

});


// ===== SISTEMA MULTILINGUA =====
// Conserva i testi italiani iniziali. Sostituisce solo i nodi di testo,
// così le icone, i link e gli eventi associati rimangono intatti.
document.addEventListener("DOMContentLoaded", () => {
    const labels = [
        ['.nav-links a[href="#about"]', 'About me'],
        ['.nav-links a[href="#journey"]', 'My journey'],
        ['.nav-links a[href="#skills"]', 'Skills'],
        ['.nav-links a[href="#projects"]', 'Projects'],
        ['.nav-links a[href="#contact"]', 'Contact'],
        ['.language-switch', 'Select language', 'aria-label'],
        ['#theme-toggle', 'Switch theme', 'aria-label'],
        ['#to-top', 'Back to top', 'aria-label'],
        ['meta[name="description"]', 'Simone Tedesco’s portfolio. IT support, software development, projects and technical skills.', 'content'],
        ['.hero .intro', 'Hi, I’m'],
        ['.portal', 'Switch between day and night', 'aria-label'],
        ['.hero-description', 'I build digital tools to solve everyday problems.'],
        ['.hero-buttons .btn-primary', 'Explore my projects'],
        ['.hero-buttons .btn-secondary', 'Get in touch'],
        ['#about h2', 'About me.'],
        ['.about-content p:nth-of-type(1)', 'I’m completing a bachelor’s degree in Computer Science for Digital Businesses at Università Telematica Pegaso. I’ve passed all my exams and my final project has been approved.'],
        ['.about-content p:nth-of-type(2)', 'I’m interested in software development, computer systems and artificial intelligence. My love of cinema inspired the city on my homepage.'],
        ['.about-content p:nth-of-type(3)', 'I build personal projects to practise what I learn and develop new technical skills.'],
        ['.cv-primary', 'View CV (Italian)'],
        ['.cv-secondary', 'Download CV (Italian) ↓'],
        ['#journey h2.section-title', 'My journey.'],
        ['.timeline-header p', 'Select a year in blue to explore a milestone.'],
        ['#timeline-prev', 'Previous milestone', 'aria-label'],
        ['#timeline-next', 'Next milestone', 'aria-label'],
        ['.timeline-preview span', 'Learn more ↗'],
        ['.timeline-legend span:first-child', '● Completed milestone'],
        ['.timeline-legend span:last-child', '○ Upcoming milestone'],
        ['#timeline-close', 'Close', 'aria-label'],
        ['#modal-prev', '‹ Previous'],
        ['#modal-next', 'Next ›'],
        ['#skills h2', 'Skills.'],
        ['#projects h2', 'My projects.'],
        ['.project-card:first-of-type h3', 'Truffle Diary'],
        ['a.demo-button', 'Try the demo'],
        ['.code-button', 'Demo source code'],
        ['.project-card:first-of-type p', 'I built this Android app for my father to log his truffle hunts, track how much he collects and review his results over time.'],
        ['.project-card:last-of-type h3', 'Data Centres and Artificial Intelligence'],
        ['#open-research', 'Explore the research'],
        ['.project-card:last-of-type p', 'For my university project, I analysed survey responses about how people in Italy perceive data centres that support artificial intelligence.'],
        ['.project-card:last-of-type .project-tags span:nth-child(3)', 'Statistical analysis'],
        ['#research-modal', 'Data centre research', 'aria-label'],
        ['#research-frame', 'Data centres and artificial intelligence', 'title'],
        ['.contact-status', 'Open to new opportunities'],
        ['#contact h2', 'Get in touch.'],
        ['#contact p', 'I’m looking for my first role in IT. I’m open to junior positions, internships and apprenticeships.'],
        ['footer p', '© 2026 Simone Tedesco. All rights reserved.']
    ];
    const translations = labels.map(([selector, english, attribute]) => {
        const element = document.querySelector(selector);
        const node = attribute ? element.getAttributeNode(attribute)
            : [...element.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.data.trim());
        return {node, it: node.nodeValue, en: english};
    });
    const buttons = document.querySelectorAll('.lang-btn');
    function switchLanguage(value) {
        const lang = value === 'en' ? 'en' : 'it';
        document.documentElement.lang = lang;
        for (const item of translations) item.node.nodeValue = item[lang];
        for (const button of buttons) {
            const active = button.dataset.lang === lang;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        }
        const copied = document.querySelector('#copy-email').classList.contains('copied');
        document.querySelector('#copy-text').textContent = lang === 'en'
            ? (copied ? 'Email address copied!' : 'Copy email address')
            : (copied ? 'Email copiata!' : 'Copia indirizzo email');
        try { localStorage.setItem('lingua', lang); } catch {}
        document.dispatchEvent(new CustomEvent('languageChanged', {detail: lang}));
        aggiornaMenu();
    }
    buttons.forEach(button => button.addEventListener('click', () => switchLanguage(button.dataset.lang)));
    let initial = 'it';
    try { initial = localStorage.getItem('lingua') || 'it'; } catch {}
    switchLanguage(initial);
});

// Firma, indicatore di scorrimento e ritorno alla pagina iniziale.
document.addEventListener('DOMContentLoaded', () => {
    const topButton = document.getElementById('to-top');
    const progress = topButton.querySelector('.progress');
    const timeline = document.querySelector('.timeline-scale');
    const logo = document.querySelector('.navbar .st-mark');
    document.querySelector('.signature').append(logo.cloneNode(true));

    topButton.onclick = () => {
        document.querySelector('.navbar .logo').focus({preventScroll:true});
        window.scrollTo({top:0, behavior:animazioniRidotte.matches ? 'instant' : 'smooth'});
        if (location.hash) history.replaceState(null, '', location.href.split('#')[0] + '#home');
    };
    const clamp = n => Math.max(0, Math.min(1, n));
    let pending = false;
    function update() {
        pending = false;
        const height = innerHeight;
        const range = Math.max(1,document.documentElement.scrollHeight-height);
        const y = timeline.getBoundingClientRect().top + 201;
        const elapsed = animazioniRidotte.matches ? 1 : clamp((height*.94-y)/(height*.28));
        timeline.style.setProperty('--elapsed', elapsed*100+'%');
        progress.style.strokeDashoffset = 1-clamp(scrollY/range);
        topButton.disabled = scrollY < height*.68;
    }
    function schedule() {
        if (!pending) {
            pending = true;
            requestAnimationFrame(update);
        }
    }
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    window.addEventListener('load',schedule);
    document.addEventListener('languageChanged',schedule);
    animazioniRidotte.addEventListener('change',schedule);
    update();
    const pointer = matchMedia('(hover:hover) and (pointer:fine)');
    for (const card of document.querySelectorAll('.skill, .project-card')) {
        card.addEventListener('pointermove', e => {
            if (!pointer.matches || animazioniRidotte.matches) return;
            const box = card.getBoundingClientRect();
            card.style.setProperty('--px', (e.clientX-box.left)+'px');
            card.style.setProperty('--py', (e.clientY-box.top)+'px');
        });
    }
});

// Pioggia di codice decorativa, indipendente dal testo della pagina.
document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('#home');
    const rain = hero.querySelector('.rain');
    const lines = [
        'const ST = 0x57;', '10110010', 'git push', 'class Tedesco {}',
        'if (ok) { run() }', '0x101101', 'SELECT *', '01 10 11 00',
        'let i = 0;', '1010 { }', 'print(ST)', '01001001', 'app.js', 'data.sql'
    ];
    const positions = [2,4.6,7.3,9,12.5,15,18,81,84,86.5,90,92,95,98];
    positions.forEach((left,i) => {
        const col = document.createElement('span');
        col.style.left = left + '%';
        col.style.setProperty('--time', (14 + (i*7)%11)+'s');
        col.style.setProperty('--offset', -(1+(i*13)%17)+'s');
        col.style.setProperty('--start', (i*27%62)+'%');
        col.textContent = lines[i] + ' 01 </> ' + lines[(i+5)%lines.length];
        rain.append(col);
    });
    hero.querySelector('.portal').onclick = () => document.querySelector('#theme-toggle').click();
    const syncMotion = () => hero.classList.toggle('still', animazioniRidotte.matches);
    animazioniRidotte.addEventListener('change', syncMotion);
    syncMotion();
    new IntersectionObserver(([entry]) => {
        hero.classList.toggle('away', !entry.isIntersecting);
    }).observe(hero);
});
