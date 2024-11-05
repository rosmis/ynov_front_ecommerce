<template>
    <div class="date">
        <span>{{ clockValue }}</span>
        <span>{{ dateValue }}</span>
    </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted, watch } from "vue";
import { defineProps } from "vue";

const props = defineProps<{
    timezone: string;
}>();

const clockValue = ref<string>("");
const dateValue = ref<string>("");

const formatTime = (date: Date, timezone: string) => {
    return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: timezone,
    }).format(date);
};

const formatDate = (date: Date, timezone: string) => {
    return new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        timeZone: timezone,
    }).format(date);
};

const updateTimeValues = () => {
    const now = new Date();
    const timezone = props.timezone || "UTC";

    dateValue.value = formatDate(now, timezone);
    clockValue.value = formatTime(now, timezone);
};

onMounted(() => {
    updateTimeValues();

    const clockInterval = setInterval(updateTimeValues, 1000);

    onUnmounted(() => clearInterval(clockInterval));
});

watch(() => props.timezone, updateTimeValues);
</script>
