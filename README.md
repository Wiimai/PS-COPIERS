# PS Copiers

Web corporativa de impresión empresarial. Base actual: **Astro estático +
TypeScript estricto + CSS propio**. El proyecto usa Node.js 24 y npm.

## Estado

La primera base React + Vite fue probada por el usuario y quedó guardada en el
commit `5bf039f`. La migración a Astro responde a la solicitud de reducir peso,
reutilizar componentes y navegar sin recargas completas.

Inicio y Servicios permiten probar esta arquitectura. El Hero y el diseño final
siguen pendientes. No hay envío de formularios ni publicación habilitados.
El sitio mantiene `noindex, nofollow` hasta aprobar la publicación.

Repositorio: https://github.com/Wiimai/PS-COPIERS
Rama local: `codex/base-web`. `main` conserva el historial anterior.
GitHub CLI está en `.tools/github-cli/bin/gh.exe`, excluida de Git. La autenticación
con Wiimai continúa pendiente antes del primer push.

## Probar en Windows

En PowerShell, desde la carpeta del proyecto:

```powershell
npm.cmd run dev
```

Abrí la dirección que muestra la terminal, normalmente `http://127.0.0.1:5173/`.
Detené el servidor con `Ctrl+C`. El sufijo `.cmd` evita conflictos con la política
de scripts de PowerShell. Las dependencias ya están instaladas; al clonar en otra
computadora o sincronizar el lockfile, usá `npm.cmd ci`.

## Comandos

| Comando | Función |
| --- | --- |
| `npm.cmd run dev` | Desarrollo con recarga automática, puerto 5173 |
| `npm.cmd run check` | Revisar tipos y componentes Astro |
| `npm.cmd run build` | Generar HTML, JS, CSS y verificar CSP/presupuesto |
| `npm.cmd run verify` | Ejecutar check y build |
| `npm.cmd run preview` | Revisar la compilación de producción, puerto 4173 |
| `npm.cmd audit` | Consultar vulnerabilidades conocidas |

Para comprobaciones automatizadas en entornos restringidos se usa
`ASTRO_TELEMETRY_DISABLED=1`; evita guardar configuración de telemetría en el
perfil del usuario. En PowerShell se define con
`$env:ASTRO_TELEMETRY_DISABLED = '1'`.

## Organización

- `src/pages/`: Inicio, Servicios y página 404; cada URL genera HTML propio.
- `src/layouts/BaseLayout.astro`: documento, metadatos, CSP y ClientRouter.
- `src/components/ui/`: botones, enlaces con aspecto de botón, contenedor y sección.
- `src/components/layout/`: encabezado con menú accesible y pie persistentes.
- `src/components/brand/Logo.astro`: identidad oficial.
- `src/data/site.ts`: contenido y navegación en un único lugar.
- `src/styles/global.css`: colores exactos de marca y estilos compartidos.
- `assets/brand/originals/`: cuatro SVG originales sin modificaciones; solo se
  publican los recursos importados, con nombres que incluyen un hash.
- `config/security.ts`: política de contenido y cabeceras para el hosting.
- `scripts/check-build.mjs`: presupuestos de JS/CSS, contratos del HTML y SVG.
- `.github/workflows/quality.yml`: controles preparados para GitHub Actions.
- `docs/brief.md`: contenido comercial confirmado y restricciones.
- `docs/architecture.md`: decisiones, recomendaciones y pendientes de publicación.

## Seguridad y rendimiento

El contenido se genera al compilar y puede verse sin JavaScript. La navegación
entre URLs usa el router de Astro; los enlaces a secciones usan anclas. El menú
móvil funciona con teclado y conserva etiquetas accesibles.

La compilación incluye CSP propia sin scripts ni estilos inline. El archivo
`dist/_headers` está preparado para hosting que lo interprete; comprobar las
cabeceras HTTP y HTTPS en el proveedor definitivo antes de publicar.

La dependencia transitiva `css-what` está fijada en 8.1.0 por seguridad. La
compilación verifica su compatibilidad con SVG sin alterar los originales.
Revisar el override cuando se actualice Astro/SVGO.

Controles locales realizados: tipos y compilación correctos, presupuestos de
transferencia dentro de límites, navegación escritorio/móvil e historial, menú
con teclado y consola sin errores en la prueba de producción. La auditoría de
la instalación terminó sin vulnerabilidades conocidas. El flujo de GitHub aún
no se ejecutó remotamente.

La nueva base genera aproximadamente 6,6 kB de JavaScript gzip en total; la base
React inicial generaba aproximadamente 61 kB. La comparación no incluye imágenes
ni equivale a una medición de velocidad real o Core Web Vitals.

## Trabajo incremental

Una implementación → prueba del usuario → correcciones → commit → siguiente paso.
La migración actual espera la prueba del usuario antes de su commit. No publicar
ni incluir datos comerciales, contactos, modelos o cobertura sin confirmar.
