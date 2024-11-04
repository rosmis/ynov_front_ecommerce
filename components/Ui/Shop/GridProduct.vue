<template>
    <div
        class="product"
        @click.stop="handleVariantClick()"
        :class="{
            '--disable':
                useIsProductVariantType(product) &&
                product.quantityAvailable === 0,
        }"
    >
        <div class="border"></div>

        <div v-if="product" class="content">
            <template v-if="useIsProductVariantType(product)">
                <img :src="product.imageUrl" class="w-1/2" />
                <div class="info">
                    <span class="variant">{{ product.price }}€</span>
                    <span class="variant">{{ product.title }}</span>
                </div>
            </template>

            <template v-else-if="useIsCartItemType(product)">
                <img :src="product.imageUrl" class="w-1/2" />
                <div class="info">
                    <img
                        class="delete"
                        src="/img/trash-icon.svg"
                        @click.stop="cartStore.removeItemFromCart(product)"
                    />
                    <span class="variant">{{ product.variant.title }}</span>
                    <span class="qty">x{{ product.quantity }}</span>
                </div>
            </template>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useIsCartItemType } from "~/composables/utils/useIsCartItemType";
import { useIsProductVariantType } from "~/composables/utils/useIsProductVariantType";
import { useCartStore } from "~/store/cartStore";
import { useModalStore } from "~/store/modalStore";
import type { CartItem, ProductVariantWithImage } from "~/types/cartTypes";
import { appModalMapTypes, DeskType } from "~/types/deskTypes";

const props = defineProps<{
    product: ProductVariantWithImage | CartItem;
}>();

const modalStore = useModalStore();
const cartStore = useCartStore();
/**
 * Handle the click event on the product variant
 * Heavy logic but i didn't find a better way to handle this
 */
const handleVariantClick = (): void => {
    if (useIsProductVariantType(props.product)) {
        handleProductVariantDoubleClick(props.product);
    } else if (useIsCartItemType(props.product)) {
        handleCartItemDoubleClick(props.product);
    }
};

const handleProductVariantDoubleClick = (
    product: ProductVariantWithImage
): void => {
    cartStore.selectedProductId = product.productId;

    const modalTypeMeta = appModalMapTypes.get(DeskType.ProductItem)!;
    modalStore.toggleModal(DeskType.ProductItem, {
        ...modalTypeMeta,
        label: product.productTitle,
        productVariantId: product.id,
    });
};

const handleCartItemDoubleClick = (cartItem: CartItem): void => {
    const selectedProduct = cartStore.products.find(
        (product) =>
            product.variants.find(
                (variant) => cartItem.variant.id === variant.id
            )?.id === cartItem.variant.id
    );

    if (!selectedProduct) return;

    cartStore.selectedProductId = selectedProduct.id;

    const modalTypeMeta = appModalMapTypes.get(DeskType.ProductItem)!;
    modalStore.toggleModal(DeskType.ProductItem, {
        ...modalTypeMeta,
        label: selectedProduct.title,
        productVariantId: cartItem.variant.id,
        selectedQuantity: cartItem.quantity,
    });
};
</script>
