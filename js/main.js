/* ==========================================================================
   CONFIGURACIÓN GENERAL
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (window.lucide) {
    lucide.createIcons();
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ==========================================================================
   MENÚ MÓVIL
   ========================================================================== */

(function () {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    if (!toggle || !menu) return;

    function setOpen(open) {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }

    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') setOpen(false);
    });
})();

/* ==========================================================================
   EFECTO DE ESCRITURA (HERO)
   ========================================================================== */

(function () {
    const typing = document.getElementById('typing');
    if (!typing) return;

    const texts = [
        'COBOL y Mainframe',
        'Sistemas bancarios críticos',
        'Full Stack Java y Angular',
        'Testing automatizado'
    ];

    if (prefersReducedMotion) {
        typing.textContent = texts[0];
        return;
    }

    let textIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
        const current = texts[textIndex];
        charIndex += deleting ? -1 : 1;
        typing.textContent = current.slice(0, charIndex);

        let delay = deleting ? 40 : 90;

        if (!deleting && charIndex === current.length) {
            deleting = true;
            delay = 1800;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            textIndex = (textIndex + 1) % texts.length;
            delay = 400;
        }

        setTimeout(tick, delay);
    }

    tick();
})();

/* ==========================================================================
   TARJETA PERFORADA (IBM 80 columnas, código Hollerith)
   Filas de arriba a abajo: 12, 11, 0, 1 … 9  →  índices 0 … 11
   ========================================================================== */

(function () {
    const svg = document.getElementById('punchcard');
    if (!svg) return;

    const TEXT = 'ANTONIO CAPARROS RUIZ - DESARROLLADOR COBOL/JAVA/ANGULAR - ALMERIA 2026';
    const COLS = 80;
    const NS = 'http://www.w3.org/2000/svg';
    const X0 = 75, COL_W = 21.5, Y0 = 70, ROW_H = 60;

    // Devuelve los índices de fila perforados para un carácter
    function rowsFor(ch) {
        const c = ch.charCodeAt(0);
        if (ch >= '0' && ch <= '9') return [c - 48 + 2];
        if (ch >= 'A' && ch <= 'I') return [0, c - 65 + 1 + 2];
        if (ch >= 'J' && ch <= 'R') return [1, c - 74 + 1 + 2];
        if (ch >= 'S' && ch <= 'Z') return [2, c - 83 + 2 + 2];
        return { '-': [1], '/': [2, 3], '.': [0, 5, 10], ',': [2, 5, 10], '&': [0] }[ch] || [];
    }

    function el(name, attrs, text) {
        const node = document.createElementNS(NS, name);
        for (const k in attrs) node.setAttribute(k, attrs[k]);
        if (text != null) node.textContent = text;
        return node;
    }

    const text = TEXT.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase()
        .padEnd(COLS).slice(0, COLS);

    // Cartulina con la esquina cortada
    svg.appendChild(el('path', { class: 'pc-card', d: 'M70 0H1870V825H0V70Z' }));

    const digits = el('g', { class: 'pc-digits' });
    const holes = el('g', { class: 'pc-holes' });
    const printed = el('g', { class: 'pc-print' });

    for (let col = 0; col < COLS; col++) {
        const cx = X0 + col * COL_W + COL_W / 2;

        // Dígitos impresos de fábrica (filas 0-9) y número de columna
        for (let row = 2; row < 12; row++) {
            digits.appendChild(el('text', { x: cx, y: Y0 + row * ROW_H + 36 }, String(row - 2)));
        }
        if (col % 5 === 0 || col === COLS - 1) {
            digits.appendChild(el('text', { x: cx, y: 812, class: 'pc-colnum' }, String(col + 1)));
        }

        const ch = text[col];
        const delay = (col * 22) + 'ms';
        if (ch !== ' ') {
            printed.appendChild(el('text', { x: cx, y: 46, style: `transition-delay:${delay}` }, ch));
        }
        rowsFor(ch).forEach(row => {
            holes.appendChild(el('rect', {
                x: cx - 6, y: Y0 + row * ROW_H + 13, width: 12, height: 34, rx: 1.5,
                style: `transition-delay:${delay}`
            }));
        });
    }

    svg.append(digits, printed, holes);

    const figure = svg.closest('.punchcard');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        figure.classList.add('punched');
        return;
    }
    new IntersectionObserver((entries, obs) => {
        if (entries[0].isIntersecting) {
            figure.classList.add('punched');
            obs.disconnect();
        }
    }, { threshold: 0.35 }).observe(figure);
})();

