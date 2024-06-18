<template>
    <div class="desktop__page">
        <div class="background-img">
            <img src="/img/wallpaper-login.jpg" alt="" />
        </div>

        <UiOsDesktop>
            <template v-for="(icon, index) in reactiveDeskIcons">
                <UiOsIcon
                    :imgUrl="icon.src"
                    :imgAlt="icon.alt"
                    :label="icon.label"
                    @dblclick="toggleModal(icon.id)"
                />
            </template>

            <pre class="absolute top-0 right-0 text-white">
                {{ openModalsState }}
            </pre>
        </UiOsDesktop>

        <template v-if="activeModals.length">
            <template v-for="activeModal in activeModals">
                <UiOsModal
                    @close="toggleModal(activeModal.id)"
                    :class="{ visible: openModalsState[activeModal.id] }"
                    :iconUrl="activeModal.icon"
                    :label="activeModal.label"
                >
                    <Terminal />
                </UiOsModal>
            </template>
        </template>

        <!-- <UiAppIframe
                iframeUrl="https://www.youtube.com/embed/jGG0Irbr2wY?si=JYGZfUlYxis8lnp4"
            />
    <UiAppIframe iframeUrl="https://www.google.com/webhp?igu=1" /> -->
        <UiOsBottomBar />
    </div>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";

const { logout } = useSanctumAuth();
const user = useSanctumUser();

const { reactiveDeskIcons, toggleModal } = useDeskStore();
const { openModalsState, activeModals } = storeToRefs(useDeskStore());
</script>
