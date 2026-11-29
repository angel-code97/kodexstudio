# Kódex Studio — sitio web del estudio

Contexto para Claude. Las líneas marcadas **PENDIENTE** son datos que el dueño todavía no ha confirmado. Pregúntalos antes de inventarlos, y no los rellenes con texto genérico.

## Quién y qué

- **Kódex Studio** (con acento; el dominio va sin acento) es el estudio de diseño y desarrollo web de **Luis Angel Soto** (Guerrero, México).
- **Dominio:** `kodexstudio.com.mx`. La landing del estudio va en el dominio principal. Los sitios de clientes pueden vivir en subdominios, como `huitzucojaripeyero.kodexstudio.com.mx`.
- **Idioma del sitio y de la comunicación:** español de México, en un tono cercano y claro, sin tecnicismos.

## Servicios

- Los mismos que en Facebook: **páginas web, sistemas y herramientas digitales** para negocios. Lema: "Soluciones Digitales". Frase: "Tú lo imaginas, nosotros lo creamos."
- Páginas web: sitios y landing pages para negocios locales, eventos y páginas con comunidad en redes.
- **PENDIENTE:** confirmar las descripciones de "Sistemas" y "Herramientas digitales" en la landing (`src/pages/index.astro`, constante `servicios`).
- **PENDIENTE:** precios o paquetes. No inventar cifras.

## Público

- **PENDIENTE:** cliente ideal. Por ejemplo, ¿negocios de la región, organizadores de eventos, emprendedores?

## Portafolio (proyectos reales)

- **Huitzuco Jaripeyero**: https://huitzucojaripeyero.kodexstudio.com.mx
  - Es la cartelera web de una página de Facebook de jaripeo ranchero con más de 30 mil seguidores.
  - Muestra jaripeos y ferias tradicionales de la región, cada feria con su página propia, galería de flyers con visor, cuenta regresiva al próximo evento, contacto por WhatsApp y estadísticas (Umami y Clarity).
  - Stack: Astro + Tailwind, desplegado en Cloudflare Pages.
  - Repositorio: `angel-code97/huitzucojaripeyero`.
- **PENDIENTE:** otros proyectos para el portafolio. Solo se publican proyectos reales y con permiso del cliente.

## Contacto

- **Facebook:** https://www.facebook.com/kodexstudio
- **WhatsApp:** 55 6536 7904 (en `src/config.ts` va como `525565367904`).
- **Messenger:** https://m.me/kodexstudio
- **PENDIENTE:** correo de contacto (se piensa crear con Cloudflare Email Routing en el dominio) y otras redes.

## Reglas para el sitio

- Nada de testimonios, clientes, logos de marcas ni cifras inventadas. Si falta material real, deja el espacio marcado y avisa.
- Hecho para celular primero: la mayoría de las visitas llegan desde Facebook y WhatsApp.
- El sitio de Huitzuco Jaripeyero tiene un crédito "Diseño y desarrollo web: Kodex Studio" en su footer. Cuando esta landing exista, hay que poner el enlace en `src/config.ts` (campo `CREDITO.url`) de ese proyecto.

## Stack y despliegue

- **Stack:** Astro + Tailwind CSS (el mismo que en Huitzuco Jaripeyero), confirmado.
- **Despliegue:** Cloudflare Pages conectado a GitHub (cada `git push` publica). Pon `.node-version` en 24, porque Astro 7 pide Node 22.23 o mayor.
- **Git:** en esta computadora la identidad global de git es la del trabajo del dueño. En este repositorio configura de forma local `user.name "Luis Angel Soto"` y `user.email "luis.luis9389@gmail.com"`.
- En Windows, Python responde como `python`, no como `python3`.
- **Estadísticas:** activar Cloudflare Web Analytics desde el panel de Pages al publicar (sin código). Umami Cloud no: el plan gratis (1 sitio) ya lo ocupa Huitzuco Jaripeyero. A futuro, Umami propio (self-hosted) para medir todos los sitios, incluidos los clics en WhatsApp.

## Diseño

- Para el diseño de este proyecto usa la skill **ui-ux-pro-max**, que está instalada como plugin global. No la mezcles con la skill impeccable en este proyecto.
- **Paleta elegida: "Tinta y oro"**: tinta `#1C2433`, marfil `#F7F4EE`, dorado envejecido `#8C6A3B` (texto chico en `#73552A`), champaña `#E9DFC9`, dorado suave `#C2A878`. Está en `src/styles/global.css`, donde también quedan comentadas las paletas que se probaron y no se eligieron.
- **Tipografía:** Playfair Display (títulos, con cursiva para acentos) + Inter (texto y botones), servidas desde el propio sitio con `@fontsource-variable` (sin Google Fonts).
- La identidad visual de Kódex Studio es propia y distinta a la de Huitzuco Jaripeyero (negro, rojo, naranja, estilo "fierro"). No la copies.
