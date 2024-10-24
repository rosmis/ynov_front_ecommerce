<template>
    <div class="product">
        <div class="border"></div>

        <div v-if="product" class="content">
            <template v-if="useIsProductVariantType(product)">
                <img :src="product.imageUrl" class="w-1/2" />
                <span>{{ product.title }}</span>
            </template>

            <template v-else-if="useIsCartItemType(product)">
                <img :src="product.imageUrl" class="w-1/2" />
                <span>{{ product.quantity }}</span>
                <span>{{ product.variant.title }}</span>
            </template>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useIsCartItemType } from "~/composables/utils/useDetermineIsCartItemType";
import { useIsProductVariantType } from "~/composables/utils/useDetermineIsProductVariantType";
import type { CartItem, ProductVariantWithImage } from "~/types/cartTypes";

defineProps<{
    product?: ProductVariantWithImage | CartItem;
}>();
</script>
