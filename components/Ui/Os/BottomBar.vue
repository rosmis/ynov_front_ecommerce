<template>
    <div class="os-bottom">
        <div class="menu" ref="start" :class="{ focused: startMenuIsActive }">
            <div class="icon">
                <img src="/img/icon-start.png" alt="" />
            </div>
            <p>Start</p>
        </div>

        <UiOsStartMenu ref="startMenu" />
        <div class="tab">
            <div class="item --active">
                <div>
                    <picture>
                        <img src="/img/browser-img.png" alt="">
                    </picture>
                    <p>spk_browser</p>
                </div>
                <img src="/img/caption-close.svg" alt="">
            </div>
            <div class="item">
                <div>
                    <picture>
                        <img src="/img/player-img.png" alt="">
                    </picture>
                    <p>spk_player</p>
                </div>
                <img src="/img/caption-close.svg" alt="">
            </div>
            <div class="item">
                <div>
                    <picture>
                        <img src="/img/shop-img.png" alt="">
                    </picture>
                    <p>spk_shop</p>
                </div>
                <img src="/img/caption-close.svg" alt="">
            </div>
        </div>
        <div class="info">
            <div class="location">
                <img src="/img/icon-language.png" alt="" />
                <span>Europe/Paris (CEST)</span>
            </div>
            <UiOsClock />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from "vue";
import { IziBaiz, R } from "izibaiz";
import UiOsStartMenu from "./StartMenu.vue";

const start = ref<HTMLDivElement | null>(null);
const startMenu = ref<InstanceType<typeof UiOsStartMenu> | null>(null);
let startMenuIsActive = ref(false);

function toggleStart() {
    if (startMenuIsActive.value) {
        startMenuIsActive.value = false;
        if (startMenu.value) {
            startMenu.value.$el.style.pointerEvents = "none";
            startMenu.value.$el.style.zIndex = "-1";
            new IziBaiz().fromTo(
                startMenu.value.$el,
                {
                    opacity: 1,
                    y: "0%",
                },
                {
                    opacity: 0,
                    y: "50%",
                    duration: 0.25,
                    ease: R.Ease.o6,
                }
            );
        }
    } else {
        startMenuIsActive.value = true;
        if (startMenu.value) {
            startMenu.value.$el.style.pointerEvents = "all";
            new IziBaiz().fromTo(
                startMenu.value.$el,
                {
                    opacity: 0,
                    y: "50%",
                },
                {
                    opacity: 1,
                    y: "0%",
                    duration: 0.5,
                    ease: R.Ease.o6,
                    onComplete: function () {
                        startMenu.value.$el.style.zIndex = "0";
                    },
                }
            );
        }
    }
}

function handleDocumentClick(event: MouseEvent) {
    if (
        start.value &&
        startMenu.value &&
        !start.value.contains(event.target as Node)
    ) {
        if (startMenuIsActive.value) {
            toggleStart();
        }
    }
}

onMounted(() => {
    if (start.value) {
        start.value.addEventListener("click", toggleStart);
    }
    document.addEventListener("click", handleDocumentClick);
});

onUnmounted(() => {
    document.removeEventListener("click", handleDocumentClick);
});
</script>
