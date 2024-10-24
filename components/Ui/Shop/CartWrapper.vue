<template>
    <div class="w-grid-cart">
        <div class="label">
            <p>basket</p>
        </div>
        <div class="grid">
            <div class="products">
                <draggable
                    :list="cartStore.activeCart?.items ?? []"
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
import { useModalStore } from "~/store/modalStore";
import {
    DragState,
    type CartItem,
    type DragEvent,
    type ProductVariantWithImage,
} from "~/types/cartTypes";
import { appModalMapTypes, DeskType } from "~/types/deskTypes";

const cartStore = useCartStore();
const modalStore = useModalStore();

const setCart = async (event: DragEvent) => {
    switch (Object.keys(event)[0]) {
        case DragState.Added:
            if (!event[DragState.Added]) return;
            const selectedProductVariant = event[DragState.Added]
                .element as ProductVariantWithImage;

            //TODO - remove this line after fixing the closing of the modal product item
            // splice the last item from the cartStore.activeCart.items
            // vue draggable next persists the dragged item when it's added...
            // cartStore.activeCart?.items.splice(
            //     cartStore.activeCart.items.length - 1,
            //     1
            // );
            cartStore.selectedProductId = selectedProductVariant.productId;

            // open product item modal
            const modalTypeMeta = appModalMapTypes.get(DeskType.ProductItem)!;
            modalStore.toggleModal(DeskType.ProductItem, {
                ...modalTypeMeta,
                label: selectedProductVariant.productTitle,
                productVariantId: selectedProductVariant.id,
            });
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
