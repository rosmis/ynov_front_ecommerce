<template>
    <img
        v-if="!store.isCoinRendered && isDesktop"
        src="/img/wallpaper-login.avif"
        alt="wallpaper_spk"
    />
    <canvas ref="GL"></canvas>
</template>
<script lang="ts" setup>
import { useWebGLStore } from "~/store/webglStore";

const store = useWebGLStore();
const { isDesktop } = useDevice();

onMounted(store.loadCoin);

onUnmounted(store.$reset);
</script>
