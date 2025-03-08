// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ["~/assets/scss/index.scss"],

  postcss: {
      plugins: {
          tailwindcss: {},
          autoprefixer: {},
      },
  },

  modules: ["nuxt-auth-sanctum", "@pinia/nuxt"],

  sanctum: {
      baseUrl: process.env.VITE_BACKEND_URL || "http://localhost:80",

      redirect: {
          onAuthOnly: "/login",
          onLogout: "/login",
      },
      globalMiddleware: {
          enabled: false,
      },
  },

  runtimeConfig: {
      public: {
          apiBase: process.env.VITE_BACKEND_URL || "http://localhost:80",
          appEnv: process.env.VITE_APP_ENV || "development",
      },
  },

  compatibilityDate: "2024-09-29",
});