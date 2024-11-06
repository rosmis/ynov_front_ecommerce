<template>
    <li
        :style="{
            transform: `translate(${model.position.x}px, ${model.position.y}px)`,
        }"
        @mousedown.stop="onMouseDown($event)"
        @mousemove.stop="onMouseMove($event)"
        @mouseup="isDragging = false"
    >
        <button
            ref="icon"
            class="os-icon"
            :class="{ focused: model.isFocused }"
            @click.stop="toggleIconFocus(model.id)"
            @dblclick="modalStore.toggleModal(model.id)"
        >
            <figure>
                <picture>
                    <img :src="model.src" :alt="model.alt" />
                    <img src="/img/shortcut-icon.svg" alt="" />
                </picture>
                <figcaption>{{ model.label }}</figcaption>
            </figure>
        </button>
    </li>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";
import { useModalStore } from "~/store/modalStore";
import type { DeskIcon, Position } from "~/types/deskTypes";

const model = defineModel<DeskIcon>({
    required: true,
});

const { toggleIconFocus } = useDeskStore();
const modalStore = useModalStore();

const offset = ref<Position>({
    x: 0,
    y: 0,
});

const isDragging = ref<boolean>(false);

const onMouseDown = (event: MouseEvent): void => {
    isDragging.value = true;

    offset.value.x = event.clientX - model.value.position.x;
    offset.value.y = event.clientY - model.value.position.y;
};

const onMouseMove = (event: MouseEvent) => {
    if (!isDragging.value) return;

    model.value.position.x = event.clientX - offset.value.x;
    model.value.position.y = event.clientY - offset.value.y;
};
</script>
