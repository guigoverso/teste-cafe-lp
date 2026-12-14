import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { HtmlTagDescriptor, Plugin } from 'vite'

const IMAGES_JSON = fileURLToPath(new URL('./src/content/images.json', import.meta.url))

type Entrada = { src?: string; srcset?: string; sizes?: string }

const attr = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Injeta no <head> o preload da imagem LCP (hero-1) e, com SITE_URL definido, og:image.
// Lê o images.json a cada build: o Buscador pode atualizá-lo sem mexer no index.html.
function heroPreload(): Plugin {
  return {
    name: 'hero-preload',
    transformIndexHtml() {
      if (!existsSync(IMAGES_JSON)) return []
      let hero: Entrada | undefined
      try {
        hero = (JSON.parse(readFileSync(IMAGES_JSON, 'utf8')) as Record<string, Entrada>)['hero-1']
      } catch {
        return []
      }
      const src = hero?.src?.trim()
      if (!hero || !src) return []
      const tags: HtmlTagDescriptor[] = [
        {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'image',
            href: attr(src),
            fetchpriority: 'high',
            ...(hero.srcset?.trim() ? { imagesrcset: attr(hero.srcset), imagesizes: attr(hero.sizes ?? '100vw') } : {}),
          },
          injectTo: 'head',
        },
      ]
      const site = process.env.SITE_URL?.replace(/\/+$/, '')
      if (site && /^https:\/\//.test(site)) {
        tags.push({
          tag: 'meta',
          attrs: { property: 'og:image', content: attr(`${site}/images/og-hero-1.jpg`) },
          injectTo: 'head',
        })
      }
      return tags
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), heroPreload()],
  server: {
    proxy: {
      // Em dev, o formulário fala com o servidor Express (npm start em outro terminal).
      '/api': 'http://localhost:3000',
    },
  },
})
