<template>
    <Transition name="modal_transition">
        <div
            v-if="modal"
            ref="modalRef"
            class="os-modal"
            :style="{
                zIndex: modal.zIndex,
            }"
        >
            <div
                class="tab-bar"
                @mousedown="onMouseDown"
                @click.stop="handleModalClick"
                @dblclick.stop="resize"
            >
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
                        @click.stop="modalStore.toggleModal(modal.meta.type)"
                    >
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
    </Transition>
</template>

<script lang="ts" setup>
import { useMinimizeModal } from "~/composables/modal/useMinimizeModal";
import { useResizeModal } from "~/composables/modal/useResizeModal";
import { useOpenModal } from "~/composables/modal/useOpenModal";
import { useModalStore } from "~/store/modalStore";
import type { ModalState } from "~/types/modalTypes";
import { useCalculateNewModalPosition } from "~/composables/modal/useCalculateNewModalPosition";

const modal = defineModel<ModalState>({
    default: undefined,
});

const modalStore = useModalStore();

const modalRef = ref<HTMLDivElement | null>(null);

// TODO this will go away once nav is implemented - temporary
const handleModalClick = () => {
    reopen();
};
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

const handleResize = () => {
    if (!modalRef.value) return;

    document.onmouseup = resetMouseEvents;
    document.onmousemove = resizeModal;
};

const resizeModal = (e: MouseEvent) => {
    if (!modalRef.value) return;

    modalRef.value.style.width =
        e.clientX + 3 - modalRef.value.offsetLeft + "px";
    modalRef.value.style.height =
        e.clientY + 3 - modalRef.value.offsetTop + "px";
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
    if (!modalRef.value) return;

    updateModalPosition(e);
    const { newTop, newLeft } = useCalculateNewModalPosition(
        modal.value,
        modalRef.value
    );

    applyConstrainedPosition(newTop, newLeft);
};

const updateModalPosition = (e: MouseEvent) => {
    const { pos3, pos4 } = modal.value.position;

    modal.value.position.pos1 = pos3 - e.clientX;
    modal.value.position.pos2 = pos4 - e.clientY;
    modal.value.position.pos3 = e.clientX;
    modal.value.position.pos4 = e.clientY;
};

const applyConstrainedPosition = (newTop: number, newLeft: number) => {
    modalRef.value!.style.top = newTop + "px";
    modalRef.value!.style.left = newLeft + "px";
};

const resetMouseEvents = () => {
    document.onmouseup = null;
    document.onmousemove = null;
};
</script>

<style scoped>
/* make a basic opacity transition */

.modal_transition-enter-active,
.modal_transition-leave-active {
    transition: opacity 0.5s;
    opacity: 1;
}

.modal_transition-enter,
.modal_transition-leave-to {
    opacity: 0;
}
</style>
