<template>
    <div class="header-browser">
        <div class="t">
            <div class="action">
                <img
                    src="/img/arrow-left-line.svg"
                    :class="{ disabled: !isShopModalOpened }"
                    @click.stop="toggleBrowserShopModal"
                />
                <img
                    src="/img/arrow-right-line.svg"
                    :class="{ disabled: isShopModalOpened }"
                    @click.stop="toggleBrowserShopModal"
                />
                <img src="/img/replay.svg" @click.stop="refresh" />
            </div>
            <div class="searchBar">
                <input
                    class="url"
                    type="text"
                    v-model="userInput"
                    @keyup.enter="handleEnterKey"
                />
            </div>
        </div>
        <div class="b">
            <div class="fav">
                <ul>
                    <li>
                        <div
                            class="item"
                            @click.stop="toggleBrowserShopModal"
                            :class="{ disabled: isShopModalOpened }"
                        >
                            <img src="/img/shop-img.png" alt="" />
                            <p>SPK SUPPLY</p>
                        </div>
                    </li>
                </ul>
            </div>
            <span></span>
            <img src="/img/fav-icon.svg" />
        </div>
    </div>
</template>

<script lang="ts">
enum BrowserUrl {
    Shop = "www.searchpk.com/spk_supply/",
    Browser = "www.searchpk.com/",
}
</script>

<script lang="ts" setup>
import { useNotification } from "~/composables/utils/useNotification";
import { useModalStore } from "~/store/modalStore";
import { DeskType } from "~/types/deskTypes";
import { NotificationType } from "~/types/notificationType";

const props = defineProps<{
    modalParent: DeskType;
}>();

const modalStore = useModalStore();

const isShopModalOpened = computed<boolean>(() =>
    modalStore.modalsState.has(DeskType.Shop)
);
const isBrowserModalOpened = computed<boolean>(() =>
    modalStore.modalsState.has(DeskType.SpkBrowser)
);

const userInput = ref<string>(
    isShopModalOpened.value ? BrowserUrl.Shop : BrowserUrl.Browser
);

const handleEnterKey = (): void => {
    switch (userInput.value) {
        case BrowserUrl.Shop:
            if (isShopModalOpened.value) {
                return refresh();
            }

            return toggleBrowserShopModal();
        case BrowserUrl.Browser:
            if (isBrowserModalOpened.value) {
                return refresh();
            }

            return toggleBrowserShopModal();
        default:
            useNotification({
                type: NotificationType.Error,
                message: "Input value does not match the target URL",
            });
    }
};

const refresh = (): void => {
    modalStore.toggleModal(props.modalParent);
    setTimeout(() => modalStore.toggleModal(props.modalParent), 150);
};

const toggleBrowserShopModal = (): void => {
    modalStore.toggleModal(DeskType.Shop);
    // setTimeout(() => modalStore.toggleModal(DeskType.SpkBrowser), 150);
};
</script>
