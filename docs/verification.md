# Verificación previa a GitHub Pages

Comprobaciones ejecutadas el 8 de diciembre de 2026 en Windows, Node.js 22.15.1:

- Instalación limpia con npm ci completada.
- npm audit: cero vulnerabilidades reportadas en el árbol instalado.
- TypeScript/Vue: npm run lint correcto.
- Vitest: 3 pruebas unitarias correctas.
- Build estático: dist generado con assets, favicon, CNAME, .nojekyll, /en/index.html y fallback 404.
- Playwright/Chromium: 12 pruebas correctas de navegación, idiomas, historial, enlaces, carga de imágenes, formulario, animaciones, cursor y navbar anclada.
- Layout sin desbordamiento horizontal y alineación de footer comprobados en 320, 375, 768, 1024 y 1440 px.

Los workflows de GitHub Actions están preparados pero no se han ejecutado en GitHub. Aún falta configurar el repositorio remoto, activar Pages y verificar DNS/HTTPS. No se ha enviado correo ni publicado el sitio. No se han medido Lighthouse ni métricas de campo.
