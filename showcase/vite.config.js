import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue2';
import { defineConfig } from 'vite';

export default defineConfig({
    base: './',
    plugins: [vue()],
    server: {
        fs: {
            allow: [fileURLToPath(new URL('../', import.meta.url))]
        }
    }
});
