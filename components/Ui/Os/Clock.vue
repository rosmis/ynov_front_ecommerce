<template>
    <div class="date">
        <span>{{ clockValue }}</span>
        <span>{{ dateValue }}</span>
    </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted, watch } from "vue";
import { defineProps } from "vue";

// Définir la prop `timezone`
const props = defineProps<{
    timezone: string;
}>();

const clockValue = ref<string>("");
const dateValue = ref<string>("");

// Utiliser le fuseau horaire pour formater l'heure
const formatTime = (date: Date, timezone: string) => {
    return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: timezone,
    }).format(date);
};

// Utiliser le fuseau horaire pour formater la date
const formatDate = (date: Date, timezone: string) => {
    return new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        timeZone: timezone,
    }).format(date);
};

// Mettre à jour l'heure et la date avec le fuseau horaire actuel
const updateTimeValues = () => {
    const now = new Date();
    const timezone = props.timezone || "UTC"; // Utiliser UTC par défaut si le fuseau horaire est vide

    dateValue.value = formatDate(now, timezone);
    clockValue.value = formatTime(now, timezone);
};

onMounted(() => {
    updateTimeValues();

    // Mettre à jour l'heure toutes les secondes pour garder l'horloge précise
    const clockInterval = setInterval(updateTimeValues, 1000);

    onUnmounted(() => clearInterval(clockInterval));
});

// Mettre à jour l'affichage de l'heure si le fuseau horaire change dynamiquement
watch(() => props.timezone, updateTimeValues);
</script>
