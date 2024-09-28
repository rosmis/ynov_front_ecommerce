<template>
    <div class="w-grid">
        <div class="label">
            <p>basket</p>
        </div>
        <div class="grid">
            <div class="products">
                <draggable
                    v-model="productItems2"
                    class="draggable"
                    item-key="id"
                    :group="{ name: 'products', put: true }"
                >
                    <template #item="{ element, index }">
                        <div class="product" :key="index">
                            <span>{{ element.id }}</span>
                        </div>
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

const productItems2 = ref([
    {
        id: 4,
        name: "Tshirt 4",
    },
    {
        id: 5,
        name: "Tshirt 5",
    },
    {
        id: 6,
        name: "Tshirt 6",
    },
]);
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

        .product {
            width: 150px;
            height: 150px;
            background-color: red;
            border: 1px solid black;
        }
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
