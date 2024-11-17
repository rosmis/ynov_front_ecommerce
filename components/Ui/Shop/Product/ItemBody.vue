<script lang="ts" setup>
import { useNotification } from "~/composables/utils/useNotification";
import { useCartStore } from "~/store/cartStore";
import { useModalStore } from "~/store/modalStore";
import type { ProductVariant } from "~/types/cartTypes";
import { DeskType, type AppModalMeta } from "~/types/deskTypes";
import { NotificationType } from "~/types/notificationType";

const props = defineProps<{
    modalMeta: AppModalMeta;
}>();

const store = useCartStore();
const modalStore = useModalStore();

const selectedVariantId = ref<number | undefined>(
    props.modalMeta.productVariantId
);
const selectedProductVariant = computed<ProductVariant | undefined>(() => {
    if (!store.selectedProduct) return;

    return store.selectedProduct.variants.find(
        (variant) => variant.id === selectedVariantId.value
    );
});
const selectedQuantity = ref<number | undefined>(
    props.modalMeta.selectedQuantity ?? 1
);

const setProductItem = (variantId: number, quantity: number) => {
    if (!store.selectedProduct) return;

    store.addProductToCart(
        quantity,
        variantId,
        store.selectedProduct.images[0]
    );
    modalStore.toggleModal(DeskType.ProductItem);

    useNotification({
        message: `${store.selectedProduct.title} added to cart`,
        type: NotificationType.Success,
        image: store.selectedProduct.images[0].url,
    });
};
</script>

<template>
    <div v-if="store.selectedProduct" class="desc_product_wrapper">
        <div class="info">
            <div>
                <span class="price"
                    >{{ selectedProductVariant?.price }}EUR</span
                >
            </div>
            <div>
                <span>{{ store.selectedProduct.title }}</span>
            </div>
            <div>
                <span v-html="store.selectedProduct.description"> </span>
            </div>
        </div>
        <div class="action">
            <div class="btn_wrapper">
                <div class="variant_wrapper">
                    <UiShopProductItemVariant
                        v-for="variant in store.selectedProduct.variants"
                        :variant="variant"
                        :selectedVariantId="selectedVariantId"
                        :key="variant.id"
                        @variant="selectedVariantId = $event"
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
                    '--disable': !selectedVariantId || !selectedQuantity,
                }"
                :disabled="!selectedVariantId && !selectedQuantity"
                @click.stop="
                    setProductItem(selectedVariantId!, selectedQuantity!)
                "
            >
                {{ modalMeta.selectedQuantity ? "Update" : "Add to cart" }}
            </button>
        </div>
    </div>
</template>
