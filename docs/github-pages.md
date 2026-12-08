# Publicar monkeyforge.dev en GitHub Pages

El proyecto está preparado para el dominio personalizado https://monkeyforge.dev, con rutas desde la raíz. Las rutas absolutas requieren configurar ese dominio o utilizar un repositorio de usuario/organización (USUARIO.github.io). La URL temporal USUARIO.github.io/NOMBRE-REPO/ no es el destino configurado.

## Subir el código

Crea un repositorio vacío en GitHub sin README ni .gitignore iniciales. Para el plan GitHub Free utiliza un repositorio público. Después ejecuta desde este proyecto, reemplazando USUARIO y REPOSITORIO:

```powershell
git add .
git commit -m "Prepare monkeyforge.dev for GitHub Pages"
git remote add origin https://github.com/USUARIO/REPOSITORIO.git
git push -u origin main
```

No subas node_modules, dist, archivos .env, credenciales, resultados de pruebas ni el prompt interno del proyecto: están excluidos en .gitignore. El lockfile, código, recursos públicos, documentación y workflows sí deben incluirse.

## Activar Pages

1. Abre Settings → Pages del repositorio.
2. Selecciona GitHub Actions en Build and deployment → Source.
3. Configura monkeyforge.dev en Custom domain y guarda.
4. En Actions, abre Build and deploy GitHub Pages y ejecuta Run workflow sobre main si el primer intento falló antes de activar Pages.

Cada pull request comprueba tipos, pruebas unitarias, build y pruebas de Chromium. Los pushes a main o la ejecución manual en main publican solo después de pasar estas comprobaciones. No se requieren tokens personales en el repositorio.

## DNS y HTTPS

Configura primero el dominio en GitHub Pages. Después configura cuatro registros A para @ en el proveedor DNS:

| Tipo | Nombre | Destino |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

Si deseas www, agrega un CNAME de www a USUARIO.github.io (sin el nombre del repositorio). Conserva los registros MX/TXT que utilices para correo o verificaciones. Evita registros A conflictivos para el mismo dominio.

En Settings → Pages activa Enforce HTTPS cuando GitHub termine la verificación y la emisión del certificado. El archivo public/CNAME documenta el dominio, pero con GitHub Actions no sustituye la configuración de Custom domain en Settings.

En PowerShell puedes consultar los registros con:

```powershell
Resolve-DnsName monkeyforge.dev -Type A
```

## Releases

En Actions → Release → Run workflow selecciona main e introduce un tag nuevo, por ejemplo v0.1.0. La acción verifica el proyecto y crea un release con notas automáticas y monkeyforge-site.zip. El tag identifica el commit seleccionado; no modifica automáticamente package.json. El despliegue de Pages se controla por main.

## Verificación posterior

- Abrir https://monkeyforge.dev/ y https://monkeyforge.dev/en/ directamente y refrescar.
- Confirmar logo, favicon, SVG y selector de idioma.
- Abrir el borrador de correo y revisar destinatario y contenido sin necesidad de enviarlo.
- Confirmar HTTPS y ejecutar Lighthouse sobre el dominio publicado.

Referencias: [workflows de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) y [dominio personalizado](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
