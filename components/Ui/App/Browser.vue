<template>
    <UiShopHeaderBrowser :modalParent="DeskType.SpkBrowser" />

    <UiBrowserWrapper />
</template>

<script lang="ts" setup>
import { DeskType, type AppModalMeta } from "~/types/deskTypes";

defineProps<{
    modal: AppModalMeta;
}>();
</script>
