<script lang="ts" setup>
import type { ProductCategory } from "~/types/cartTypes";

defineProps<{
    category: ProductCategory;
}>();
</script>

<template>
    <div class="cat">
        <img :src="category.iconPath" :alt="category.title" />
    </div>
</template>
