const texts = [
    "Banking Systems",
    "COBOL Developer",
    "Automation Tester",
    "Angular Developer"
];

let textIndex = 0;
let charIndex = 0;

function typeEffect() {

    const typing = document.getElementById("typing");

    typing.textContent =
        texts[textIndex].slice(0, charIndex);

    charIndex++;

    if (charIndex > texts[textIndex].length) {

        setTimeout(() => {

            charIndex = 0;
            textIndex =
                (textIndex + 1) % texts.length;

        }, 1500);

    }

    setTimeout(typeEffect, 100);
}

typeEffect();

const observer =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    });

document.querySelectorAll(".hidden")
    .forEach(el => observer.observe(el));

const counters =
    document.querySelectorAll(".counter");

counters.forEach(counter => {

    const update = () => {

        const target =
            +counter.dataset.target;

        const current =
            +counter.innerText;

        const increment =
            target / 50;

        if (current < target) {

            counter.innerText =
                Math.ceil(current + increment);

            setTimeout(update, 30);

        } else {

            counter.innerText = target;

        }

    };

    update();

});

particlesJS("particles-js", {
    particles: {
        number: {
            value: 80,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: "#ffffff"
        },
        shape: {
            type: "circle"
        },
        opacity: {
            value: 0.25,
            random: false,
            anim: {
                enable: false
            }
        },
        size: {
            value: 3,
            random: true,
            anim: {
                enable: false
            }
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#ffffff",
            opacity: 0.2,
            width: 1
        },
        move: {
            enable: true,
            speed: 1.5,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out",
            bounce: false,
            attract: {
                enable: false,
                rotateX: 600,
                rotateY: 1200
            }
        }
    },
    interactivity: {
        detect_on: "window",
        events: {
            onhover: {
                enable: true,
                mode: "repulse"
            },
            onclick: {
                enable: true,
                mode: "push"
            },
            resize: true
        },
        modes: {
            repulse: {
                distance: 60,
                duration: 0.4
            },
            push: {
                particles_nb: 8
            }
        }
    },
    retina_detect: true
});

/* ==========================================================================
   TERMINAL INTERACTIVA
   ========================================================================== */

