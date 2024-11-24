<template>
    <div class="header-browser">
        <div class="t">
            <div class="action">
                <img
                    src="/img/arrow-left-line.svg"
                    :class="{
                        disabled: !isShopModalOpened,
                    }"
                    @click.stop="closeShopModal"
                />
                <img
                    src="/img/arrow-right-line.svg"
                    :class="{
                        disabled: isShopModalOpened,
                    }"
                    @click.stop="openShopModal"
                />
                <img src="/img/replay.svg" alt="" />
            </div>
            <div class="searchBar">
                <p class="url">www.searchpk.com/spk_supply/home/tshirts/</p>
            </div>
        </div>
        <div class="b">
            <div class="fav">
                <ul>
                    <li>
                        <div class="item">
                            <img src="/img/shop-img.png" alt="" />
                            <p>SPK SUPPLY</p>
                        </div>
                    </li>
                </ul>
            </div>
            <span></span>
            <img src="/img/fav-icon.svg" alt="" />
        </div>
    </div>
</template>
<script lang="ts" setup>
import { useModalStore } from "~/store/modalStore";
import { DeskType } from "~/types/deskTypes";

defineProps<{
    modalParent: DeskType;
}>();

const modalStore = useModalStore();

const isShopModalOpened = computed<boolean>(() =>
    modalStore.modalsState.has(DeskType.Shop)
);

const openShopModal = (): void => {
    if (isShopModalOpened.value) return;

    modalStore.toggleModal(DeskType.Shop);

    setTimeout(() => modalStore.toggleModal(DeskType.SpkBrowser), 100);
};

const closeShopModal = (): void => {
    if (!isShopModalOpened.value) return;

    modalStore.toggleModal(DeskType.Shop);

    setTimeout(() => modalStore.toggleModal(DeskType.SpkBrowser), 100);
};
</script>
