<template>
    <div v-if="store.selectedNotification" class="notifications">
        <div @click="store.isOpened = false">
            <img src="/img/caption-close.svg" />
        </div>

        <div>
            <picture>
                <img
                    :src="
                        store.selectedNotification.image ??
                        `/img/modal-icon-${store.selectedNotification.type}.webp`
                    "
                    :alt="`modal-icon-${store.selectedNotification.type}`"
                />
            </picture>
            <div class="info">
                <p class="msg">{{ store.selectedNotification.message }}</p>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useNotificationStore } from "~/store/notification";

const store = useNotificationStore();
</script>
