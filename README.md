# MonkeyForge.dev

Sitio bilingüe de MonkeyForge, construido con Vue 3 + TypeScript + Vite y preparado para GitHub Pages en `monkeyforge.dev`.

## Desarrollo

Requiere Node.js 22 y npm.

```bash
npm ci
npm run dev
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run preview
```

Español: `/`. Inglés: `/en/`. El build genera `dist/en/index.html` para acceso directo a inglés y `dist/404.html` como fallback.

Las pruebas de Playwright comprueban navegación, historial, contacto, animaciones, movimiento reducido y layouts de 320 a 1440 px. Las capturas del footer se guardan en `test-results/`.

## GitHub Pages

Activa Pages con **GitHub Actions** como fuente. Configura el dominio personalizado `monkeyforge.dev` en Settings → Pages, conserva `public/CNAME`, apunta el DNS del dominio al destino de GitHub Pages y habilita HTTPS cuando GitHub lo permita. Cada push a `main` ejecuta lint, tests, build y despliegue.

Instrucciones para subir el repositorio, configurar DNS, activar HTTPS y crear releases en [docs/github-pages.md](docs/github-pages.md). El sitio está configurado para la raíz del dominio personalizado.

## Releases

Ejecuta manualmente la acción **Release** desde GitHub Actions y proporciona un tag semántico como `v0.1.0`. La acción repite las verificaciones y crea el GitHub Release con notas automáticas.

## Contacto

El correo configurado es `monkeyforge.dev@gmail.com`. Los datos de contacto y LinkedIn están en `src/content/site.ts`. El formulario genera un borrador `mailto:` local sin guardar ni enviar información; el visitante necesita un cliente de correo configurado.
