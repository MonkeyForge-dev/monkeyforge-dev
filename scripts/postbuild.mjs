import { copyFileSync, mkdirSync } from 'node:fs';
copyFileSync('dist/index.html', 'dist/404.html');
mkdirSync('dist/en', { recursive: true });
copyFileSync('dist/index.html', 'dist/en/index.html');