/* ==========================================================================
   ANIMACIONES AL HACER SCROLL Y CONTADORES
   ========================================================================== */

(function () {
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.hidden').forEach(el => revealObserver.observe(el));

    // Los contadores con data-count se calculan a partir del propio contenido de la página,
    // así nunca se desfasan al añadir o quitar tecnologías o certificaciones.
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
        const selector = counter.dataset.count;
        const target = selector
            ? document.querySelectorAll(selector).length
            : Number(counter.dataset.target) || 0;
        counter.dataset.target = target;
        if (prefersReducedMotion) {
            counter.textContent = target + (counter.dataset.suffix || '');
        }
    });

    if (prefersReducedMotion) return;

    function animateCounter(counter) {
        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix || '';
        const duration = 1200;
        const start = performance.now();

        function frame(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.round(target * eased) + (progress === 1 ? suffix : '');
            if (progress < 1) requestAnimationFrame(frame);
        }

        requestAnimationFrame(frame);
    }

    const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
})();

/* ==========================================================================
   MENÚ: RESALTAR LA SECCIÓN VISIBLE
   ========================================================================== */

(function () {
    const links = document.querySelectorAll('#nav-menu a[href^="#"]');
    const sections = [...links]
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    const activeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(section => activeObserver.observe(section));
})();

/* ==========================================================================
   FORMULARIO DE CONTACTO (envío sin salir de la página)
   ========================================================================== */

(function () {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form || !status) return;

    form.addEventListener('submit', async e => {
        e.preventDefault();

        const button = form.querySelector('button[type="submit"]');
        button.disabled = true;
        status.className = 'form-status';
        status.textContent = 'Enviando…';

        try {
            const res = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' }
            });

            if (!res.ok) throw new Error('HTTP ' + res.status);

            form.reset();
            status.classList.add('ok');
            status.textContent = '¡Gracias! Tu mensaje se ha enviado correctamente.';
        } catch (err) {
            status.classList.add('error');
            status.textContent = 'No se pudo enviar el mensaje. Escríbeme directamente a tonicaparrosruiz@gmail.com.';
        } finally {
            button.disabled = false;
        }
    });
})();

/* ==========================================================================
   CONSOLA INTERACTIVA
   ========================================================================== */

