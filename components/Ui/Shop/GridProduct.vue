<template>
    <div class="product">
        <div class="border"></div>

        <div v-if="product" class="content">
            <template v-if="isProductVariantType(product)">
                <img :src="product.imageUrl" class="w-1/2" />
                <span>{{ product.title }}</span>
            </template>

            <template v-else-if="isCartItemType(product)">
                <img :src="product.imageUrl" class="w-1/2" />
            </template>
        </div>
    </div>
</template>

<script setup lang="ts">
import type {
    CartItem,
    ProductVariantWithImage,
} from "~/types/cartTypes";

defineProps<{
    product?: ProductVariantWithImage | CartItem;
}>();

const isProductVariantType = (
    product: ProductVariantWithImage | CartItem
): product is ProductVariantWithImage =>
    (product as ProductVariantWithImage).price !== undefined;

const isCartItemType = (
    product: ProductVariantWithImage | CartItem
): product is CartItem => !Array.isArray((product as CartItem).imageUrl);
</script>
