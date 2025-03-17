<template>
    <canvas ref="GL"></canvas>
</template>
<script lang="ts" setup>
import { useWebGLStore } from "~/store/webglStore";

const store = useWebGLStore();

onMounted(store.loadCoin);

onUnmounted(store.$reset);
</script>
