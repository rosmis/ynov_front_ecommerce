<script lang="ts" setup>
import type { ProductVariant } from "~/types/cartTypes";

defineProps<{
    selectedVariant?: ProductVariant;
    variant: ProductVariant;
}>();
</script>

<template>
    <button
        class="product_item_variant"
        :class="{
            '--active': selectedVariant?.id === variant.id,
            '--disable': variant.quantityAvailable === 0,
        }"
        @click="$emit('variant', variant)"
    >
        {{ variant.title }}
    </button>
</template>
