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
                <img :src="modal.icon" alt="" />
                <span class="text__glitched">{{ modal.label }}</span>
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
                <div class="mini-icon" @mouseup="emit('close', 'PAYLOAD')">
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
import type { AppModal } from "~/types/deskTypes";

defineProps<{
    modal: AppModal;
    index: number;
}>();

const modalRef = ref<HTMLDivElement | null>(null);
const tabBar = ref<HTMLDivElement | null>(null);
const rezise = ref<HTMLDivElement | null>(null);

const minimizing = ref(false);
const resizing = ref(false);

const initialModalPosition = ref({
    pos1: 0,
    pos2: 0,
    pos3: 0,
    pos4: 0,
});
const initialModalRect = ref({
    width: 0,
    height: 0,
});

const emit = defineEmits<{
    (event: "close", payload: string): void;
}>();

function reopen(e: MouseEvent) {
    e.preventDefault();

    if (minimizing.value && modalRef.value) {
        new IziBaiz().fromTo(
            modalRef.value,
            {
                width: 100,
                height: 50,
                top: window.innerHeight - 50,
                left: 0,
            },
            {
                width: window.innerWidth / 2,
                height: window.innerHeight / 2,
                top: window.innerHeight / 4,
                left: window.innerWidth / 4,
                duration: 0.5,
                ease: R.Ease4([0.6, 0, 0.1, 1]),
                onComplete: function () {
                    minimizing.value = false;
                },
            }
        );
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
                    minimizing.value = true;
                },
            }
        );
    }
}
function resize(e: MouseEvent) {
    e.preventDefault();
    if (modalRef.value) {
        if (resizing.value) {
            new IziBaiz().fromTo(
                modalRef.value,
                {
                    width: window.innerWidth,
                    height: window.innerHeight - 50,
                    top: 0,
                    left: 0,
                },
                {
                    width: window.innerWidth / 2,
                    height: window.innerHeight / 2,
                    top: window.innerHeight / 4,
                    left: window.innerWidth / 4,
                    duration: 0.5,
                    ease: R.Ease4([0.6, 0, 0.1, 1]),
                }
            );
            resizing.value = false;
        } else {
            resizing.value = true;
            new IziBaiz().fromTo(
                modalRef.value,
                {
                    width: modalRef.value.getBoundingClientRect().width,
                    height: modalRef.value.getBoundingClientRect().height,
                    top: modalRef.value.getBoundingClientRect().top,
                    left: modalRef.value.getBoundingClientRect().left,
                },
                {
                    width: window.innerWidth,
                    height: window.innerHeight - 50,
                    top: 0,
                    left: 0,
                    duration: 0.5,
                    ease: R.Ease4([0.6, 0, 0.1, 1]),
                }
            );
        }
    }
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
    initialModalPosition.value.pos3 = e.clientX;
    initialModalPosition.value.pos4 = e.clientY;
    if (modalRef.value) {
        modalRef.value.style.zIndex = "10000";
    }
    document.onmouseup = closeDragElement;
    document.onmousemove = elementDrag;
}

function elementDrag(e: MouseEvent) {
    e.preventDefault();
    const { pos1, pos2, pos3, pos4 } = initialModalPosition.value;

    initialModalPosition.value.pos1 = pos3 - e.clientX;
    initialModalPosition.value.pos2 = pos4 - e.clientY;
    initialModalPosition.value.pos3 = e.clientX;
    initialModalPosition.value.pos4 = e.clientY;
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
