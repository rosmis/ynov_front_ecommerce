<template>
    <div class="os-bottom">
        <div class="menu" ref="start" :class="{ focused: startMenuIsActive }">
            <div class="icon">
                <img src="/img/spk_logo.svg" alt="" />
            </div>
            <p>Start</p>
        </div>
        <p v-if="user" class="name">
            {{ user.name }}
        </p>

        <UiOsStartMenu ref="startMenu" />

        <div class="tab">
            <UiOsBottomBarIcon
                v-for="modal in modalStore.modalsState.values()"
                :modelValue="modal"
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
import { ref, onMounted, onUnmounted } from "vue";
import { IziBaiz, R } from "izibaiz";
import UiOsStartMenu from "./StartMenu.vue";
import { useModalStore } from "~/store/modalStore";
import type { User } from "~/types/deskTypes";

const modalStore = useModalStore();
const user = useSanctumUser<User>();

const start = ref<HTMLDivElement | null>(null);
const startMenu = ref<InstanceType<typeof UiOsStartMenu> | null>(null);
let startMenuIsActive = ref(false);


const timezone = ref<string>("Europe/Paris");
const gmtOffset = ref<string>("+1");

async function fetchLocationData() {
    try {
        const response = await fetch(
            "https://www.iplocate.io/api/lookup/?apikey=5f05e938ec808cefb7eb1978bb4fd2ab"
        );
        const data = await response.json();
        timezone.value = data.time_zone || "Europe/Paris";
        gmtOffset.value = data.timezone_offset >= 0 ? `+${data.timezone_offset}` : data.timezone_offset;
    } catch (error) {
        console.error("Erreur lors de la récupération des données de localisation :", error);
    }
}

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
