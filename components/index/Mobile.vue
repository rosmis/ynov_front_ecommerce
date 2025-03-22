<template>
    <UiOsMobileWaitingScreen
        v-if="isBeforeMarch22"
        @timer:finished="
            isBeforeMarch22 = false;
            cartStore.fetchProducts();
        "
    />

    <div v-else class="product_wrapper">
        <template v-for="product in cartStore.products" :key="product.id">
            <NuxtLink
                :to="{
                    name: 'products-id',
                    params: { id: product.id },
                }"
                class="product --disable"
            >
                <div class="border"></div>
                <div class="content">
                    <p>/ {{ product.title }}</p>
                    <img :src="product.images[0].url" />
                    <p>/ {{ product.variants[0].price }} EUR</p>
                </div>
            </NuxtLink>
        </template>
    </div>
</template>

<script lang="ts" setup>
import { useCartStore } from "~/store/cartStore";

const cartStore = useCartStore();

onMounted(() => {
    if (cartStore.products.length || isBeforeMarch22.value) return;

    cartStore.fetchProducts();
});

const isBeforeMarch22 = ref(
    new Date() < new Date(new Date().getFullYear(), 2, 22, 23, 59, 59)
);
</script>
