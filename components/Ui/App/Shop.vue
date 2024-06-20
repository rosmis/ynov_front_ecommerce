<template>
    <div class="flex justify-between w-full">
        <div
            v-if="products && products.length"
            class="flex flex-1 flex-col items-center"
        >
            <template v-for="(product, index) in products" :key="index">
                <div class="flex flex-col items-center">
                    <img
                        :src="product.images[0].url"
                        alt=""
                        class="w-32 h-32"
                    />
                    <p>{{ product.title }}</p>
                    <button @click="createCart">Add to cart</button>
                </div>
            </template>
        </div>

        <div class="flex flex-1 flex-col items-center">
            <h1>PANIER</h1>
            <pre>
                {{ activeCart }}
            </pre>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useCartStore } from "~/store/cartStore";

const { fetchProducts, fetchCart, createCart } = useCartStore();
const { products, activeCart } = storeToRefs(useCartStore());

onMounted(() => {
    fetchProducts();
    fetchCart();
});
</script>
