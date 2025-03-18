<template>
    <p class="remaining_time">{{ remainingTime }}</p>
</template>

<script lang="ts" setup>
const { releaseDate } = defineProps<{
    releaseDate: Date;
}>();
const emit = defineEmits(["timer:finished"]);

onMounted(() => {
    updateTimer();
    timerInterval = setInterval(updateTimer, 1);
});

const remainingTime = ref("");
let timerInterval: ReturnType<typeof setInterval>;

const updateTimer = () => {
    const now = new Date();

    const diff = releaseDate.getTime() - now.getTime();

    if (diff <= 0) {
        remainingTime.value = "00j 00h:00m:00s:000";
        clearInterval(timerInterval);
        emit("timer:finished");
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    const milliseconds = Math.floor(diff % 1000);

    remainingTime.value = `${days}j ${String(hours).padStart(2, "0")}h:${String(
        minutes
    ).padStart(2, "0")}m:${String(seconds).padStart(2, "0")}s:${String(
        milliseconds
    ).padStart(3, "0")}`;
};

onUnmounted(() => {
    clearInterval(timerInterval);
});
</script>
