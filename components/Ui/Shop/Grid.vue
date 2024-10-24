<template>
    <div class="w-grid-product">
        <div class="label">
            <p>shop - tshirts</p>
        </div>
        <div class="grid">
            <div class="products">
                <draggable
                    :list="productVariantItems"
                    :group="{ name: 'products', pull: 'clone', put: true }"
                    class="draggable"
                    item-key="id"
                >
                    <template #item="{ element, index }">
                        <UiShopGridProduct :product="element" />
                    </template>
                </draggable>
            </div>
            <div class="ruler">
                <div v-for="i in 135"></div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import draggable from "vuedraggable";
import { useCartStore } from "~/store/cartStore";
import type { ProductVariantWithImage } from "~/types/cartTypes";

const cartStore = useCartStore();

const productVariantItems = computed<ProductVariantWithImage[]>(() => {
    if (!cartStore.products) return [];

    // bad DB architecture, should have had images linked to variant instead of product
    return cartStore.products
        .map((product) =>
            product.variants.map(
                (variant): ProductVariantWithImage => ({
                    ...variant,
                    productId: product.id,
                    productTitle: product.title,
                    imageUrl: product.images[0].url,
                })
            )
        )
        .flat();
});

onMounted(
    async () =>
        await Promise.all([cartStore.fetchProducts(), cartStore.fetchCart()])
);
</script>
