<template>
    <div v-if="store.selectedNotification" class="notifications">
        <div>
            <img src="/img/caption-close.svg" />
        </div>

        <div>
            <picture>
                <img
                    :src="`/img/modal-icon-${store.selectedNotification.type}.png`"
                    :alt="store.selectedNotification.title"
                />
            </picture>
            <div class="info">
                <p class="title">{{ store.selectedNotification.title }}</p>
                <p class="msg">{{ store.selectedNotification.message }}</p>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useNotificationStore } from "~/store/notification";

const store = useNotificationStore();
</script>
