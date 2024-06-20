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
        baseUrl: "http://localhost:80",

        redirect: {
            onAuthOnly: "/login",
            onLogout: "/login",
        },
        globalMiddleware: {
            enabled: true,
        },
    },

    runtimeConfig: {
        public: {
            apiBase: process.env.API_BASE || "http://localhost:80",
        },
    },
});
