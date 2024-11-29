<template>
    <div
        ref="modalRef"
        class="os-modal"
        :class="modal.meta.type"
        :style="{
            zIndex: modal.zIndex,
            ...dynamicBoundingRectModalSize,
        }"
        @click.stop="modalStore.setModalZIndex(modal.meta.type)"
    >
        <div class="tab-bar" @mousedown="onMouseDown" @dblclick.stop="resize">
            <div class="icon">
                <img :src="modal.meta.icon" alt="" />
                <span class="text__glitched">{{ modal.meta.label }}</span>
            </div>
            <div class="action-tab">
                <div class="mini-icon" @click.stop="minimize">
                    <img src="/img/caption-minimize.svg" alt="" />
                </div>
                <div class="mini-icon" @click.stop="resize">
                    <img src="/img/caption-resize.svg" alt="" />
                </div>
                <div
                    class="mini-icon"
                    @click.stop="modalStore.handleCloseModal(modal.meta.type)"
                >
                    <img src="/img/caption-close.svg" alt="" />
                </div>
            </div>
        </div>
        <div class="w">
            <slot />
        </div>
        <div class="rezise" @mousedown="handleResize"></div>
        <div class="background"></div>
    </div>
</template>

<script lang="ts" setup>
import { useMinimizeModal } from "~/composables/modal/useMinimizeModal";
import { useFullScreenModal } from "~/composables/modal/useFullscreenModal";
import { useOpenModal } from "~/composables/modal/useOpenModal";
import { useModalStore } from "~/store/modalStore";
import type { ModalState } from "~/types/modalTypes";
import { useCalculateNewModalPosition } from "~/composables/modal/useCalculateNewModalPosition";

const modal = defineModel<ModalState>({
    default: undefined,
});

const modalStore = useModalStore();

const modalRef = useTemplateRef<HTMLDivElement | null>("modalRef");

onMounted(() => {
    if (!modalRef.value) return;

    console.log("modalRefMounted", modalRef.value);

    // set modal bounding rect
    modal.value.boundingRect = modalStore.setInitialModalBoundingRect(
        modalRef.value
    );
});

watch(
    () => modal.value.meta.type,
    () => {
        if (!modalRef.value) return;

        // TODO fix this shit

        modal.value.boundingRect = {
            height: 500,
            width: 500,
            top: 100,
            left: 100,
            opacity: 1,
        };
    }
);

watch(
    () => modal.value.isMinimized,
    () => {
        if (!modalRef.value || modal.value.isMinimized) return;

        // trigger z-index update before open modal
        modalStore.setModalZIndex(modal.value.meta.type);

        useOpenModal(modalRef.value, modal.value.meta.type);
    }
);

const dynamicBoundingRectModalSize = computed(() => {
    if (!modal.value.boundingRect) {
        return {};
    }

    return {
        top: modal.value.boundingRect.top + "px",
        left: modal.value.boundingRect.left + "px",
        width: modal.value.boundingRect.width + "px",
        height: modal.value.boundingRect.height + "px",
    };
});

const minimize = async () => {
    if (modal.value.isMinimized || !modalRef.value) return;

    useMinimizeModal(modalRef.value, modal.value.meta.type);
};

const resize = async () => {
    if (!modalRef.value) return;

    useFullScreenModal(
        modalRef.value,
        modal.value.isFullscreen,
        modal.value.meta.type
    );
};

const handleResize = () => {
    if (!modalRef.value) return;

    document.onmouseup = resetMouseEvents;
    document.onmousemove = resizeModal;
};

const resizeModal = (e: MouseEvent) => {
    if (!modalRef.value || !modal.value.boundingRect) return;

    const newWidth = e.clientX + 3 - modalRef.value.offsetLeft;
    const newHeight = e.clientY + 3 - modalRef.value.offsetTop;

    const maxWidth = window.innerWidth - modalRef.value.offsetLeft;
    const maxHeight = window.innerHeight - modalRef.value.offsetTop - 50;

    modal.value.boundingRect.width = Math.min(newWidth, maxWidth);
    modal.value.boundingRect.height = Math.min(newHeight, maxHeight);
};

const onMouseDown = (e: MouseEvent) => {
    if (!modalRef.value) return;

    modalStore.setModalZIndex(modal.value.meta.type);

    modal.value.position.pos3 = e.clientX;
    modal.value.position.pos4 = e.clientY;

    document.onmouseup = resetMouseEvents;
    document.onmousemove = dragModalPosition;
};

const dragModalPosition = (e: MouseEvent) => {
    if (!modalRef.value || !modal.value.boundingRect) return;

    updateModalPosition(e);
    const { newTop, newLeft } = useCalculateNewModalPosition(
        modal.value,
        modalRef.value
    );

    // update modal position
    modal.value.boundingRect.top = newTop;
    modal.value.boundingRect.left = newLeft;
};

const updateModalPosition = (e: MouseEvent) => {
    const { pos3, pos4 } = modal.value.position;

    modal.value.position.pos1 = pos3 - e.clientX;
    modal.value.position.pos2 = pos4 - e.clientY;
    modal.value.position.pos3 = e.clientX;
    modal.value.position.pos4 = e.clientY;
};

const resetMouseEvents = () => {
    document.onmouseup = null;
    document.onmousemove = null;
};
</script>
