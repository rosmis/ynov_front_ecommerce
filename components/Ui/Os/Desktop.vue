<template>
    <UiOsSelectionBox>
        <UiOsIcon
            v-for="(_icon, index) in deskStore.reactiveDeskIcons"
            :key="index"
            v-model="deskStore.reactiveDeskIcons[index]"
        />

        <pre class="absolute top-0 right-0 text-white">
                {{ modalStore.modalsState }}
        </pre>
    </UiOsSelectionBox>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";
import { useModalStore } from "~/store/modalStore";

const deskStore = useDeskStore();
const modalStore = useModalStore();
</script>
