<script lang="ts" setup>
import type { ProductVariant } from "~/types/cartTypes";

defineProps<{
    selectedVariantId?: number;
    variant: ProductVariant;
}>();
</script>

<template>
    <button
        class="button-variant"
        :class="{
            '--active': selectedVariantId === variant.id,
            '--disable': variant.quantityAvailable === 0,
        }"
        :disabled="variant.quantityAvailable === 0"
        @click="$emit('variant', variant.id)"
    >
        {{ variant.title }}
    </button>
</template>
