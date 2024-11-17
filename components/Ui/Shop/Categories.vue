<script lang="ts" setup>
import { productCategories } from '~/types/cartTypes';
</script>

<template>
    <div class="catW">
        <UiShopCategory
            v-for="category in productCategories"
            :key="category.title"
            :category="category"
        />
    </div>
</template>