(function () {
    const input  = document.getElementById('terminal-input');
    const output = document.getElementById('terminal-output');
    const body   = document.getElementById('terminal-body');

    if (!input || !output) return;

    // Focus terminal on click anywhere in the body
    body.addEventListener('click', () => input.focus());

    const PROMPT = `<span class="term-green">antonio</span><span class="term-dim">@</span><span class="term-blue">caparros-pc</span><span class="term-dim">:~$</span>`;

    const COMMANDS = {

        help: () => `
<span class="term-cyan">╔═ Comandos disponibles ═══════════════════════════════╗</span>
<span class="term-cyan">║</span>  <span class="term-highlight">whoami</span>      — Información sobre Antonio              <span class="term-cyan">║</span>
<span class="term-cyan">║</span>  <span class="term-highlight">skills</span>      — Tecnologías y habilidades              <span class="term-cyan">║</span>
<span class="term-cyan">║</span>  <span class="term-highlight">experience</span>  — Experiencia laboral                   <span class="term-cyan">║</span>
<span class="term-cyan">║</span>  <span class="term-highlight">projects</span>    — Proyectos destacados                  <span class="term-cyan">║</span>
<span class="term-cyan">║</span>  <span class="term-highlight">education</span>   — Formación académica                   <span class="term-cyan">║</span>
<span class="term-cyan">║</span>  <span class="term-highlight">contact</span>     — Información de contacto               <span class="term-cyan">║</span>
<span class="term-cyan">║</span>  <span class="term-highlight">ls</span>          — Explorar el directorio                <span class="term-cyan">║</span>
<span class="term-cyan">║</span>  <span class="term-highlight">date</span>        — Fecha y hora actual                   <span class="term-cyan">║</span>
<span class="term-cyan">║</span>  <span class="term-highlight">clear</span>       — Limpiar la terminal                   <span class="term-cyan">║</span>
<span class="term-cyan">╚══════════════════════════════════════════════════════╝</span>`,

        whoami: () => `
<span class="term-bold">  Antonio Caparrós Ruiz</span>
  <span class="term-dim">──────────────────────────────────────</span>
  <span class="term-yellow">Rol       </span>  Técnico en Sistemas & Desarrollador
  <span class="term-yellow">Empresa   </span>  Viewnext (Grupo IBM)
  <span class="term-yellow">Proyecto  </span>  Cajamar — Medios de Pago
  <span class="term-yellow">Ubicación </span>  Almería, España 🇪🇸
  <span class="term-yellow">Formación </span>  DAW + DAM
  <span class="term-yellow">Idiomas   </span>  Español (nativo) · Inglés (básico)
  <span class="term-dim">──────────────────────────────────────</span>
  <span class="term-green">✔</span> Disponible para nuevas oportunidades`,

        skills: () => `
<span class="term-magenta">▸ Backend</span>
  COBOL  Java  C#  Python  PHP  Kotlin

<span class="term-blue">▸ Frontend</span>
  Angular  JavaScript  HTML5  CSS3  SASS  Bootstrap  React

<span class="term-yellow">▸ Bases de Datos</span>
  SQL  DB2  MongoDB

<span class="term-cyan">▸ Testing</span>
  Selenium IDE  Selenium WebDriver  Python

<span class="term-green">▸ Herramientas</span>
  Git & GitHub  IA Generativa  Power BI  Markdown  JCL`,

        experience: () => `
<span class="term-green">● Actual</span> <span class="term-bold">Técnico en Mantenimiento Informático · Viewnext</span>
  <span class="term-dim">Sep 2024 → Actualidad</span>
  Mantenimiento y soporte evolutivo — Proyecto Cajamar
  · Resolución de incidencias críticas en producción
  · Desarrollo COBOL correctivo y evolutivo
  · Consultas avanzadas SQL / DB2
  · Análisis funcional y triaje de incidencias

<span class="term-yellow">● 2024</span> <span class="term-bold">Tester con IA Generativa (Prácticas) · Viewnext</span>
  <span class="term-dim">Abr 2024 → Jun 2024</span>
  · Pruebas funcionales web con Selenium IDE
  · Automatización con Selenium WebDriver + Python
  · Aplicación de IA Generativa en optimización de tests

<span class="term-dim">● 2023</span> <span class="term-bold">Programador Web (Prácticas) · Almerimatik</span>
  <span class="term-dim">Mar 2023 → Jun 2023</span>
  · App de gestión de ausencias en C# + ASP.NET
  · Diseño de modelos de datos en SQL Server`,

        projects: () => `
<span class="term-cyan">📁 Proyectos Destacados</span>
<span class="term-dim">──────────────────────────────────────</span>

<span class="term-bold">01</span> <span class="term-green">Gestión de Ausencias</span>
   Stack: C# · ASP.NET · SQL Server
   App interna para RR.HH: vacaciones, bajas y festivos.

<span class="term-bold">02</span> <span class="term-green">Testing Automatizado</span>
   Stack: Python · Selenium IDE · Selenium WebDriver
   Suite de pruebas funcionales web automatizadas.

<span class="term-bold">03</span> <span class="term-green">Portfolio Personal</span>
   Stack: HTML · CSS · JavaScript · Particles.js
   <span class="term-dim">← ¡Estás aquí ahora mismo! 👀</span>`,

        education: () => `
<span class="term-magenta">🎓 Formación Académica</span>
<span class="term-dim">──────────────────────────────────────</span>

<span class="term-bold">DAM</span>  Desarrollo de Aplicaciones Multiplataforma
     IES Al-Ándalus (Almería) · <span class="term-dim">2023–2024</span>

<span class="term-bold">DAW</span>  Desarrollo de Aplicaciones Web
     Medac (Almería) · <span class="term-dim">2021–2023</span>

<span class="term-bold">BACH</span> Bachillerato
     IES El Palmeral (Vera) · <span class="term-dim">2019–2021</span>

<span class="term-cyan">📜 Certificaciones</span> (7 en total)
  · Angular: De cero a experto (2025)
  · COBOL Curso Completo
  · Java 18: Principios SOLID & Clean Code
  · Herramientas de Testing Java (JUnit, Mockito, TDD)
  · JavaScript Básico + Intermedio
  · Gestión de documentación técnica (GitHub & Markdown)`,

        contact: () => `
<span class="term-green">📬 Contacto</span>
<span class="term-dim">──────────────────────────────────────</span>
  <span class="term-yellow">Email     </span>  tonicaparrosruiz@gmail.com
  <span class="term-yellow">LinkedIn  </span>  linkedin.com/in/antonio-caparros-ruiz-648124263
  <span class="term-yellow">GitHub    </span>  github.com/tonicaparuiz
  <span class="term-yellow">Teléfono  </span>  664 399 858

<span class="term-dim">Puedes contactarme también a través del formulario</span>
<span class="term-dim">de la sección Contacto de este portfolio.</span>`,

        ls: () => `
<span class="term-blue">drwxr-xr-x</span>  skills/
<span class="term-blue">drwxr-xr-x</span>  projects/
<span class="term-blue">drwxr-xr-x</span>  experience/
<span class="term-blue">drwxr-xr-x</span>  education/
<span class="term-green">-rw-r--r--</span>  antonio_caparros_cv.pdf
<span class="term-green">-rw-r--r--</span>  about.txt
<span class="term-green">-rw-r--r--</span>  contact.json
<span class="term-dim">-rwxr-xr-x</span>  README.md
<span class="term-dim">──────────────────────</span>
<span class="term-dim">Prueba: cat about.txt</span>`,

        'cat about.txt': () => `
<span class="term-dim">──── about.txt ────</span>
Soy Antonio Caparrós, desarrollador apasionado
por los sistemas críticos, el código limpio y
la automatización de procesos.

Actualmente mantengo sistemas bancarios de
medios de pago en producción para Cajamar.

Siempre buscando aprender y evolucionar. 🚀
<span class="term-dim">────────────────────</span>`,

        'cat contact.json': () => `
{
  <span class="term-green">"name"</span>:     <span class="term-yellow">"Antonio Caparrós Ruiz"</span>,
  <span class="term-green">"email"</span>:    <span class="term-yellow">"tonicaparrosruiz@gmail.com"</span>,
  <span class="term-green">"phone"</span>:    <span class="term-yellow">"664 399 858"</span>,
  <span class="term-green">"location"</span>: <span class="term-yellow">"Almería, España"</span>,
  <span class="term-green">"available"</span>:<span class="term-green"> true</span>
}`,

        date: () => {
            const now = new Date();
            return `<span class="term-cyan">${now.toLocaleString('es-ES', {
                weekday: 'long', year: 'numeric', month: 'long',
                day: 'numeric', hour: '2-digit', minute: '2-digit'
            })}</span>`;
        },

        clear: () => null
    };

    function appendBlock(cmd, responseHTML) {
        const block = document.createElement('div');
        block.className = 'terminal-line-block';
        block.innerHTML = `
            <div class="terminal-cmd-echo">${PROMPT} ${escapeHtml(cmd)}</div>
            <div class="terminal-response">${responseHTML}</div>`;
        output.appendChild(block);
        output.scrollTop = output.scrollHeight;
    }

    function escapeHtml(text) {
        return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function markdownToHtml(md) {
        return md
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/\*\*(.*?)\*\*/g, '<span class="term-highlight">$1</span>')
            .replace(/\*(.*?)\*/g, '<span class="term-dim">$1</span>')
            .replace(/`(.*?)`/g, '<span class="term-blue">$1</span>')
            .replace(/\n/g, '<br>')
            .replace(/^\s*[-*+]\s+(.*?)$/gm, '  <span class="term-cyan">•</span> $1');
    }

    function typeText(element, textHTML, delay = 8) {
        element.innerHTML = '';
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = textHTML;
        const childNodes = Array.from(tempDiv.childNodes);
        
        let nodeIndex = 0;
        function printNextNode() {
            if (nodeIndex < childNodes.length) {
                const node = childNodes[nodeIndex];
                if (node.nodeType === Node.TEXT_NODE) {
                    let charIndex = 0;
                    const textVal = node.nodeValue;
                    const textNode = document.createTextNode('');
                    element.appendChild(textNode);
                    
                    function printChar() {
                        if (charIndex < textVal.length) {
                            textNode.nodeValue += textVal[charIndex];
                            charIndex++;
                            output.scrollTop = output.scrollHeight;
                            setTimeout(printChar, delay);
                        } else {
                            nodeIndex++;
                            printNextNode();
                        }
                    }
                    printChar();
                } else {
                    const clone = node.cloneNode(true);
                    element.appendChild(clone);
                    nodeIndex++;
                    output.scrollTop = output.scrollHeight;
                    setTimeout(printNextNode, delay * 2);
                }
            }
        }
        printNextNode();
    }

    function handleIaCommand(raw) {
        const parts = raw.trim().split(/\s+/);
        const subCommand = parts[1] ? parts[1].toLowerCase() : '';

        if (subCommand === '--key' || subCommand === '-k') {
            const key = parts.slice(2).join(' ').trim();
            if (!key) {
                appendBlock(raw, `<span class="term-error">Error: Debes proporcionar la clave de API.</span>\n<span class="term-dim">Uso: ia --key TU_API_KEY</span>`);
                return;
            }
            localStorage.setItem('portfolio_gemini_key', key);
            appendBlock(raw, `<span class="term-green">✔ API Key de Gemini guardada en localStorage con éxito.</span>\nYa puedes preguntarme cosas usando: <span class="term-highlight">ia &lt;pregunta&gt;</span>\n<span class="term-dim">(Esta clave nunca sale de tu navegador)</span>`);
            return;
        }

        if (subCommand === '--clear' || subCommand === '-c') {
            localStorage.removeItem('portfolio_gemini_key');
            appendBlock(raw, `<span class="term-green">✔ API Key eliminada.</span> El comando 'ia' se ha desactivado.`);
            return;
        }

        const apiKey = localStorage.getItem('portfolio_gemini_key');
        if (!apiKey) {
            appendBlock(raw, `<span class="term-error">Comando no disponible.</span>\nEste es un comando oculto (easter egg).\nPara activarlo, introduce tu Gemini API Key ejecutando:\n<span class="term-highlight">ia --key TU_API_KEY</span>\n<span class="term-dim">Consigue una gratis registrándote en Google AI Studio.</span>`);
            return;
        }

        const question = parts.slice(1).join(' ').trim();
        if (!question) {
            appendBlock(raw, `Hola. Soy el asistente de IA. Pregúntame lo que quieras sobre Antonio.\n<span class="term-dim">Uso: ia &lt;pregunta&gt;</span>`);
            return;
        }

        const block = document.createElement('div');
        block.className = 'terminal-line-block';
        const loadId = `ia-loading-${Date.now()}`;
        block.innerHTML = `
            <div class="terminal-cmd-echo">${PROMPT} ${escapeHtml(raw)}</div>
            <div class="terminal-response" id="${loadId}"><span class="term-dim">🤖 Pensando...</span></div>`;
        output.appendChild(block);
        output.scrollTop = output.scrollHeight;

        const responseContainer = document.getElementById(loadId);

        const systemInstruction = `Eres el asistente virtual interactivo del portfolio de Antonio Caparrós Ruiz. Responde de forma concisa, profesional y directa, simulando una interfaz de terminal bash. Puedes usar código de formato ANSI/terminal si es útil, pero mantén las respuestas cortas (máximo 3-4 líneas si es posible) para que entren bien en la terminal.
        Aquí tienes el CV e información de Antonio:
        - Nombre: Antonio Caparrós Ruiz.
        - Puesto actual: Técnico en Mantenimiento Informático y Desarrollador COBOL en Viewnext (Grupo IBM) dando soporte a Cajamar (Medios de Pago) desde Sep 2024.
        - Experiencia previa: Tester en automatización con IA Generativa y Selenium en Viewnext (Abr-Jun 2024), Programador ASP.NET/C# en Almerimatik (Mar-Jun 2023).
        - Tecnologías Backend: COBOL, Java, C#, Python, PHP, Kotlin.
        - Tecnologías Frontend: Angular, JavaScript, HTML5, CSS3, SASS, Bootstrap, React, jQuery.
        - Bases de Datos: SQL, DB2, MongoDB, SQL Server.
        - Testing: Selenium IDE, Selenium WebDriver.
        - Herramientas: Git, GitHub, IA Generativa, Power BI, JCL.
        - Educación: Ciclo Superior DAM (IES Al-Ándalus) e Ciclo Superior DAW (Medac).
        - Certificaciones: Angular (2025), COBOL, Java SOLID & Clean Code, JUnit/Mockito TDD.
        - Contacto: tonicaparrosruiz@gmail.com, LinkedIn (linkedin.com/in/antonio-caparros-ruiz-648124263), GitHub (github.com/tonicaparuiz), Teléfono (664 399 858).
        Responde siempre en español, a no ser que te pregunten en inglés. Mantén las respuestas útiles y enfocadas a vender el perfil profesional de Antonio.`;

        let rateLimitUntil = 0;

        fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'llama-3.1-8b-instant',
                messages: [
                    { role: 'system', content: systemInstruction },
                    { role: 'user',   content: question }
                ],
                max_tokens: 300,
                temperature: 0.7
            })
        })
        .then(res => {
            if (!res.ok) {
                return res.json().then(errData => {
                    const apiMsg = errData?.error?.message || `HTTP ${res.status}`;
                    if (res.status === 429) throw new Error('RATE_LIMIT:' + apiMsg);
                    if (res.status === 401 || res.status === 403) throw new Error('INVALID_KEY:' + apiMsg);
                    throw new Error('HTTP_' + res.status + ':' + apiMsg);
                }).catch(e => { throw e; });
            }
            return res.json();
        })
        .then(data => {
            let answer = '';
            if (data.choices && data.choices[0] && data.choices[0].message) {
                answer = data.choices[0].message.content;
            } else {
                answer = 'No se pudo obtener una respuesta válida de la IA.';
            }
            const formatted = markdownToHtml(answer);
            typeText(responseContainer, formatted, 8);
        })
        .catch(err => {
            const detail = err.message.includes(':') ? err.message.split(':').slice(1).join(':').trim() : '';
            if (err.message.startsWith('RATE_LIMIT')) {
                responseContainer.innerHTML = `<span class="term-yellow">⚠ Límite de peticiones alcanzado.</span>\n<span class="term-dim">${detail || 'El plan gratuito permite 30 peticiones/min. Espera unos segundos.'}</span>`;
            } else if (err.message.startsWith('INVALID_KEY')) {
                responseContainer.innerHTML = `<span class="term-error">✘ API Key inválida o sin permisos.</span>\n<span class="term-dim">${detail || 'Verifica tu clave en console.groq.com.'}</span>\n<span class="term-dim">Vuelve a ejecutar: ia --key TU_KEY</span>`;
                localStorage.removeItem('portfolio_gemini_key');
            } else {
                responseContainer.innerHTML = `<span class="term-error">✘ Error: ${err.message}</span>\n<span class="term-dim">Verifica tu conexión a internet e inténtalo de nuevo.</span>`;
            }
            output.scrollTop = output.scrollHeight;
        });
    }

    function handleCommand(raw) {
        const cmd = raw.trim().toLowerCase();

        if (cmd === '') return;

        if (cmd.startsWith('ia')) {
            handleIaCommand(raw);
            return;
        }

        if (cmd === 'clear') {
            output.innerHTML = '<div class="terminal-welcome"><span class="term-dim">Terminal limpiada. Escribe <span class="term-highlight">help</span> para ver los comandos.</span></div>';
            return;
        }

        const fn = COMMANDS[cmd];
        if (fn) {
            const result = fn();
            if (result !== null) appendBlock(raw, result);
        } else {
            appendBlock(raw, `<span class="term-error">bash: ${escapeHtml(cmd)}: comando no encontrado.</span>\n<span class="term-dim">Escribe <span class="term-highlight">help</span> para ver los comandos disponibles.</span>`);
        }
    }

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const val = input.value;
            input.value = '';
            handleCommand(val);
        }
    });

})();