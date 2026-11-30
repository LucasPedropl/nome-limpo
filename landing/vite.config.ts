import path from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Capa do link no WhatsApp/Facebook: o og:image precisa de endereço completo (https://...)
// Endereço público do site; troque com VITE_SITE_URL se o site mudar de lugar
const DEFAULT_SITE_URL = 'https://bixs.com.br/limpanome'

function shareCoverPlugin(siteUrl: string): Plugin {
  const base = siteUrl.replace(/\/$/, '')
  return {
    name: 'share-cover',
    transformIndexHtml: (html) =>
      html.replace(
        '<!-- share-cover -->',
        [
          `<meta property="og:url" content="${base}/" />`,
          `<meta property="og:image" content="${base}/og-image.jpg" />`,
          `<meta property="og:image:secure_url" content="${base}/og-image.jpg" />`,
          '<meta property="og:image:type" content="image/jpeg" />',
          '<meta property="og:image:width" content="1200" />',
          '<meta property="og:image:height" content="630" />',
          '<meta property="og:image:alt" content="Nome Limpo Express" />',
          '<meta name="twitter:card" content="summary_large_image" />',
          `<meta name="twitter:image" content="${base}/og-image.jpg" />`,
        ].join('\n    ')
      ),
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), shareCoverPlugin(env.VITE_SITE_URL || DEFAULT_SITE_URL)],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
  }
})
