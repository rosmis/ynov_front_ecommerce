<template>
    <div
        ref="modalRef"
        class="os-modal"
        :style="{
            zIndex: modal.zIndex,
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
                <div class="mini-icon" @click.stop="minimize">
                    <div class="bg"></div>
                    <img src="/img/caption-minimize.svg" alt="" />
                </div>
                <div class="mini-icon" @click.stop="resize">
                    <div class="bg"></div>
                    <img src="/img/caption-resize.svg" alt="" />
                </div>
                <div class="mini-icon" @click.stop="emit('close')">
                    <div class="bg"></div>
                    <img src="/img/caption-close.svg" alt="" />
                </div>
            </div>
        </div>
        <div class="w">
            <slot />
        </div>
        <div class="rezise" @mousedown="handleResize"></div>
        <div class="background">
            <div class="linear-white"></div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useMinimizeModal } from "~/composables/useMinimizeModal";
import { useResizeModal } from "~/composables/useResizeModal";
import { useModalStore } from "~/store/modalStore";
import type { ModalState } from "~/types/modalTypes";

const modal = defineModel<ModalState>({
    default: undefined,
});

const modalStore = useModalStore();

const modalRef = ref<HTMLDivElement | null>(null);
const tabBar = ref<HTMLDivElement | null>(null);
const rezise = ref<HTMLDivElement | null>(null);

const initialModalRect = ref({
    width: 0,
    height: 0,
});

const emit = defineEmits<{
    (event: "close"): void;
}>();

// TODO
const handleModalClick = () => {
    modalStore.setModalZIndex(modal.value.meta.type);
    reopen();
};

// TODO this will go away once nav is implemented - temporary
const reopen = () => {
    if (!modal.value.isMinimized || !modalRef.value) return;

    useOpenModal(modalRef.value);
    modal.value.isMinimized = false;
};

const minimize = async () => {
    if (modal.value.isMinimized || !modalRef.value) return;

    await useMinimizeModal(modalRef.value);
    modal.value.isMinimized = true;
};

const resize = async () => {
    if (!modalRef.value) return;

    // need to await to wait for the modal to be resized
    await useResizeModal(modalRef.value, modal.value.isFullscreen);
    modal.value.isFullscreen = !modal.value.isFullscreen;
};

const handleResize = (e: MouseEvent) => {
    if (!modalRef.value) return;

    initialModalRect.value.width = modalRef.value.offsetWidth;
    initialModalRect.value.height = modalRef.value.offsetHeight;

    document.onmouseup = closeResize;
    document.onmousemove = elementDragResize;
};

const elementDragResize = (e: MouseEvent) => {
    if (!modalRef.value) return;

    modalRef.value.style.width =
        e.clientX + 3 - modalRef.value.offsetLeft + "px";
    modalRef.value.style.height =
        e.clientY + 3 - modalRef.value.offsetTop + "px";
};

const closeResize = () => {
    document.onmouseup = null;
    document.onmousemove = null;
};

const onMouseDown = (e: MouseEvent) => {
    if (!modalRef.value) return;

    modal.value.position.pos3 = e.clientX;
    modal.value.position.pos4 = e.clientY;

    modalRef.value.style.zIndex = "10000";

    document.onmouseup = closeDragElement;
    document.onmousemove = elementDrag;
};

const elementDrag = (e: MouseEvent) => {
    if (!modalRef.value) return;

    const { pos1, pos2, pos3, pos4 } = modal.value.position;

    modal.value.position.pos1 = pos3 - e.clientX;
    modal.value.position.pos2 = pos4 - e.clientY;
    modal.value.position.pos3 = e.clientX;
    modal.value.position.pos4 = e.clientY;

    modalRef.value.style.top = modalRef.value.offsetTop - pos2 + "px";
    modalRef.value.style.left = modalRef.value.offsetLeft - pos1 + "px";
};

const closeDragElement = () => {
    if (!modalRef.value) return;

    modalRef.value.style.zIndex = "10";
    document.onmouseup = null;
    document.onmousemove = null;
};

onMounted(() => {
    if (tabBar.value) {
        tabBar.value.onmousedown = onMouseDown;
    }
    if (rezise.value) {
        rezise.value.onmousedown = handleResize;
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
