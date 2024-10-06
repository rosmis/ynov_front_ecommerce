<template>
    <div
        ref="modalRef"
        class="os-modal"
        :style="{
            zIndex: (index + 1) * 10,
        }"
    >
        <div
            ref="tabBar"
            class="tab-bar"
            @mousedown.stop="onMouseDown"
            @click.stop="reopen"
            @dblclick.stop="resize"
        >
            <div class="icon">
                <img :src="modal.meta.icon" alt="" />
                <span class="text__glitched">{{ modal.meta.label }}</span>
            </div>
            <div class="action-tab">
                <div class="mini-icon" @click="minimize">
                    <div class="bg"></div>
                    <img src="/img/caption-minimize.svg" alt="" />
                </div>
                <div class="mini-icon" @click="resize">
                    <div class="bg"></div>
                    <img src="/img/caption-resize.svg" alt="" />
                </div>
                <div class="mini-icon" @mouseup="emit('close')">
                    <div class="bg"></div>
                    <img src="/img/caption-close.svg" alt="" />
                </div>
            </div>
        </div>
        <div class="w">
            <slot />
        </div>
        <div class="rezise" @click.stop="resized"></div>
        <div class="background">
            <div class="linear-white"></div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { IziBaiz, R } from "izibaiz";
import { useResizeModal } from "~/composables/useResizeModal";
import type { ModalState } from "~/types/modalTypes";

defineProps<{
    index: number;
}>();

const modal = defineModel<ModalState>({
    default: undefined,
});

const modalRef = ref<HTMLDivElement | null>(null);
const tabBar = ref<HTMLDivElement | null>(null);
const rezise = ref<HTMLDivElement | null>(null);

const minimizing = ref(false);
const resizing = ref(false);

const initialModalRect = ref({
    width: 0,
    height: 0,
});

const emit = defineEmits<{
    (event: "close"): void;
}>();

// TODO this will go away once nav is implemented - temporary
function reopen(e: MouseEvent) {
    if (minimizing.value && modalRef.value) {
        useOpenModal(modalRef.value);
        modal.value.isMinimized = false;
    }
}

function minimize(e: MouseEvent) {
    e.preventDefault();
    if (modalRef.value) {
        new IziBaiz().fromTo(
            modalRef.value,
            {
                width: modalRef.value.getBoundingClientRect().width,
                height: modalRef.value.getBoundingClientRect().height,
                top: modalRef.value.getBoundingClientRect().top,
                left: modalRef.value.getBoundingClientRect().left,
            },
            {
                width: 100,
                height: 50,
                top: window.innerHeight - 50,
                left: 0,
                duration: 0.5,
                ease: R.Ease4([0.6, 0, 0.1, 1]),
                onComplete: function () {
                    modal.value.isMinimized = true;
                },
            }
        );
    }
}
function resize(e: MouseEvent) {
    if (!modalRef.value) return;

    if (resizing.value) {
        resizing.value = false;
        useResizeModal(modalRef.value, resizing.value);
        console.log("resize true");

        return;
    }

    resizing.value = true;
    console.log("resize true");
    useResizeModal(modalRef.value, resizing.value);
}

function resized(e: MouseEvent) {
    e.preventDefault();
    if (modalRef.value) {
        initialModalRect.value.width = modalRef.value.offsetWidth;
        initialModalRect.value.height = modalRef.value.offsetHeight;
    }

    document.onmouseup = closeResize;
    document.onmousemove = elementDragResize;
}

function elementDragResize(e: MouseEvent) {
    e.preventDefault();

    if (modalRef.value) {
        modalRef.value.style.width =
            e.clientX + 3 - modalRef.value.offsetLeft + "px";
        modalRef.value.style.height =
            e.clientY + 3 - modalRef.value.offsetTop + "px";
    }
}

function closeResize() {
    document.onmouseup = null;
    document.onmousemove = null;
}

function onMouseDown(e: MouseEvent) {
    e.preventDefault();
    modal.value.position.pos3 = e.clientX;
    modal.value.position.pos4 = e.clientY;
    if (modalRef.value) {
        modalRef.value.style.zIndex = "10000";
    }
    document.onmouseup = closeDragElement;
    document.onmousemove = elementDrag;
}

function elementDrag(e: MouseEvent) {
    const { pos1, pos2, pos3, pos4 } = modal.value.position;

    modal.value.position.pos1 = pos3 - e.clientX;
    modal.value.position.pos2 = pos4 - e.clientY;
    modal.value.position.pos3 = e.clientX;
    modal.value.position.pos4 = e.clientY;

    if (modalRef.value) {
        modalRef.value.style.top = modalRef.value.offsetTop - pos2 + "px";
        modalRef.value.style.left = modalRef.value.offsetLeft - pos1 + "px";
    }
}

function closeDragElement() {
    if (modalRef.value) {
        modalRef.value.style.zIndex = "10";
    }
    document.onmouseup = null;
    document.onmousemove = null;
}

onMounted(() => {
    if (tabBar.value) {
        tabBar.value.onmousedown = onMouseDown;
    }
    if (rezise.value) {
        rezise.value.onmousedown = resized;
    }
});

onUnmounted(() => {
    if (tabBar.value) {
        tabBar.value.onmousedown = null;
    }
    if (rezise.value) {
        rezise.value.onmousedown = null;
    }
});
</script>
