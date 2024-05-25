// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    devtools: { enabled: true },
    css: ["~/assets/css/main.css"],

    postcss: {
        plugins: {
            tailwindcss: {},
            autoprefixer: {},
        },
    },

    modules: ["nuxt-auth-sanctum"],

    sanctum: {
        baseUrl: "http://localhost:80",
        logLevel: 5,

        redirect: {
            onAuthOnly: '/login',
            onLogout: '/login',
        },
        globalMiddleware: {
            enabled: true,
        },
    },

    
});
