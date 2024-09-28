<template>
    <div class="w-grid">
        <div class="label">
            <p>shop - tshirts</p>
        </div>
        <div class="grid">
            <div class="products">
                <draggable
                    v-model="productItems"
                    :group="{ name: 'products', put: true }"
                    class="draggable"
                    tag="transition-group"
                    :component-data="{ name: 'fade' }"
                    item-key="id"
                >
                    <template #item="{ element, index }">
                        <div class="product" :key="index">
                            <span>{{ element.id }}</span>
                        </div>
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

const productItems = ref([
    {
        id: 1,
        name: "Tshirt 1",
    },
    {
        id: 2,
        name: "Tshirt 2",
    },
    {
        id: 3,
        name: "Tshirt 3",
    },
]);
</script>

<style lang="scss">
.products {
    z-index: 1;
    .draggable {
        width: 750px;
        height: 450px;
        display: flex;
        flex-wrap: wrap;
        align-content: flex-start;

        .product {
            width: 150px;
            height: 150px;
            background-color: red;
            border: 1px solid black;
        }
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
