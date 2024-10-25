<script lang="ts" setup>
import { productCategories } from "~/types/cartTypes";
</script>

<template>
    <div class="catW">
        <UiShopCategory
            v-for="(category, index) in productCategories"
            :category="category"
            :isActive="index === 0"
        />
    </div>
</template>
