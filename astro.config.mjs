// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import giottiCms from '@giotti/cms';

// https://astro.build/config
export default defineConfig({
  site: 'https://drbettinger.vercel.app',
  // Les pages publiques restent prérendues (HTML statique, sans JavaScript ajouté) ; seules les
  // routes du CMS (/admin, /auth/*, /api/cms/*) tournent en fonctions Vercel.
  adapter: vercel(),
  integrations: [
    sitemap({
      filter: (page) => !/\/(admin|auth|api)(\/|$)/.test(new URL(page).pathname),
    }),
    giottiCms({
      blocks: './src/cms/blocks.ts',
      data: './src/cms/data.ts',
      layout: './src/layouts/Canvas.astro',
      frame: './src/cms/frame/Frame.tsx',
      editorStyles: './src/cms/editor.css',
      pages: {
        accueil: { label: 'Accueil', file: 'src/content/pages/accueil.json', url: '/' },
        medecin: { label: 'Le médecin', file: 'src/content/pages/medecin.json', url: '/le-medecin' },
        examens: { label: 'Examens & actes', file: 'src/content/pages/examens.json', url: '/pathologies' },
        examen: {
          label: "Fiche d'examen",
          file: 'src/content/pages/examen.json',
          url: '/pathologies/[slug]',
          entries: { data: 'examens', list: 'list', key: 'slug', label: 'navTitle' },
        },
        tarifs: { label: 'Tarifs', file: 'src/content/pages/tarifs.json', url: '/tarifs' },
        actualites: { label: 'Actualités', file: 'src/content/pages/actualites.json', url: '/actualites' },
        article: {
          label: 'Article',
          file: 'src/content/pages/article.json',
          url: '/actualites/[slug]',
          entries: { data: 'articles', list: 'list', key: 'slug', label: 'title' },
        },
        contact: { label: 'Contact', file: 'src/content/pages/contact.json', url: '/contact' },
        'mentions-legales': { label: 'Mentions légales', file: 'src/content/pages/mentions-legales.json', url: '/mentions-legales' },
        confidentialite: { label: 'Politique de confidentialité', file: 'src/content/pages/confidentialite.json', url: '/politique-confidentialite' },
        introuvable: { label: 'Page introuvable', file: 'src/content/pages/404.json', url: '/404' },
      },
    }),
  ],
  // CSS et scripts toujours servis en fichiers externes (jamais inlinés dans le HTML) : la
  // Content-Security-Policy de vercel.json peut ainsi se passer de 'unsafe-inline'.
  build: {
    inlineStylesheets: 'never'
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      assetsInlineLimit: 0
    }
  }
});
