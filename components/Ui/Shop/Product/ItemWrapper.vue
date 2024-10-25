<script lang="ts" setup>
import type { AppModalMeta } from "~/types/deskTypes";

defineProps<{
    modalMeta: AppModalMeta;
}>();
</script>

<template>
    <div class="product_item_single">
        <UiShopProductItemImages />
        <UiShopProductItemBody :modalMeta="modalMeta" />
    </div>
</template>
