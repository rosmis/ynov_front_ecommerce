<template>
    <div class="date">
        <span>{{ clockValue }}</span>
    </div>
</template>

<script lang="ts" setup>
const clockValue = ref<string>("");

const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    }).format(date);
};

const updateTime = () => {
    clockValue.value = formatTime(new Date());
};

onMounted(() => {
    updateTime();

    // update clock every 30 seconds so it doens't overcharge the browser
    const clockInterval = setInterval(updateTime, 30000);

    onUnmounted(() => clearInterval(clockInterval));
});
</script>
