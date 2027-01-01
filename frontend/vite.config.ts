import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import type { Plugin } from 'vite'

function publicDemo(): Plugin {
  return {
    name: 'public-demo',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace('/src/main.tsx', '/src/demo.tsx')
      },
    },
    generateBundle(_options, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type !== 'chunk') continue
        if (
          Object.keys(file.modules).some((id) =>
            /\/src\/(api\/(client|http)\.ts|app\/ApiSession\.tsx)$/.test(id),
          )
        ) {
          this.error('A demonstração pública não pode incluir o cliente da API.')
        }
      }
      this.emitFile({
        type: 'asset',
        fileName: '_headers',
        source: [
          '/*',
          "  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'",
          '  X-Content-Type-Options: nosniff',
          '  Referrer-Policy: strict-origin-when-cross-origin',
          '',
        ].join('\n'),
      })
      this.emitFile({
        type: 'asset',
        fileName: '_redirects',
        source: '/* /index.html 200\n',
      })
    },
  }
}

export default defineConfig(({ mode }) => ({
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:8000',
      '/health': 'http://127.0.0.1:8000',
    },
  },
  plugins: [react(), tailwindcss(), ...(mode === 'demo' ? [publicDemo()] : [])],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      include: [
        'src/api/**',
        'src/features/**',
        'src/app/**',
        'src/components/**',
        'src/lib/**',
      ],
    },
  },
}))
