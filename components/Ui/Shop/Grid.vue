<template>
    <div class="w-grid">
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

<style lang="scss">
.products {
    z-index: 1;
    .draggable {
        width: 750px;
        height: 450px;
        display: flex;
        gap: 1px;
        flex-wrap: wrap;
        align-content: flex-start;
    }
}
.label {
    padding: 7px;
    border: 1px solid white;
}
.grid {
    position: relative;
    width: 750px;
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
