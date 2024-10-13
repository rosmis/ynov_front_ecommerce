<template>
    <div class="desk" @click="deskStore.toggleUnfocus">
        <template
            v-for="(icon, index) in deskStore.reactiveDeskIcons"
            :key="`icon-${index}`"
        >
            <UiOsIcon :icon="icon" />
        </template>

        <pre class="absolute top-0 right-0 text-white">
                {{ modalStore.modalsState }}
        </pre>
    </div>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";
import { useModalStore } from "~/store/modalStore";

const deskStore = useDeskStore();
const modalStore = useModalStore();
</script>
