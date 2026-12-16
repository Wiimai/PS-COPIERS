# Arquitectura y criterios de calidad

Decisión del 16/12/2026: Astro estático + TypeScript estricto + CSS propio.
El usuario priorizó una web profesional, segura, rápida, liviana, con componentes
reutilizables y navegación sin recargar el documento completo.

## Por qué esta base

PS Copiers necesita una web corporativa centrada en contenido y consultas.
Astro genera HTML en la compilación: el contenido puede verse sin JavaScript.
El JavaScript se reserva para el menú y la navegación entre páginas.
TypeScript ayuda a detectar errores en los datos y las propiedades de los
componentes; no sustituye las validaciones de seguridad del servidor.

React + Vite también es una opción profesional. Se conservó inicialmente para
probar el repositorio. La nueva prioridad de minimizar el JavaScript favorece
Astro antes de desarrollar la web completa. Se mantiene Vite como herramienta
interna de Astro. No se agregan React, un CMS, un panel de administración ni una
base de datos mientras no exista una necesidad real.

## Reutilización

- `BaseLayout.astro`: documento, idioma, metadatos, CSP y navegación.
- `Header.astro` y `Footer.astro`: estructura compartida y persistente.
- `Button.astro`: acciones nativas, por ejemplo abrir el menú móvil.
- `ButtonLink.astro`: navegación con la misma apariencia de botón.
- `Container.astro` y `Section.astro`: espaciado y estructura semántica comunes.
- `Logo.astro`: uso de la identidad oficial.
- `src/data/site.ts`: textos, servicios y navegación tipados.

Un cambio del estilo compartido del botón se refleja en todas sus instancias.
No crear un componente por cada etiqueta HTML; extraer patrones que se reutilizan.

## Navegación y carga

`#soluciones` desplaza al visitante dentro del mismo documento, sin otra petición
de página. `/servicios/` usa el ClientRouter de Astro: solicita el HTML de destino,
actualiza el contenido y los metadatos, conserva el contexto del navegador y
reutiliza el encabezado y el pie. No es una petición de un fragmento de HTML:
se descarga el HTML de destino, pero no se reinicia todo el documento.

Se conservan historial, enlaces directos y navegación atrás/adelante. Con JavaScript
deshabilitado, los enlaces normales y todo el contenido continúan funcionando;
en ese caso la navegación entre URLs usa cargas completas.

La precarga se limita al CTA marcado y se activa al mostrar intención de navegar.
No se precargan indiscriminadamente todas las páginas. El contenido textual no
se difiere con lazy loading: es pequeño y debe estar disponible para lectores,
buscadores y tecnologías de asistencia. Al incorporar fotos reales, usar tamaños
responsivos, AVIF/WebP, dimensiones explícitas y carga diferida bajo el primer
pantallazo; la imagen principal debe cargarse con prioridad.

Los originales SVG se conservan fuera de `public/`. Solo los recursos importados
se publican, con un hash en el nombre para permitir caché larga sin mostrar
versiones viejas. Los logos incluyen imágenes incrustadas: su optimización visual
se revisará al preparar los recursos definitivos, preservando la identidad.

## Seguridad aplicada

- Publicación estática sin un servidor de aplicación ni base de datos para este alcance.
- Dependencias fijadas y lockfile para instalaciones reproducibles con `npm ci`.
- CSP de producción: scripts y estilos del propio origen; sin `unsafe-inline`
  ni `unsafe-eval`, sin handlers inline, sin objetos incrustados ni formularios activos.
- CSP propia en el HTML, ya que la implementación automática de Astro no soporta
  ClientRouter en esta versión. Los scripts y estilos se generan como archivos externos.
- `_headers` se genera en `dist/` con protección contra iframe, `nosniff`, política
  de referer y permisos limitados. Ese archivo solo surte efecto en un hosting que
  lo interprete. La CSP del HTML no depende de dicho archivo, pero `frame-ancestors`
  necesita una cabecera HTTP y se verificará en el proveedor definitivo.
- Secretos, herramientas locales, dependencias y builds excluidos de Git.
- Sin formularios ficticios, datos de contacto inventados ni envío de información.

La auditoría encontró alertas de `css-what` transitivas de SVGO. Se fija 8.1.0 mediante
un override, compatible con Node 24. Se prueba la optimización con selectores y los
logos reales, sin modificar los originales. Revisar si puede retirarse ese override
cuando Astro/SVGO incorporen la versión corregida. No usar `npm audit fix --force`
para degradar Astro ni ocultar alertas.

Ninguna combinación de herramientas garantiza seguridad absoluta. Un audit sin
hallazgos informa solo sobre vulnerabilidades conocidas por el registro consultado.

## Controles

`npm run verify` comprueba TypeScript, compilación, HTML prerenderizado, CSP,
scripts propios externos, ausencia de sourcemaps y presupuesto de transferencia:

| Recurso | Presupuesto de todos los archivos generados |
| --- | --- |
| JavaScript | Hasta 25 KiB gzip |
| CSS | Hasta 15 KiB gzip |

El presupuesto mide archivos comprimidos, no tiempo de carga real. No incluye las
imágenes. El tamaño de `node_modules` no es lo que descarga el visitante.

GitHub Actions tiene permisos de lectura y acciones oficiales fijadas por SHA.
Ejecutará instalación reproducible, controles y auditoría al subir código. El
archivo está preparado localmente; no afirmar que ya corrió en GitHub.

## Antes de publicar

1. Confirmar dominio y proveedor; configurar HTTPS, caché y cabeceras reales.
2. Revisar la política CSP con los recursos y servicios definitivos. Habilitar
   únicamente el destino necesario al integrar un formulario.
3. Implementar el formulario en backend: validación de longitud/tipo, rate limiting,
   protección antispam y secretos solo del lado servidor. Si se añaden sesiones,
   revisar CSRF y cookies seguras. No confiar en validación del navegador.
4. Activar MFA en GitHub, proteger la rama principal y mantener actualizaciones;
   estos ajustes de cuenta requieren la participación del titular.
5. Confirmar datos comerciales, fotos/modelos, contacto y cobertura.
6. Medir la web final con Lighthouse y dispositivos reales; luego controlar Core
   Web Vitals con datos de campo. Objetivos: LCP <= 2,5 s, INP <= 200 ms, CLS <= 0,1
   al percentil 75. No son resultados obtenidos en esta primera base.
7. Incorporar dominio/canonical y sitemap reales, revisar accesibilidad y quitar
   `noindex` únicamente cuando se apruebe la publicación.

## Fuentes

- [Arquitectura de Astro](https://docs.astro.build/en/concepts/why-astro/)
- [ClientRouter y navegación](https://docs.astro.build/en/guides/view-transitions/)
- [Limitaciones de CSP en Astro](https://docs.astro.build/en/reference/configuration-reference/#securitycsp)
- [Cabeceras de seguridad OWASP](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)
- [Cabeceras en Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/headers/)
- [Objetivos y medición de Core Web Vitals](https://web.dev/articles/vitals)
