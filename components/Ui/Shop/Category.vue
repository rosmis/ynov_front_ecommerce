<script lang="ts" setup>
import type { ProductCategory } from "~/types/cartTypes";

defineProps<{
    category: ProductCategory;
    isActive: boolean;
}>();
</script>

<template>
    <div
        class="cat"
        :class="{
            '--disable': category.isLocked,
            '--active': isActive,
        }"
    >   
        <p>{{ category.title }}
            <span></span>
        </p>
        <img :src="category.iconPath" :alt="category.title" />
    </div>
</template>
