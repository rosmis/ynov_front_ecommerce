<template>
    <div
        class="desk"
        @mousedown="startSelection"
        @mousemove="onMouseMove"
        @mouseup="isSelecting = false"
        @click="deskStore.toggleUnfocus"
    >
        <div
            v-if="isSelecting"
            class="selection-box"
            :style="selectionBoxStyle"
        />

        <slot />
    </div>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";
import type { Position } from "~/types/deskTypes";

const deskStore = useDeskStore();

const initialCursorPosition = ref<Position>({ x: 0, y: 0 });
const currentCursorPosition = ref<Position>({ x: 0, y: 0 });
const isSelecting = ref<boolean>(false);

const startSelection = (event: MouseEvent): void => {
    isSelecting.value = true;

    initialCursorPosition.value.x = event.clientX;
    initialCursorPosition.value.y = event.clientY;

    currentCursorPosition.value = { ...initialCursorPosition.value };
};

const onMouseMove = (event: MouseEvent): void => {
    if (!isSelecting.value) return;

    currentCursorPosition.value.x = event.clientX;
    currentCursorPosition.value.y = event.clientY;
};

const selectionBoxStyle = computed(() => {
    const { x: startX, y: startY } = initialCursorPosition.value;
    const { x: currentX, y: currentY } = currentCursorPosition.value;

    const width = Math.abs(currentX - startX);
    const height = Math.abs(currentY - startY);
    const left = Math.min(currentX, startX);
    const top = Math.min(currentY, startY);

    return {
        width: `${width}px`,
        height: `${height}px`,
        left: `${left}px`,
        top: `${top}px`,
    };
});
</script>
