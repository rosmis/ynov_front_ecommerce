<template>
    <div class="desk" @click="deskStore.toggleUnfocus">
        <UiOsSelectionBox />

        <template
            v-for="(icon, index) in deskStore.reactiveDeskIcons"
            :key="`icon-${index}`"
        >
            <UiOsIcon
                :icon="icon"
                :style="{ transform: `translate(${icon.x}px, ${icon.y}px)` }"
                @mousedown="onMouseDown($event, index)"
            />
        </template>
        <pre class="absolute top-0 right-0 text-white">
            {{ modalStore.modalsState }}
        </pre>
    </div>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";
import { useModalStore } from "~/store/modalStore";

const deskStore = useDeskStore();
const modalStore = useModalStore();

let isDragging = false;
let offsetX = 0;
let offsetY = 0;
let currentIndex = -1; // Pour stocker l'index de l'icône en cours de glissement

// Commence le glissement
function onMouseDown(event: MouseEvent, index: number) {
    isDragging = true;
    currentIndex = index; // Enregistre l'index pour l'utiliser dans onMouseMove
    const icon = deskStore.reactiveDeskIcons[index];
    offsetX = event.clientX - icon.x;
    offsetY = event.clientY - icon.y;

    // Ajouter les écouteurs pour déplacer et arrêter le glissement
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
}

// Déplace l'icône en temps réel
function onMouseMove(event: MouseEvent) {
    if (!isDragging || currentIndex === -1) return;

    const newX = event.clientX - offsetX;
    const newY = event.clientY - offsetY;
    deskStore.updateIconPosition(
        deskStore.reactiveDeskIcons[currentIndex].id,
        newX,
        newY
    );
}

// Termine le glissement
function onMouseUp() {
    isDragging = false;
    currentIndex = -1;

    // Retirer les écouteurs pour améliorer les performances
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
}
</script>
