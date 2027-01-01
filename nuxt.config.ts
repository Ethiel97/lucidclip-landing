// https://nuxt.com/docs/api/configuration/nuxt-config
import {defineNuxtConfig} from 'nuxt/config'

export default defineNuxtConfig({
  imports: {
    dirs: [
      '~/composables/'
    ]
  },
  ogImage: {
    zeroRuntime: true,
  },
  nitro: {
    prerender: {
      autoSubfolderIndex: false,
      crawlLinks: true,
      routes: ['/']
    }
  },
  site: {
    url: 'https://lucidclip.app',
    name: 'LucidClip',
    description: 'LucidClip is a native clipboard manager designed for developers and power users who care about privacy, speed, and reliability.',
  },
  app: {
    head: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      htmlAttrs: {lang: 'en'},
      meta: [{name: 'theme-color', content: '#160f45'}],
      link: [
        {rel: 'preload', href: '/fonts/manrope-latin.woff2', as: 'font', type: 'font/woff2', crossorigin: ''},
        {rel: 'icon', href: '/favicon.ico', sizes: '48x48'},
        {rel: 'icon', href: '/icon-192.png', type: 'image/png', sizes: '192x192'},
        {rel: 'apple-touch-icon', href: '/apple-touch-icon.png'}
      ],
      // The LinkedIn script itself is loaded by plugins/linkedin.client.ts.
      noscript: [
        {
          innerHTML: '<img height="1" width="1" style="display:none;" alt="" src="https://px.ads.linkedin.com/collect/?pid=8735226&fmt=gif" />'
        }
      ]
    },
  },
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxtjs/seo',
    '@polar-sh/nuxt',
    '@nuxtjs/supabase'
  ],

  components: {
    dirs: [
      {path: '~/components', pathPrefix: false},
      {path: '~/sections', pathPrefix: false}
    ]
  },

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  ui: {
    colorMode: false,
    fonts: false, // Manrope is served by the site itself, see main.css
    experimental: {componentDetection: true} // only ship the styles of the components we use
  },

  icon: {
    mode: 'svg',
    clientBundle: {scan: true} // icons travel with the page, without a request each
  },

  // Every page writes its own title; the automatic one would replace the title of the error page.
  seo: {fallbackTitle: false},

  schemaOrg: {
    reactive: false // written at build time, no code in the browser
  },

  supabase: {
    url: process.env.SUPABASE_URL,
    key: process.env.SUPABASE_PUBLISHABLE_KEY,
    redirect: false,
    secretKey: process.env.SUPABASE_SECRET_KEY
  },

  routeRules: {
    '/': {prerender: true}
  },

  hooks: {
    // Supabase is only used by the checkout API. Its browser client would add weight to every page.
    'app:resolve'(app) {
      app.plugins = app.plugins.filter(plugin => !plugin.src.includes('@nuxtjs/supabase'))
    }
  },

  runtimeConfig: {
    polarAccessToken: process.env.POLAR_ACCESS_TOKEN,
    polarServer: process.env.POLAR_SERVER || 'sandbox',
    polarCheckoutSuccessUrl: process.env.POLAR_SUCCESS_URL,
    polarReturnUrl: process.env.POLAR_RETURN_URL,
    polarWebhookSecret: process.env.POLAR_WEBHOOK_SECRET,
    lifetimeProductId: process.env.LIFETIME_PRODUCT_ID,
  },

  compatibilityDate: '2025-01-15',

  vite: {
    server: {
      allowedHosts: [
        '.ngrok-free.app',
        'lucidclip.app'
      ],
    },
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
