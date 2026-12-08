import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { basePath } from './src/content/paths';

export default defineConfig({ base: basePath, plugins: [vue()], test: { environment: 'jsdom', globals: true, include: ['tests/**/*.test.ts'] } });
