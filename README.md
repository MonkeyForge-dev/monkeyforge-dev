# MonkeyForge.dev

Sitio bilingüe de MonkeyForge, construido con Vue 3 + TypeScript + Vite y publicado mediante GitHub Pages en https://monkeyforge-dev.github.io/monkeyforge-dev/.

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

Español: `/monkeyforge-dev/`. Inglés: `/monkeyforge-dev/en/`. El build genera `dist/en/index.html` para acceso directo a inglés y `dist/404.html` como fallback. El preview local se abre en http://localhost:4173/monkeyforge-dev/.

Las pruebas de Playwright comprueban navegación, historial, contacto, animaciones, movimiento reducido y layouts de 320 a 1440 px. Las capturas del footer se guardan en `test-results/`.

## GitHub Pages

Activa Pages con **GitHub Actions** como fuente y deja **Custom domain** vacío. Cada push a `main` ejecuta lint, tests, build y despliegue. No se requiere DNS ni dominio personalizado.

Instrucciones de publicación y releases en [docs/github-pages.md](docs/github-pages.md). La base `/monkeyforge-dev/` se comparte entre Vite, recursos y navegación.

## Releases

Ejecuta manualmente la acción **Release** desde GitHub Actions y proporciona un tag semántico como `v0.1.0`. La acción repite las verificaciones y crea el GitHub Release con notas automáticas.

## Contacto

El correo configurado es `monkeyforge.dev@gmail.com`. Los datos de contacto y LinkedIn están en `src/content/site.ts`. El formulario genera un borrador `mailto:` local sin guardar ni enviar información; el visitante necesita un cliente de correo configurado.
