<template>
    <div
        class="selection-container"
        @mousedown="startSelection"
        @mousemove="onMouseMove"
        @mouseup="isSelecting = false"
    >
        <div
            v-if="isSelecting"
            class="selection-box"
            :style="selectionBoxStyle"
        ></div>

        <slot />
    </div>
</template>

<script lang="ts">
interface Position {
    x: number;
    y: number;
}
</script>

<script lang="ts" setup>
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

<style scoped>
.selection-container {
    position: absolute;
    width: 100vw;
    height: 100vh;
}

.selection-box {
    position: absolute;
    border: 1px solid #d6f5f0;
    background-color: #d6f5f062;
    pointer-events: none;
    z-index: 5;
}
</style>
