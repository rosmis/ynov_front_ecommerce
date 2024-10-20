<template>
    <div class="w-grid-product">
        <div class="label">
            <p>shop - tshirts</p>
        </div>
        <div class="grid">
            <div class="products">
                <draggable
                    :list="cartStore.products"
                    :group="{ name: 'products', pull: 'clone', put: true }"
                    class="draggable"
                    item-key="id"
                    @change="cartStore.fetchProducts"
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
import { useCartStore } from "~/store/cartStore";

const cartStore = useCartStore();

onMounted(
    async () =>
        await Promise.all([cartStore.fetchProducts(), cartStore.fetchCart()])
);
</script>
