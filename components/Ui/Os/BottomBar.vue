<template>
    <div class="os-bottom">
        <div class="menu" ref="start" :class="{ focused: startMenuIsActive }">
            <div class="icon">
                <img src="/img/spk_logo.png" alt="" />
            </div>
            <p>Start</p>
        </div>
        <p v-if="user" class="name">
            {{ user.name }}
        </p>

        <UiOsStartMenu ref="startMenu" />

        <div class="tab">
            <UiOsBottomBarIcon
                v-for="modal in modalStore.modalsState.entries()"
                :modelValue="modal[1]"
                :type="modal[0]"
            />
        </div>

        <div class="info">
            <div class="location">
                <img src="public/img/icon-language.svg" />
                <span>{{ timezone }} (GMT{{ gmtOffset }})</span>
            </div>
            <UiOsClock :timezone="timezone" />
        </div>
        <div class="background"></div>
    </div>
</template>

<script lang="ts" setup>
import { IziBaiz, R } from "izibaiz";
import UiOsStartMenu from "./StartMenu.vue";
import { useModalStore } from "~/store/modalStore";
import type { User } from "~/types/deskTypes";
import { useUserLocation } from "~/composables/utils/useUserLocation";

const modalStore = useModalStore();
const user = useSanctumUser<User>();

onMounted(async () => {
    if (start.value) {
        start.value.addEventListener("click", toggleStart);
    }

    document.addEventListener("click", handleDocumentClick);
});

const start = ref<HTMLDivElement | null>(null);
const startMenu = ref<InstanceType<typeof UiOsStartMenu> | null>(null);
let startMenuIsActive = ref(false);

const { timezone, gmtOffset } = await useUserLocation();

function toggleStart() {
    if (startMenuIsActive.value) {
        startMenuIsActive.value = false;
        if (startMenu.value) {
            startMenu.value.$el.style.pointerEvents = "none";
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

onUnmounted(() => {
    document.removeEventListener("click", handleDocumentClick);
});
</script>
