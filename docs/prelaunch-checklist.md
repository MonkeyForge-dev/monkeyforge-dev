# Prelaunch checklist

- [x] Configurar el correo proporcionado en `src/content/site.ts`.
- [ ] Activar GitHub Pages con GitHub Actions.
- [ ] Dejar Custom domain vacío y verificar https://monkeyforge-dev.github.io/monkeyforge-dev/.
- [x] Ejecutar `npm ci`, `npm run lint`, `npm test` y `npm run build` localmente.
- [x] Probar `/` y `/en/` directamente y al refrescar en Chromium local.
- [x] Probar menú móvil, Escape, historial y cambio de idioma en Chromium local.
- [ ] Repetir la comprobación sobre el dominio publicado.
- [ ] Confirmar que el `mailto:` abre con los datos correctos.
- [ ] Medir Lighthouse en producción y registrar resultados reales.
