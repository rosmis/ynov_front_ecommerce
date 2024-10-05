<template>
    <div class="date">
        <span>{{ clockValue }}</span>
        <span>{{ dateValue }}</span>
    </div>
</template>

<script lang="ts" setup>
onMounted(() => {
    updateTimeValues();

    // update clock every 30 seconds so it doens't overcharge the browser with useless precision
    const clockInterval = setInterval(updateTimeValues, 1000);

    onUnmounted(() => clearInterval(clockInterval));
});

const clockValue = ref<string>("");
const dateValue = ref<string>("");

const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    }).format(date);
};

const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: 'numeric',
    });
};

const updateTimeValues = () => {
    const now = new Date();

    dateValue.value = formatDate(now);
    clockValue.value = formatTime(now);
};
</script>
