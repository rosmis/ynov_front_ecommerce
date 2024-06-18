<template>
    <div class="desktop__page">
        <div class="background-img">
            <img src="/img/wallpaper-login.jpg" alt="" />
        </div>

        <UiOsDesktop>
            <template
                v-for="(icon, index) in reactiveDeskIcons"
                :key="`icon-${index}`"
            >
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
                    <component
                        :is="resolveComponent(activeModal.id)"
                        :modal-type="activeModal.id"
                    />
                </UiOsModal>
            </template>
        </template>
        <UiOsBottomBar />
    </div>
</template>

<script lang="ts" setup>
import Terminal from "~/components/Terminal.vue";
import Iframe from "~/components/Ui/App/Iframe.vue";
import { useDeskStore } from "~/store/deskStore";
import type { DeskType as DeskTypeType } from "~/types/deskTypes";
import { DeskType } from "~/types/deskTypes";

const { logout } = useSanctumAuth();
const user = useSanctumUser();

const { reactiveDeskIcons, toggleModal } = useDeskStore();
const { openModalsState, activeModals } = storeToRefs(useDeskStore());

const resolveComponent = (component: DeskTypeType) => {
    switch (component) {
        case DeskType.Terminal:
            return Terminal;
        default:
            return Iframe;
    }
};
</script>
