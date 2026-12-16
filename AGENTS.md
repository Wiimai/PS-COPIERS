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
- Usar los logos oficiales de `public/brand/`. No redibujarlos.
- No afirmar relación oficial con Ricoh ni inventar cifras, modelos, precios,
  condiciones, cobertura, datos de contacto o testimonios.
- La imagen de referencia orienta la composición; sus afirmaciones comerciales
  no constituyen datos confirmados. El Hero todavía no está aprobado.
- No usar imágenes generadas que aparenten ser fotografías de modelos reales.

## Desarrollo

- Base actual: React, Vite y CSS propio. Mantener componentes reutilizables.
- `npm.cmd ci`: instalar exactamente las versiones del lockfile.
- `npm.cmd run dev`: entorno local.
- `npm.cmd run build`: verificar la compilación antes de entregar cambios.
- `npm.cmd run lint`: revisión estática cuando corresponda al cambio.
- No versionar `.tools`, `node_modules`, `dist`, secretos ni credenciales.
