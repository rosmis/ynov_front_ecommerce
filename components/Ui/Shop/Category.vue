<script lang="ts" setup>
import type { ProductCategory } from "~/types/cartTypes";

defineProps<{
    category: ProductCategory;
}>();
</script>

<template>
    <div
        class="relative w-[40px] p-1 flex gradient-border items-center justify-center h-[40px]"
    >
        <img
            :src="category.iconPath"
            :alt="category.title"
            class="object-scale-down w-full h-full"
        />
    </div>
</template>

<style lang="scss">
$gradientBorder: linear-gradient(180deg, #c7c7c9ad 0%, #d8d8d8c1 86%);

.gradient-border {
    $border: 5px;
    color: #fff;
    background: #000;
    background-clip: padding-box;
    border: solid $border transparent;
    border-top-left-radius: 5px;
    background-color: black;

    &:before {
        content: "";
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        z-index: -1;
        margin: -$border; /* !importanté */
        border-radius: inherit; /* !importanté */
        background: linear-gradient(to right, red, orange);
    }
}
</style>
