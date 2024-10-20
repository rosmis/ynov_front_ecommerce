<template>
    <div class="product">
        <div class="border"></div>

        <div v-if="product" class="content">
            <template v-if="isProductType(product) && product.images?.length">
                <img :src="product.images[0].url" class="w-1/2" />
            </template>

            <template v-else-if="isCartItemType(product)">
                <img :src="product.imageUrl" class="w-1/2" />
            </template>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { CartItem, Product } from "~/types/cartTypes";

defineProps<{
    product?: Product | CartItem;
}>();

const isProductType = (product: Product | CartItem): product is Product =>
    Array.isArray((product as Product).images);

const isCartItemType = (product: Product | CartItem): product is CartItem =>
    !Array.isArray((product as CartItem).imageUrl);
</script>
