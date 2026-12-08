# Publicar en GitHub Pages

URL del sitio: https://monkeyforge-dev.github.io/monkeyforge-dev/

Español: /monkeyforge-dev/. Inglés: /monkeyforge-dev/en/.
La base /monkeyforge-dev/ está definida en src/content/paths.ts y se comparte entre Vite, recursos y navegación.

## Actualizar el sitio

Desde la carpeta del proyecto:

```powershell
git add .
git commit -m "Fix GitHub Pages base path"
git push origin main
```

El workflow Build and deploy GitHub Pages comprueba tipos, pruebas unitarias, build y pruebas en Chromium. Publica dist solo cuando todo pasa en main. No se requieren tokens personales ni secretos.

## Configurar el repositorio

1. Abre https://github.com/MonkeyForge-dev/monkeyforge-dev/settings/pages.
2. En Build and deployment → Source selecciona GitHub Actions.
3. Deja Custom domain vacío. No configures monkeyforge.dev: no es el dominio de este proyecto.
4. En Actions espera el resultado correcto de Build and deploy GitHub Pages. Puedes ejecutar Run workflow sobre main para reintentar.
5. Abre https://monkeyforge-dev.github.io/monkeyforge-dev/ y recarga sin caché.

No se necesita configurar DNS ni comprar un dominio. Si ves una pantalla vacía, verifica que el workflow que terminó corresponde al último commit y revisa si hay errores de assets en la consola.

## Verificación local

```powershell
npm ci
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run preview
```

Abre http://localhost:4173/monkeyforge-dev/ para el preview y http://localhost:5173/monkeyforge-dev/ en desarrollo.

## Releases

En Actions → Release → Run workflow selecciona main e introduce un tag nuevo como v0.1.0. La acción verifica el proyecto y crea un release con notas automáticas y monkeyforge-site.zip. El tag identifica el commit seleccionado y no modifica package.json. El despliegue de Pages se controla por main.

## Comprobación posterior

- Abrir las versiones ES y EN directamente y refrescar ambas.
- Confirmar imágenes, favicon, SVG y selector de idioma.
- Confirmar que correo y LinkedIn abren sus destinos.
- Revisar que los enlaces internos permanezcan bajo /monkeyforge-dev/.

El prompt, credenciales, dependencias y archivos generados están excluidos de Git; el lockfile, código, imágenes y workflows sí deben subirse.
