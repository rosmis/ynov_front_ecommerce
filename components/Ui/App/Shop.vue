<template>
    <UiShopWrapper />
</template>

<script lang="ts" setup>
import type { AppModalMeta } from '~/types/deskTypes';

defineProps<{
    modal: AppModalMeta;
}>();
</script>
