<template>
    <div class="product">
        <div class="border"></div>

        <div v-if="product" class="content">
            <template v-if="isProductType(product) && product.images?.length">
                <img :src="product.images[0].url" class="w-1/2" />
                <pre>
                    {{ product.id }}
                </pre>
            </template>

            <template v-else-if="isCartItemType(product)">
                <img :src="product.variant.image.url" class="w-1/2" />
                <pre>
                    {{ product.variant.id }} 
                </pre>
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
    !Array.isArray((product as CartItem).variant.image);
</script>
<style lang="scss">
.product {
    position: relative;
    width: 150px;
    height: 150px;
    background: none;
    box-sizing: border-box;
    top: 0;
    left: 0;
    cursor: grab;
    z-index: 1;

    .content {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
    }

    .border {
        position: absolute;
        top: 2px;
        left: 2px;
        width: calc(100% - 2px);
        height: calc(100% - 2px);
        border: 2px solid transparent;
        background: #000000;
        background-clip: padding-box;
        pointer-events: none;
        display: flex;
        box-sizing: border-box;
        &:before {
            content: "";
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            left: 0;
            z-index: -1;
            margin: -2px;
            background: linear-gradient(
                90deg,
                rgba(26, 0, 0, 1) 0%,
                rgba(102, 0, 0, 1) 50%,
                rgba(26, 0, 0, 1) 100%
            );
        }
    }
}
</style>
