# PS Copiers

## Forma de trabajo

- Implementar un paso acotado por vez y explicar los archivos modificados.
- Esperar a que el usuario pruebe cada implementación antes de hacer commit.
- Corregir lo necesario, hacer el commit y recién después continuar.
- No hacer push, merge ni publicar una web incompleta como si estuviera aprobada.
- Conservar el historial anterior. Trabajar en ramas `codex/`.
- No modificar componentes ajenos al paso actual.

## Marca y contenido

- Leer `docs/brief.md` antes de implementar secciones.
- Español de Argentina y voseo natural. Público empresarial.
- Colores exactos: `#120037`, `#B88AF5`, `#FFFFFF`; neutrales de apoyo.
- Usar los logos oficiales de `assets/brand/originals/`. No redibujarlos.
- No afirmar relación oficial con Ricoh ni inventar cifras, modelos, precios,
  condiciones, cobertura, datos de contacto o testimonios.
- La imagen de referencia orienta la composición; sus afirmaciones comerciales
  no constituyen datos confirmados. El Hero todavía no está aprobado.
- No usar imágenes generadas que aparenten ser fotografías de modelos reales.

## Desarrollo

- Base actual: Astro estático, TypeScript estricto y CSS propio.
- Reutilizar `src/components/`, `src/layouts/BaseLayout.astro` y `src/data/site.ts`.
- Navegación entre páginas con `ClientRouter`; encabezado y pie persistentes.
- Los enlaces a secciones usan anclas nativas. No cargar el texto comercial de
  manera diferida: diferir imágenes e interacciones pesadas cuando existan.
- `npm.cmd ci`: instalar exactamente las versiones del lockfile.
- `npm.cmd run dev`: entorno local.
- `npm.cmd run verify`: tipos, compilación, CSP, presupuesto de peso y compatibilidad SVG.
- `npm.cmd run preview`: revisar producción con CSP en el puerto 4173.
- `ASTRO_TELEMETRY_DISABLED=1` permite ejecutar las herramientas sin configuración
  de telemetría en el perfil del usuario. Usarlo en comprobaciones automatizadas.
- No añadir scripts/estilos inline, `unsafe-inline`, `unsafe-eval` ni HTML sin escapar.
- No relajar la CSP para resolver fallos. Revisar `config/security.ts` y la causa.
- La CSP integrada de Astro no es compatible con ClientRouter en esta versión:
  usamos política propia con recursos externos del mismo origen.
- `css-what` está fijado en 8.1.0 por vulnerabilidades transitivas de SVGO.
  Mantener la prueba de compatibilidad y revisar el override al actualizar Astro.
- Verificar HTTP headers, HTTPS y caché en el hosting real antes de publicar.
- El primer commit aprobado es `5bf039f`. No commitear la migración hasta la
  prueba del usuario. GitHub todavía requiere autenticación antes del push.
- No versionar `.tools`, `node_modules`, `dist`, secretos ni credenciales.
