import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
export default defineConfig(function (_a) {
    var mode = _a.mode;
    var env = loadEnv(mode, process.cwd(), '');
    return {
        plugins: [react()],
        resolve: {
            alias: {
                '@': path.resolve(__dirname, 'src'),
            },
        },
        server: {
            port: Number(env.VITE_PORT) || 5173,
            open: true,
        },
        build: {
            outDir: 'dist',
            sourcemap: mode !== 'production',
            chunkSizeWarningLimit: 1000,
            rollupOptions: {
                output: {
                    manualChunks: {
                        'react-vendor': ['react', 'react-dom', 'react-router-dom'],
                        'antd-vendor': ['antd'],
                        'icons-vendor': ['lucide-react'],
                        'query-vendor': ['@tanstack/react-query', 'axios'],
                        'form-vendor': ['react-hook-form', '@hookform/resolvers', 'zod'],
                        'i18n-vendor': ['i18next', 'react-i18next'],
                    },
                },
            },
        },
    };
});
