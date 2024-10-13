<script lang="ts" setup>
import { productCategories } from "~/types/cartTypes";
</script>

<template>
    <div class="flex flex-col gap-1">
        <UiShopCategory
            v-for="category in productCategories"
            :category="category"
        />
    </div>
</template>
