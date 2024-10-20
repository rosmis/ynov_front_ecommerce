<script lang="ts" setup>
import { useCartStore } from "~/store/cartStore";
import { useDeskStore } from "~/store/deskStore";
import { useModalStore } from "~/store/modalStore";
import type { ProductVariant } from "~/types/cartTypes";
import { DeskType } from "~/types/deskTypes";

const store = useCartStore();
const deskStore = useDeskStore();
const modalStore = useModalStore();

const selectedVariant = ref<ProductVariant>();
const selectedQuantity = ref<number>();

const setProductItem = (variant: ProductVariant, quantity: number) => {
    if (!store.selectedProduct) return;

    store.addProductToCart(quantity, variant, store.selectedProduct.images[0]);
    modalStore.toggleModal(DeskType.ProductItem);
};
</script>

<template>
    <div v-if="store.selectedProduct" class="desc_product_wrapper">
        <div class="info">
            <div>
                <span>{{ store.selectedProduct.title }}</span>
            </div>
            <div>
                <!-- <span
                    >/Danger rapprochÃ© anniversary shirt 100% coton produced in
                    France
                </span> -->
                <span v-html="store.selectedProduct.description"> </span>
            </div>
        </div>
        <div class="action">
            <pre>
                {{ !selectedVariant && !selectedQuantity }}
            </pre>
            <div class="btn_wrapper">
                <div class="variant_wrapper">
                    <UiShopProductItemVariant
                        v-for="variant in store.selectedProduct.variants"
                        :variant="variant"
                        :selectedVariant="selectedVariant"
                        :key="variant.id"
                        @variant="selectedVariant = $event"
                    />
                </div>
                <div class="select-container">
                    <select class="button-select" v-model="selectedQuantity">
                        <option :value="undefined">0</option>
                        <option :value="1">1</option>
                        <option :value="2">2</option>
                        <option :value="2">3</option>
                    </select>
                </div>
            </div>

            <button
                class="button-primary"
                :class="{
                    '--disable': !selectedVariant || !selectedQuantity,
                }"
                :disabled="!selectedVariant && !selectedQuantity"
                @click="setProductItem(selectedVariant!, selectedQuantity!)"
            >
                Ajouter au panier
            </button>
        </div>
    </div>
</template>
