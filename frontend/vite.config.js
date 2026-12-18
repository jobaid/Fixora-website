import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { PAGES, canonical, softwareAppJsonLd } from './src/lib/seo-config.js'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Crawlers that don't run JS only see the raw HTML, so bake each sitemap
// page's canonical, title and description into its own file:
// dist/features.html, dist/blog/x.html, ... (nginx: try_files $uri $uri.html ...).
// The homepage tags go into index.html. SEO.jsx keeps them in sync at runtime.
function seoPages() {
  return {
    name: 'seo-pages',
    apply: 'build',
    closeBundle() {
      const dist = resolve('dist')
      const base = readFileSync(resolve(dist, 'index.html'), 'utf8')
      const sitemap = readFileSync(resolve('public/sitemap.xml'), 'utf8')
      const paths = [...sitemap.matchAll(/<loc>https:\/\/www\.fixoraerp\.com([^<]*)<\/loc>/g)].map((m) => m[1] || '/')
      for (const path of paths) {
        const page = Object.values(PAGES).find((p) => p.path === path)
        if (!page) throw new Error(`seo-pages: sitemap path ${path} has no entry in PAGES`)
        const url = canonical(path)
        const t = esc(page.title), d = esc(page.description)
        let html = base
          .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>\n    <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
          .replace(/(<meta (?:property="og|name="twitter):title" content=")[^"]*/g, `$1${t}`)
          .replace(/(<meta (?:property="og|name="twitter):description" content=")[^"]*/g, `$1${d}`)
        // Homepage and Pricing also get the SoftwareApplication schema in the raw HTML.
        if (path === '/' || path === '/pricing') {
          const ld = JSON.stringify(softwareAppJsonLd()) // our own config, no '<' in it
          html = html.replace('</head>', `  <script type="application/ld+json">${ld}</script>
  </head>`)
        }
        const file = resolve(dist, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, html)
      }
    },
  }
}

// Dev runs at http://localhost:5174/ (clean root).
// Default base is '/'. Override with VITE_BASE at build time if the site must
// be served under a sub-path.
export default defineConfig(({ command }) => ({
  plugins: [react(), seoPages()],
  base: process.env.VITE_BASE || '/',
  server: {
    port: 5174,
    proxy: {
      // Dev proxies /api → the deployed Fixora backend behind nginx.
      // Set VITE_API_TARGET=http://localhost:8082 to hit a local Go backend.
      '/api': {
        target: process.env.VITE_API_TARGET || 'https://www.fixoraerp.com',
        changeOrigin: true,
        secure: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      // React and the router change rarely, so they get their own long-cached file.
      output: { manualChunks: { vendor: ['react', 'react-dom', 'react-router-dom'] } },
    },
  },
}))
