<script setup>
useHead({
    htmlAttrs: {
        lang: "en"
    },
    title: "SCARPACKAGE™ official website",
    meta: [
        { charset: "utf-8" },
        { name: "description", content: "Scarpackage provides the pioneers of tomorrow with the essential resources to reshape the world and reinvent its codes." },
        { name: "keywords", content: "SPK, web, technologie, shop" },
        { name: "viewport", content: "width=device-width, initial-scale=1.0" },
        { name: "robots", content: "index, follow" },
        { name: 'googlebot', content: 'max-snippet:0' },
        { property: "og:title", content: "SCARPACKAGE™ official website" },
        { property: "og:description", content: "Scarpackage provides the pioneers of tomorrow with the essential resources to reshape the world and reinvent its codes." },
        { property: "og:image", content: "/img/wallpaper-login.jpg" },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://scarpackage.com/" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "SCARPACKAGE™ official website" },
        { name: "twitter:description", content: "Scarpackage provides the pioneers of tomorrow with the essential resources to reshape the world and reinvent its codes." },
        { name: "twitter:image", content: "/img/wallpaper-login.jpg" },
    ],
    link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "icon", type: "image/png", href: "/favicon.png" },
        { rel: "apple-touch-icon", href: "/favicon.png" }
    ]
});
</script>

<template>
    <NuxtLayout :name="$device.isMobile ? 'mobile' : 'default'">
        <NuxtPage />
    </NuxtLayout>
</template>
