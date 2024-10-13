<template>
    <div class="w-grid-cart">
        <div class="label">
            <p>basket</p>
        </div>
        <div class="grid">
            <div class="products">
                <draggable
                    v-if="cartStore.activeCart"
                    :list="cartStore.activeCart.items"
                    class="draggable"
                    item-key="id"
                    :group="{ name: 'products', put: true }"
                    @change="setCart"
                >
                    <template #item="{ element, index }">
                        <UiShopGridProduct :product="element" />
                    </template>
                </draggable>
            </div>

            <div class="ruler">
                <div v-for="i in 63"></div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import draggable from "vuedraggable";
import { useCartStore } from "~/store/cartStore";
import { useDeskStore } from "~/store/deskStore";
import { useModalStore } from "~/store/modalStore";
import {
    DragState,
    type CartItem,
    type DragEvent,
    type Product,
} from "~/types/cartTypes";
import { DeskType } from "~/types/deskTypes";

const cartStore = useCartStore();
const deskStore = useDeskStore();
const modalStore = useModalStore();

const setCart = async (event: DragEvent) => {
    switch (Object.keys(event)[0]) {
        case DragState.Added:
            if (!event[DragState.Added]) return;
            const selectedProduct = event[DragState.Added].element as Product;

            cartStore.selectedProduct = selectedProduct;
            modalStore.toggleModal(DeskType.ProductItem);
            break;
        case DragState.Removed:
            if (!event[DragState.Removed]) return;

            await cartStore.removeItemFromCart(
                event[DragState.Removed].element as CartItem
            );
            break;
    }
};
</script>