<template>
    <div class="os-bottom">
        <div class="menu" ref="start" :class="{ focused: startMenuIsActive }">
            <div class="icon">
                <img src="/img/BlancSPK.webp" alt="" />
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
            <div class="email_button" @click="openMail">
                <img src="/img/icon-email.svg" alt="Mail to" />
            </div>
            <div class="fullscreen_button" @click="toggleFullScreen">
                <img
                    :src="
                        isFullScreen
                            ? '/img/unfullscreen.svg'
                            : '/img/fullscreen.svg'
                    "
                    alt="Plein écran"
                />
            </div>
            <div class="sound_button">
                <div class="volume_control">
                    <input
                        v-model="volume"
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        @input="changeVolume"
                    />
                </div>
                <img
                    @click="toggleSound"
                    :src="
                        isPlaying ? '/img/sound-on.svg' : '/img/sound-off.svg'
                    "
                    alt="Son"
                />
            </div>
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
const isFullScreen = ref(false);
const isPlaying = ref(true);
const audio = new Audio("/sounds/lobby.mp3");
const volume = ref(1.0); // Volume par défaut à 100%
const previousVolume = ref(1.0);

function openMail() {
    window.location.href =
        "mailto:scarpackage@hotmail.com?subject=SAV_SCARPACKAGE";
}

const toggleSound = () => {
    if (volume.value > 0) {
        previousVolume.value = volume.value; // Stocke le volume actuel
        volume.value = 0;
        isPlaying.value = false;
    } else {
        volume.value = previousVolume.value; // Remet le volume d'avant
        isPlaying.value = previousVolume.value > 0; // Met à jour isPlaying correctement
    }
    audio.volume = volume.value;
};

const changeVolume = (event: Event) => {
    volume.value = event.target?.value;
    isPlaying.value = volume.value > 0; // Change l'état de isPlaying en fonction du volume
    audio.volume = volume.value;
};

const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
        document.documentElement
            .requestFullscreen()
            .then(() => {
                isFullScreen.value = true;
            })
            .catch((err) => {
                console.error(
                    `Erreur lors du passage en plein écran: ${err.message}`
                );
            });
    } else {
        document.exitFullscreen();
        isFullScreen.value = false;
    }
};

onMounted(async () => {
    if (start.value) {
        start.value.addEventListener("click", toggleStart);
    }

    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("fullscreenchange", () => {
        isFullScreen.value = !!document.fullscreenElement;
    });
    audio.play().catch((err) => {
        console.error(
            `Impossible de démarrer le son automatiquement: ${err.message}`
        );
        isPlaying.value = false;
    });
    audio.addEventListener("ended", () => {
        isPlaying.value = false;
    });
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
