# PS Copiers

Web corporativa de soluciones de impresión empresarial.

## Estado

Primera implementación: preparación del entorno y pantalla inicial para comprobar
la carga del proyecto, el logo y los colores. No es el Hero definitivo.
No hay formularios, canales de contacto ni publicación habilitados todavía.
El HTML incluye `noindex, nofollow` mientras la web está en desarrollo.

Se conserva la base React + Vite del repositorio original. El historial anterior
permanece en `main`; la preparación se realiza en `codex/base-web`.
GitHub CLI está disponible localmente en `.tools/github-cli/bin/gh.exe`, excluida
de Git. La autenticación de la cuenta Wiimai queda pendiente antes del primer push.

## Probar en Windows

Desde una terminal de PowerShell en esta carpeta:

```powershell
npm.cmd run dev -- --host 127.0.0.1
```

Abrí la URL que muestra la terminal, normalmente `http://127.0.0.1:5173`.
Para detener el servidor, presioná `Ctrl+C`.
El sufijo `.cmd` evita problemas de ejecución de scripts de PowerShell.

Las dependencias ya se instalaron en esta computadora. En otra instalación:

```powershell
npm.cmd ci
```

Node.js 24 y npm 11 están disponibles en el entorno preparado.

## Comandos

| Comando | Función |
| --- | --- |
| `npm.cmd run dev` | Servidor de desarrollo con recarga automática |
| `npm.cmd run build` | Generar los archivos de producción en `dist/` |
| `npm.cmd run preview` | Revisar localmente la compilación |
| `npm.cmd run lint` | Revisar estáticamente el código |

## Archivos principales

- `src/App.jsx`: pantalla inicial; se incorporarán componentes por etapas.
- `src/index.css`: variables de marca y estilos de la pantalla inicial.
- `index.html`: idioma, título, descripción e icono del sitio.
- `public/brand/`: copias sin modificaciones de los cuatro SVG recibidos.
- `package-lock.json`: versiones exactas de las dependencias instaladas.
- `docs/brief.md`: contenido confirmado, restricciones y secciones previstas.
- `AGENTS.md`: instrucciones para continuar el desarrollo incremental.

## Flujo de trabajo

Una implementación por vez → prueba del usuario → correcciones → commit →
siguiente implementación. No hacer commits antes de la prueba solicitada.

No agregar datos comerciales sin confirmar. Antes de publicar se necesitan los
datos reales de contacto, cobertura, equipos y condiciones que vayan a mostrarse.

Referencias técnicas: [Vite](https://vite.dev/guide/) y
[GitHub CLI](https://cli.github.com/manual/).
