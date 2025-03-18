<template>
    <UiOsSelectionBox>
        <UiOsIcon
            v-for="(_icon, index) in deskStore.reactiveDeskIcons"
            :key="index"
            v-model="deskStore.reactiveDeskIcons[index]"
        />
    </UiOsSelectionBox>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";

const deskStore = useDeskStore();
</script>
