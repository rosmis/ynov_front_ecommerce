<template>
    <li
        :style="{
            transform: `translate(${model.position.x}px, ${model.position.y}px)`,
        }"
        @mousedown.stop="onMouseDown($event)"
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

const onMouseDown = (event: MouseEvent): void => {
    offset.value.x = event.clientX - model.value.position.x;
    offset.value.y = event.clientY - model.value.position.y;

    document.onmouseup = resetMouseEvents;
    document.onmousemove = onMouseMove;
};

const onMouseMove = (event: MouseEvent) => {
    model.value.position.x = event.clientX - offset.value.x;
    model.value.position.y = event.clientY - offset.value.y;
};

const resetMouseEvents = () => {
    document.onmouseup = null;
    document.onmousemove = null;
};
</script>
