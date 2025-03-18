<template>
    <div v-if="isModalOpen" class="os-modal mobile-modal">
        <div class="tab-bar">
            <div class="icon">
                <img src="/img/terminal-img.webp" alt="" />
                <span class="text__glitched">information</span>
            </div>
        </div>
        <div class="w">
            [nocluuue] : Welcome to the official SCARPACKAGE website. This
            website as been designed and developed to be used on a computer. You
            might miss important informations or details by staying on the
            mobile version. If you can, use your computer to fully enjoy the
            experience.

            <button class="button-primary" @click="isModalOpen = false">
                I UNDERSTAND
            </button>
        </div>
        <div class="background"></div>
    </div>
</template>

<script lang="ts" setup>
const isModalOpen = ref<boolean>(true);
</script>