(function () {
    const input = document.getElementById('terminal-input');
    const output = document.getElementById('terminal-output');
    const body = document.getElementById('terminal-body');

    if (!input || !output || !body) return;

    // Clic en la consola = foco en el campo (sin hacer scroll de la página)
    body.addEventListener('click', () => {
        if (!window.getSelection().toString()) input.focus({ preventScroll: true });
    });

    /* ---- Comandos ---- */

    const PROMPT = '<span class="term-cyan">COMANDO</span><span class="term-dim"> ===&gt;</span>';

    const LINKS = {
        linkedin: 'https://www.linkedin.com/in/antonio-caparros-ruiz-648124263/',
        github: 'https://github.com/tonicaparuiz',
        cv: 'assets/antonio_caparros_curriculum.pdf'
    };

    const HELP = [
        ['whoami', 'Quién es Antonio'],
        ['skills', 'Tecnologías y habilidades'],
        ['experience', 'Experiencia laboral'],
        ['projects', 'Proyectos'],
        ['education', 'Formación y certificaciones'],
        ['contact', 'Información de contacto'],
        ['cv', 'Descargar el currículum'],
        ['linkedin', 'Abrir el perfil de LinkedIn'],
        ['github', 'Abrir el perfil de GitHub'],
        ['ls', 'Explorar el directorio'],
        ['date', 'Fecha y hora actual'],
        ['clear', 'Limpiar la terminal']
    ];

    function openLink(url, label) {
        window.open(url, '_blank', 'noopener');
        return `Abriendo ${label}… <span class="term-dim">(si no se abre: <a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>)</span>`;
    }

    const COMMANDS = {

        help: () =>
            '<span class="term-cyan">Comandos disponibles</span>\n' +
            HELP.map(([cmd, desc]) =>
                `  <span class="term-highlight">${cmd}</span>${' '.repeat(12 - cmd.length)}<span class="term-dim">—</span> ${desc}`
            ).join('\n'),

        whoami: () => `<span class="term-bold">Antonio Caparrós Ruiz</span>
<span class="term-dim">──────────────────────────────────────</span>
<span class="term-yellow">Rol       </span>  Desarrollador de Software (COBOL · Java · Angular)
<span class="term-yellow">Empresa   </span>  Viewnext (Grupo IBM)
<span class="term-yellow">Proyecto  </span>  Cajamar — Medios de Pago
<span class="term-yellow">Ubicación </span>  Almería, España
<span class="term-yellow">Formación </span>  DAW + DAM
<span class="term-dim">──────────────────────────────────────</span>
<span class="term-green">✔</span> Abierto a nuevas oportunidades`,

        skills: () => `<span class="term-magenta">▸ Backend y Mainframe</span>
  COBOL  JCL  Java  JavaFX  C#  ASP.NET  Python  PHP  Kotlin

<span class="term-blue">▸ Frontend</span>
  Angular  JavaScript  HTML5  CSS3  SASS  Bootstrap  React

<span class="term-yellow">▸ Bases de datos</span>
  SQL  DB2  SQL Server  MongoDB

<span class="term-cyan">▸ Testing</span>
  Selenium WebDriver  Selenium IDE

<span class="term-green">▸ Herramientas</span>
  Git y GitHub  IA Generativa  Power BI  Markdown`,

        experience: () => `<span class="term-green">● Actual</span> <span class="term-bold">Técnico en Mantenimiento Informático · Viewnext</span>
  <span class="term-dim">Sep 2024 → Actualidad · Cliente: Cajamar (Medios de Pago)</span>
  · Resolución de incidencias críticas en producción
  · Desarrollo COBOL correctivo y evolutivo
  · Consultas avanzadas SQL / DB2 y JCL

<span class="term-yellow">● 2024</span> <span class="term-bold">Tester con IA Generativa (Prácticas) · Viewnext</span>
  <span class="term-dim">Abr 2024 → Jun 2024</span>
  · Automatización con Selenium WebDriver + Python
  · IA generativa para casos de prueba

<span class="term-dim">● 2023</span> <span class="term-bold">Programador Web (Prácticas) · Almerimatik</span>
  <span class="term-dim">Mar 2023 → Jun 2023</span>
  · App de gestión de ausencias en C# + ASP.NET MVC + SQL Server`,

        projects: () => `<span class="term-cyan">Proyectos</span>
<span class="term-dim">──────────────────────────────────────</span>
<span class="term-bold">01</span> <span class="term-green">GameProgressTracker</span> <span class="term-yellow">[TFG DAM]</span>
   Java · JavaFX · MongoDB
   App de escritorio para guardar el progreso de tus videojuegos.
   Web:    <a href="https://gameprogresstracker.vercel.app/" target="_blank" rel="noopener noreferrer">gameprogresstracker.vercel.app</a>
   Código: <a href="https://github.com/tonicaparuiz/TFG_2024_Caparros_Ruiz_Antonio" target="_blank" rel="noopener noreferrer">github.com/tonicaparuiz/TFG_2024_Caparros_Ruiz_Antonio</a>

<span class="term-bold">02</span> <span class="term-green">Gestión de Ausencias</span>
   C# · ASP.NET MVC · SQL Server
   App de RR.HH.: vacaciones, bajas y festivos.

<span class="term-bold">03</span> <span class="term-green">Testing automatizado con IA</span>
   Python · Selenium · IA Generativa
   Suites de pruebas funcionales web automatizadas.

<span class="term-bold">04</span> <span class="term-green">Este portfolio</span>
   HTML · CSS · JavaScript
   <span class="term-dim">← ¡Estás aquí ahora mismo!</span>

Más en GitHub: escribe <span class="term-highlight">github</span>`,

        education: () => `<span class="term-magenta">Formación</span>
<span class="term-dim">──────────────────────────────────────</span>
<span class="term-bold">DAM </span> Desarrollo de Aplicaciones Multiplataforma
      IES Al-Ándalus (Almería) · <span class="term-dim">2023–2024</span>
<span class="term-bold">DAW </span> Desarrollo de Aplicaciones Web
      Medac (Almería) · <span class="term-dim">2021–2023</span>
<span class="term-bold">BACH</span> Bachillerato
      IES El Palmeral (Vera) · <span class="term-dim">2019–2021</span>

<span class="term-cyan">Certificaciones</span>
  · Angular: De cero a experto (2025)
  · COBOL Curso Completo
  · Java 18: Principios SOLID y Clean Code
  · Testing Java (JUnit, Mockito, TDD)
  · JavaScript básico e intermedio
  · Documentación técnica (GitHub y Markdown)`,

        contact: () => `<span class="term-green">Contacto</span>
<span class="term-dim">──────────────────────────────────────</span>
<span class="term-yellow">Email     </span>  <a href="mailto:tonicaparrosruiz@gmail.com">tonicaparrosruiz@gmail.com</a>
<span class="term-yellow">LinkedIn  </span>  <a href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer">antonio-caparros-ruiz</a>
<span class="term-yellow">GitHub    </span>  <a href="${LINKS.github}" target="_blank" rel="noopener noreferrer">github.com/tonicaparuiz</a>

<span class="term-dim">También puedes usar el formulario de la sección Contacto.</span>`,

        cv: () => `<a href="${LINKS.cv}" download="Antonio_Caparros_CV.pdf">Descargar Antonio_Caparros_CV.pdf</a>`,

        linkedin: () => openLink(LINKS.linkedin, 'LinkedIn'),

        github: () => openLink(LINKS.github, 'GitHub'),

        ls: () => `<span class="term-blue">skills/</span>  <span class="term-blue">projects/</span>  <span class="term-blue">experience/</span>  <span class="term-blue">education/</span>
<span class="term-green">about.txt</span>  <span class="term-green">contact.json</span>  <span class="term-green">cv.pdf</span>
<span class="term-dim">Prueba: cat about.txt</span>`,

        'cat about.txt': () => `Soy Antonio Caparrós, desarrollador de software.
Mantengo sistemas bancarios de medios de pago en
producción para Cajamar y me interesa el código
limpio, el testing y la automatización.`,

        'cat contact.json': () => `{
  <span class="term-green">"name"</span>: <span class="term-yellow">"Antonio Caparrós Ruiz"</span>,
  <span class="term-green">"email"</span>: <span class="term-yellow">"tonicaparrosruiz@gmail.com"</span>,
  <span class="term-green">"location"</span>: <span class="term-yellow">"Almería, España"</span>,
  <span class="term-green">"available"</span>: <span class="term-green">true</span>
}`,

        'cat cv.pdf': () => 'Es un PDF binario 😉 Usa <span class="term-highlight">cv</span> para descargarlo.',

        date: () => '<span class="term-cyan">' + new Date().toLocaleString('es-ES', {
            weekday: 'long', year: 'numeric', month: 'long',
            day: 'numeric', hour: '2-digit', minute: '2-digit'
        }) + '</span>',

        'sudo hire antonio': () => '<span class="term-green">✔ Permiso concedido.</span> Escribe <span class="term-highlight">contact</span> para dar el siguiente paso.'
    };

    const ALIASES = {
        ayuda: 'help',
        experiencia: 'experience',
        proyectos: 'projects',
        formacion: 'education',
        'formación': 'education',
        contacto: 'contact',
        curriculum: 'cv',
        'cat about': 'cat about.txt'
    };

    function escapeHtml(text) {
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function appendBlock(cmd, responseHTML) {
        const block = document.createElement('div');
        block.className = 'terminal-line-block';
        block.innerHTML =
            `<div class="terminal-cmd-echo">${PROMPT} ${escapeHtml(cmd)}</div>` +
            `<div class="terminal-response">${responseHTML}</div>`;
        output.appendChild(block);
        output.scrollTop = output.scrollHeight;
    }

    function handleCommand(raw) {
        const normalized = raw.trim().toLowerCase().replace(/\s+/g, ' ');
        if (normalized === '') return;

        const cmd = ALIASES[normalized] || normalized;

        if (cmd === 'clear') {
            output.innerHTML = '<div class="terminal-welcome"><span class="term-dim">Terminal limpiada. Escribe <span class="term-highlight">help</span> para ver los comandos.</span></div>';
            return;
        }

        const fn = COMMANDS[cmd];
        if (fn) {
            appendBlock(raw, fn());
        } else {
            appendBlock(raw,
                `<span class="term-error">IKJ56500I COMANDO ${escapeHtml(normalized.toUpperCase())} NO ENCONTRADO</span>\n` +
                '<span class="term-dim">Escribe <span class="term-highlight">help</span> para ver los comandos disponibles.</span>');
        }
    }

    /* ---- Historial (↑ ↓) y autocompletado (Tab) ---- */

    const history = [];
    let historyIndex = 0;
    const completions = [...Object.keys(COMMANDS), 'clear'];

    input.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            const val = input.value;
            input.value = '';
            if (val.trim()) history.push(val);
            historyIndex = history.length;
            handleCommand(val);
        } else if (e.key === 'ArrowUp') {
            if (historyIndex > 0) {
                historyIndex--;
                input.value = history[historyIndex];
            }
            e.preventDefault();
        } else if (e.key === 'ArrowDown') {
            if (historyIndex < history.length) {
                historyIndex++;
                input.value = history[historyIndex] || '';
            }
            e.preventDefault();
        } else if (e.key === 'Tab') {
            const val = input.value.trim().toLowerCase();
            if (!val) return;
            const matches = completions.filter(c => c.startsWith(val));
            e.preventDefault();
            if (matches.length === 1) {
                input.value = matches[0];
            } else if (matches.length > 1) {
                appendBlock(input.value, matches.join('   '));
            }
        }
    });

    /* ---- Comandos rápidos (botones bajo la consola) ---- */

    let introCancelled = false;

    document.querySelectorAll('.terminal-chips [data-cmd]').forEach(button => {
        button.addEventListener('click', () => {
            introCancelled = true;
            const cmd = button.dataset.cmd;
            history.push(cmd);
            historyIndex = history.length;
            handleCommand(cmd);
        });
    });

    /* ---- Demo inicial: escribe "whoami" sola para que se vea que la consola funciona ---- */

    ['keydown', 'pointerdown'].forEach(evt =>
        body.addEventListener(evt, () => { introCancelled = true; }, { once: true }));

    function playIntro(text) {
        if (prefersReducedMotion) {
            handleCommand(text);
            return;
        }
        let i = 0;
        (function typeNext() {
            if (introCancelled) {
                input.value = '';
                return;
            }
            if (i < text.length) {
                input.value += text[i++];
                setTimeout(typeNext, 110);
            } else {
                setTimeout(() => {
                    if (introCancelled) return;
                    input.value = '';
                    handleCommand(text);
                }, 350);
            }
        })();
    }

    setTimeout(() => playIntro('whoami'), 900);
})();
