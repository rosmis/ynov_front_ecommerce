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
    <div class="desc_product_wrapper">
        <div class="info">
            <div>
                <span>T shirt</span>
            </div>
            <div>
                <span>/Danger rapproché anniversary shirt 100% coton produced in France </span>
            </div>
        </div>
        <div class="action">
            <div class="btn_wrapper">
                <div class="variant_wrapper">
                    <button>S</button>
                    <button class="--active">M</button>
                    <button>L</button>
                    <button class="--disable">XL</button>
                </div>
                <select v-model="selectedQuantity">
                    <option :value="undefined">1</option>
                    <option :value="1">1</option>
                    <option :value="2">2</option>
                    <option :value="2">3</option>
                </select>
               

              
            </div>
            <button class="button-primary">
                Ajouter au panier
            </button>

            <pre>
                {{ selectedVariant }}
                {{ selectedQuantity }}
            </pre>
        </div>
    </div>
</template>
