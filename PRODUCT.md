# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Principal: reclutadores de tecnología (selección y RR.HH. de consultoras y empresas) que revisan muchos perfiles deprisa, a menudo desde un enlace de LinkedIn o del CV. Su tarea es decidir en pocos segundos si Antonio encaja con una oferta y cómo contactarle. Los perfiles técnicos pueden llegar después, pero no son el público prioritario.

## Product Purpose

Portfolio personal de Antonio Caparrós Ruiz, desarrollador de software. Existe para conseguir entrevistas: que quien lo visite entienda rápido qué hace, con qué tecnologías y dónde, y que le escriba o descargue el CV. Éxito = contacto (email, LinkedIn, formulario) o descarga del CV.

## Positioning

Experiencia real en producción en sistemas bancarios críticos de medios de pago (COBOL, DB2, JCL en mainframe IBM, Viewnext / Grupo IBM, cliente Cajamar) combinada con formación Full Stack (Java, C#, Angular; DAW + DAM). Está abierto por igual a seguir en mainframe/banca o a pasar a Full Stack: el portfolio debe servir para ambos caminos sin cerrar ninguno.

## Operating Context

Sitio estático de una sola página (HTML, CSS y JavaScript sin frameworks) desplegado en Vercel en https://portfolio-antonio-caparros.vercel.app/. Se comparte en LinkedIn (Open Graph) y junto al CV. Contenido en español.

## Capabilities and Constraints

- Secciones: portada con consola interactiva (comandos como `whoami`, `skills`, `projects`, `contact`), datos rápidos, sobre mí, experiencia, proyectos, tecnologías, formación y certificaciones, contacto.
- Formulario de contacto vía Formspree; CV descargable en `assets/antonio_caparros_curriculum.pdf`.
- Respeta `prefers-reduced-motion` y funciona sin JavaScript (el contenido queda visible).
- Sin dependencias de build; iconos de Lucide y Devicon por CDN.

## Brand Commitments

- Identidad existente que se mantiene: estética oscura con acento ámbar y motivo de terminal/consola (`~/antonio-caparros`, prompt `>_`). El propietario quiere conservarla: solo retoques pequeños, nunca rediseños completos.
- Voz: cercana, en primera persona, en español, directa y sin exageraciones.

## Evidence on Hand

- Foto: `img/foto.jpg`. Captura de proyecto: `img/proyectos/gameprogresstracker.png`.
- Proyecto destacado con web y código públicos: GameProgressTracker (TFG DAM 2024).
- Proyectos de prácticas (Gestión de Ausencias, Testing automatizado con IA) con código privado de empresa: no inventar enlaces, capturas ni métricas.
- Siete certificaciones listadas en la página. No hay testimonios, cifras de impacto ni casos de cliente: no inventarlos.

## Product Principles

1. Un reclutador debe entender rol, tecnologías y empresa en la primera pantalla.
2. Contactar o descargar el CV siempre está a un clic.
3. La experiencia bancaria real es el diferencial: mostrarla con hechos, sin inflarlos.
4. Mainframe y Full Stack conviven: ningún texto debe cerrar uno de los dos caminos.
5. La consola es un detalle con personalidad, nunca un obstáculo para leer la información.

## Accessibility & Inclusion

Mantener lo que ya existe: enlace para saltar al contenido, textos alternativos, etiquetas ARIA en la consola y el menú, y respeto a `prefers-reduced-motion`.
