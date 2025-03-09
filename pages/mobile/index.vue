<template>
    <div class="mobile">
        <div class="head">
            <NuxtLink to="/mobile">
                <p>scarpackage<br />offical_supply</p>
            </NuxtLink>
        </div>

        <UiWebglCanvas />

        <div class="product_wrapper">
            <template v-for="product in cartStore.products" :key="product.id">
                <NuxtLink
                    :to="{
                        name: 'mobile-id',
                        params: { id: product.id },
                    }"
                    class="product"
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
    </div>
</template>

<script lang="ts" setup>
import { useCartStore } from "~/store/cartStore";

const cartStore = useCartStore();

onMounted(() => {
    if (cartStore.products.length) return;

    cartStore.fetchProducts();
});
</script>
