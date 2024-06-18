<template>
    <div ref="modal" class="os-modal">
        <div  ref="tabBar" class="tab-bar" @mousedown="onMouseDown" @click="reopen">
            <div class="icon">
                <img :src="iconUrl" alt="" />
                <span class="text__glitched">{{ label }}</span>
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
                <div class="mini-icon"  @mouseup="emit('close', 'PAYLOAD')">
                    <div class="bg"></div>
                    <img src="/img/caption-close.svg" alt="" />
                </div>
            </div>
        </div>
        <div class="w">
            <slot />
        </div>
        <div class="rezise" @mousedown="resized"></div>
        <div class="background">
            <div class="linear-white"></div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { IziBaiz, R } from "izibaiz";

const props = defineProps<{
    iconUrl: string;
    label: string;
}>();

const modal = ref<HTMLDivElement | null>(null);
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
    (event: 'close', payload: string): void;
}>()

function reopen(e: MouseEvent) {
    e.preventDefault();

    if (minimizing.value && modal.value) {
        new IziBaiz().fromTo(
            modal.value,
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
    if (modal.value) {
        new IziBaiz().fromTo(
            modal.value,
            {
                width: modal.value.getBoundingClientRect().width,
                height: modal.value.getBoundingClientRect().height,
                top: modal.value.getBoundingClientRect().top,
                left: modal.value.getBoundingClientRect().left,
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
    if (modal.value) {
        if (resizing.value) {
            new IziBaiz().fromTo(
                modal.value,
                {
                    width: window.innerWidth,
                    height: window.innerHeight - 40,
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
                modal.value,
                {
                    width: modal.value.getBoundingClientRect().width,
                    height: modal.value.getBoundingClientRect().height,
                    top: modal.value.getBoundingClientRect().top,
                    left: modal.value.getBoundingClientRect().left,
                },
                {
                    width: window.innerWidth,
                    height: window.innerHeight - 40,
                    top: 0,
                    left: 0,
                    duration: 0.5,
                    ease: R.Ease4([0.6, 0, 0.1, 1]),
                }
            );
        }
    }
}

function resized(e:MouseEvent){
    e.preventDefault();
    if (modal.value) {
        initialModalRect.value.width = modal.value.offsetWidth;
        initialModalRect.value.height = modal.value.offsetHeight;
    }

    document.onmouseup = closeResize;
    document.onmousemove = elementDragResize;
}


function elementDragResize(e: MouseEvent) {
    e.preventDefault();
    
    if (modal.value) {
        modal.value.style.width = e.clientX + 3 - modal.value.offsetLeft + "px";
        modal.value.style.height = e.clientY + 3 - modal.value.offsetTop + "px";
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
    if (modal.value) {
        modal.value.style.zIndex = "10000";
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
    if (modal.value) {
        modal.value.style.top = modal.value.offsetTop - pos2 + "px";
        modal.value.style.left = modal.value.offsetLeft - pos1 + "px";
    }
}

function closeDragElement() {
    if (modal.value) {
        modal.value.style.zIndex = "10";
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
