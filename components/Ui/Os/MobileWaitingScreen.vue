<script lang="ts" setup>

const emit = defineEmits(['timer:finished']);

onMounted(() => {
    updateTimer();
    timerInterval = setInterval(updateTimer, 1);
});

const remainingTime = ref("");
let timerInterval: ReturnType<typeof setInterval>;

const updateTimer = () => {
    const now = new Date();
    const releaseDate = new Date("2025-03-15T23:59:59");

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

<template>
    <div class="waiting_screen">
        <PostHogFeatureFlag name="pre-release">
            <p>
                [admin] : <br />
                Welcome to the official SCARPACKAGE website. A desktop is
                required to get access to the website.<br /><br />
                Mobile version of this website will be available in :
                <br /><br />
            </p>
        </PostHogFeatureFlag>

        <p class="remaining_time">{{ remainingTime }}</p>
    </div>
</template>
