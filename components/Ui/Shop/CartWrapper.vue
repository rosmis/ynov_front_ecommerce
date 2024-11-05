<template>
    <div class="w-grid-cart">
        <div class="label">
            <p>basket</p>
        </div>
        <div class="grid">
            <div class="products">
                <draggable
                    :list="
                        cartStore.activeCart?.items ??
                        cartStore.temporaryCartItems
                    "
                    class="draggable"
                    item-key="id"
                    :group="{ name: 'products', put: canCartItemBeAdded }"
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
import { useIsProductVariantType } from "~/composables/utils/useIsProductVariantType";
import { useNotification } from "~/composables/utils/useNotification";
import { useCartStore } from "~/store/cartStore";
import { useModalStore } from "~/store/modalStore";
import {
    DragState,
    type CartItem,
    type DragEvent,
    type ProductVariantWithImage,
} from "~/types/cartTypes";
import { appModalMapTypes, DeskType } from "~/types/deskTypes";
import { NotificationType } from "~/types/notificationType";

const cartStore = useCartStore();
const modalStore = useModalStore();

// Other cart items can't be added if a temporary one is in the cart
const canCartItemBeAdded = computed(() => {
    return !cartStore.activeCart?.items.some((item) =>
        useIsProductVariantType(item)
    );
});

const setCart = async (event: DragEvent) => {
    switch (Object.keys(event)[0]) {
        case DragState.Added:
            if (!event[DragState.Added]) return;
            const selectedProductVariant = event[DragState.Added]
                .element as ProductVariantWithImage;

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
            const cartItem = event[DragState.Removed].element as CartItem;

            await cartStore.removeItemFromCart(cartItem);

            useNotification({
                message: "Variant removed from cart",
                type: NotificationType.Success,
                image: cartItem.imageUrl,
            });
            break;
    }
};
</script>
