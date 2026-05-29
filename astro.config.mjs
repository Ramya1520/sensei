// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import node from '@astrojs/node';
import keystatic from '@keystatic/astro';
import markdoc from '@astrojs/markdoc';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://sensei.systems',
  output: 'server',
  trailingSlash: 'never',
  build: {
    format: 'file',
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  integrations: [
    react(),
    keystatic(),
    markdoc(),
    sitemap({
      filter: (page) => !page.includes('/keystatic'),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      serialize: (item) => {
        // Higher priority for root pages
        if (item.url === 'https://sensei.systems/') {
          return { ...item, priority: 1.0, changefreq: 'daily' };
        }
        return item;
      },
    }),
  ],
  adapter: node({
    mode: 'standalone'
  }),
  vite: {
    plugins: [tailwindcss()],
    build: {
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            // Reduce React bundle size by separating vendor chunks
            if (id.includes('node_modules/react')) return 'react';
            if (id.includes('node_modules/framer-motion')) return 'framer-motion';
            if (id.includes('node_modules/lenis')) return 'lenis';
            if (id.includes('node_modules')) return 'vendor';
          },
        },
      },
    },
  },
});