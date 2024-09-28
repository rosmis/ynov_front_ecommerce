<template>
    <UiShopWrapper />
</template>

<script lang="ts" setup>
import { useCartStore } from "~/store/cartStore";

const store = useCartStore();

onMounted(() => Promise.all([store.fetchProducts(), store.fetchCart()]));
</script>
