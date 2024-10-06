<script lang="ts" setup>
import { useCartStore } from "~/store/cartStore";
import { useDeskStore } from "~/store/deskStore";
import type { ProductVariant } from "~/types/cartTypes";
import { DeskType } from "~/types/deskTypes";

const store = useCartStore();
const deskStore = useDeskStore();

const selectedVariant = ref<ProductVariant>();
const selectedQuantity = ref<number>();

const setProductItem = (variant: ProductVariant, quantity: number) => {
    if (!store.selectedProduct) return;

    store.addProductToCart(quantity, variant, store.selectedProduct.images[0]);
    deskStore.toggleModal(DeskType.ProductItem);
};
</script>

<template>
    <div v-if="store.selectedProduct" class="flex flex-col items-start gap-4">
        <div class="flex items-center gap-4">
            <div
                v-for="variant in store.selectedProduct.variants"
                class="size-4"
                @click="selectedVariant = variant"
            >
                <span>{{ variant.title }}</span>
            </div>
        </div>

        <select v-model="selectedQuantity">
            <option :value="undefined">Selectionner une quantité</option>
            <option :value="1">1</option>
            <option :value="2">2</option>
            <option :value="2">3</option>
        </select>

        <button
            v-if="selectedVariant && selectedQuantity"
            @click="setProductItem(selectedVariant, selectedQuantity)"
        >
            Ajouter au panier
        </button>

        <pre>
            {{ selectedVariant }}
            {{ selectedQuantity }}
        </pre>
    </div>
</template>
