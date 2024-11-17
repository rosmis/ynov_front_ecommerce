<template>
    <div class="w-grid-product">
        <div class="label">
            <p>shop - {{ cartStore.selectedCategory ?? 'all' }}</p>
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
import { useIsProductVariantType } from "~/composables/utils/useIsProductVariantType";
import { useCartStore } from "~/store/cartStore";
import type { CartItem, ProductVariantWithImage } from "~/types/cartTypes";

const cartStore = useCartStore();

onMounted(
    async () =>
        await Promise.all([cartStore.fetchProducts(), cartStore.fetchCart()])
);

const productVariantItems = computed<ProductVariantWithImage[]>(() => {
    if (!cartStore.products) return [];

    // bad DB architecture, should have had images linked to variant instead of product
    const mappedProductVariants = cartStore.products
        .filter((product) => {
            if (!cartStore.selectedCategory) return true;

            return product.type === cartStore.selectedCategory;
        })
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

    // filter the product variant that are already in the cart
    return mappedProductVariants.filter(
        (productVariant) =>
            !cartStore.activeCart?.items.some(
                // item could be both type because when item is first added to cart wrapper, it is of type ProductVariantWithImage
                (item: CartItem | ProductVariantWithImage) =>
                    checkCartItemType(item, productVariant)
            )
    );
});

const checkCartItemType = (
    item: CartItem | ProductVariantWithImage,
    productVariant: ProductVariantWithImage
): boolean => {
    if (useIsProductVariantType(item)) {
        return item.id === productVariant.id;
    }

    return item.variant.id === productVariant.id;
};
</script>
