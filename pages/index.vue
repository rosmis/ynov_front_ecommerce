<template>
    <div class="desktop__page">
        <div class="background-img">
            <img src="/img/wallpaper-login.jpg" alt="" />
        </div>

        <UiOsDesktop />

        <!-- <template v-if="modalStore.activeModals.length"> -->
        <template v-for="(activeModal, index) in modalStore.modalsState.values()">
            <div class="absolute top-0 left-48">
                <pre class="text-white caca">
                    {{ activeModal }}
                </pre>
                <pre class="text-white">
                    {{ index }}
                </pre>
            </div>
            <!-- <UiOsModal
                    :modal="activeModal"
                    :index="index"
                    :class="{
                        visible: modalStore.modalsState.get(activeModal.id)
                            ?.isOpened,
                    }"
                    @close="modalStore.toggleModal(activeModal.id)"
                >
                    <component
                        :is="resolveComponent(activeModal.id)"
                        :modal-type="activeModal.id"
                    />
                </UiOsModal> -->
        </template>
        <!-- </template> -->
        <UiOsBottomBar />
    </div>
</template>

<script lang="ts" setup>
import Terminal from "~/components/Terminal.vue";
import Iframe from "~/components/Ui/App/Iframe.vue";
import Shop from "~/components/Ui/App/Shop.vue";
import ProductItem from "~/components/Ui/App/ProductItem.vue";
import { useDeskStore } from "~/store/deskStore";
import type { DeskType as DeskTypeType } from "~/types/deskTypes";
import { DeskType } from "~/types/deskTypes";
import { useModalStore } from "~/store/modalStore";

const { logout } = useSanctumAuth();
const user = useSanctumUser();

const deskStore = useDeskStore();
const modalStore = useModalStore();

const resolveComponent = (component: DeskTypeType) => {
    switch (component) {
        case DeskType.Terminal:
            return Terminal;
        case DeskType.Shop:
            return Shop;
        case DeskType.ProductItem:
            return ProductItem;
        default:
            return Iframe;
    }
};
</script>
