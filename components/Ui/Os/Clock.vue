<template>
    <div class="date">
        <span>{{ clockValue }}</span>
        <span>{{ dateValue }}</span>
    </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
    timezone: string;
}>();

onMounted(() => {
    clockInterval.value = setInterval(updateTimeValues, 1000);
});

const clockValue = ref<string>("");
const dateValue = ref<string>("");
const clockInterval = ref();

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

onUnmounted(() => clearInterval(clockInterval.value));
</script>
