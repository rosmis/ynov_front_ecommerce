<template>
    <UiShopHeaderBrowser :modalParent="DeskType.Shop" />

    <UiShopWrapper />
</template>

<script lang="ts" setup>
import { DeskType, type AppModalMeta } from "~/types/deskTypes";

defineProps<{
    modal: AppModalMeta;
}>();
</script>
