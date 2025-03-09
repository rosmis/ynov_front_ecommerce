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

    modules: ["nuxt-auth-sanctum", "@pinia/nuxt", "@nuxtjs/device"],

    sanctum: {
        baseUrl: process.env.VITE_BACKEND_URL || "http://localhost:80",
    },

    runtimeConfig: {
        public: {
            apiBase: process.env.VITE_BACKEND_URL || "http://localhost:80",
            appEnv: process.env.VITE_APP_ENV || "development",
        },
    },

    compatibilityDate: "2024-09-29",
});
