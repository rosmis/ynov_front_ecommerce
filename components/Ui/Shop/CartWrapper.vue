<template>
    <div class="w-grid">
        <div class="label">
            <p>basket</p>
        </div>
        <div class="grid">
            <div class="products">
                <draggable
                    v-if="cartStore.activeCart"
                    v-model="cartStore.activeCart.items"
                    class="draggable"
                    item-key="id"
                    :group="{ name: 'products' }"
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
import {
    DragState,
    type CartItem,
    type DragEvent,
    type Product,
} from "~/types/cartTypes";
import { DeskType } from "~/types/deskTypes";

const cartStore = useCartStore();
const deskStore = useDeskStore();

const setCart = async (event: DragEvent) => {
    switch (Object.keys(event)[0]) {
        case DragState.Added:
            if (!event[DragState.Added]) return;
            const selectedProduct = event[DragState.Added].element as Product;

            deskStore.toggleModal(DeskType.ProductItem);
            cartStore.selectedProduct = selectedProduct;

            // await cartStore.addProductToCart(
            //     event[DragState.Added].element as Product
            // );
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

<style scoped lang="scss">
.label {
    padding: 7px;
    border: 1px solid white;
}

.products {
    z-index: 1;
    .draggable {
        width: 350px;
        height: 450px;
        display: flex;
        flex-wrap: wrap;
        align-content: flex-start;
    }
}
.grid {
    position: relative;
    width: 350px;
    height: 450px;
    user-select: none;
    .ruler {
        position: absolute;
        top: 0;
        left: 0;
        display: flex;
        flex-wrap: wrap;
        pointer-events: none;
        width: 100%;
        height: 100%;
        div {
            position: relative;
            height: 50px;
            width: 50px;
            &:before {
                content: "";
                position: absolute;
                top: 2px;
                left: 2px;
                width: calc(100% - 2px);
                height: calc(100% - 2px); // calc is hacking
                box-sizing: border-box;
                background: linear-gradient(180deg, #0f0f0f 0%, #202020 100%);
            }

            &:hover:before {
                border: 3px dashed #888;
            }
        }
    }
}
</style>
