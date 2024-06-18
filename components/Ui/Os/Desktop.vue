<template>
    <div ref="desk" class="desk" @click="toggleUnfocus">
        <template
            v-for="(icon, index) in reactiveDeskIcons"
            :key="`icon-${index}`"
        >
            <UiOsIcon :icon="icon" />
        </template>

        <pre class="absolute top-0 right-0 text-white">
                {{ reactiveDeskIcons }}
        </pre>
    </div>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";

const desk = ref<HTMLDivElement | null>(null);

const { toggleUnfocus } = useDeskStore();
const { openModalsState, reactiveDeskIcons } = storeToRefs(useDeskStore());
</script>
