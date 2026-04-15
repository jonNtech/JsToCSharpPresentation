import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [plugin()],
    server: {
        port: 52893,
        proxy: {
            '/api': {
                target: 'https://localhost:44343',
                changeOrigin: true,
                secure: false,
            },
        },
    }
})
