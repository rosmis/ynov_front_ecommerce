<script lang="ts" setup>
import type { AppModalMeta } from "~/types/deskTypes";

defineProps<{
    modal: AppModalMeta;
}>();
</script>

<template>
    <UiShopProductItemWrapper :modalMeta="modal" />
</template>
