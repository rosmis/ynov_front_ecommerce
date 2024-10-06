<template>
    <div class="desktop__page">
        <div class="background-img">
            <img src="/img/wallpaper-login.jpg" alt="" />
        </div>

        <UiOsDesktop />

        <template
            v-for="(activeModal, index) in modalStore.modalsState.values()"
        >
            <UiOsModal
                :modelValue="activeModal"
                :index="index"
                :class="{
                    visible: modalStore.modalsState.get(activeModal.meta.type)
                        ?.isOpened,
                }"
                @close="modalStore.toggleModal(activeModal.meta.type)"
            >
                <component
                    :is="resolveComponent(activeModal.meta.type)"
                    :modal-type="activeModal.meta.type"
                />
            </UiOsModal>
        </template>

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
