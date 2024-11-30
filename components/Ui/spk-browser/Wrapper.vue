<script lang="ts" setup>
import { useNotification } from "~/composables/utils/useNotification";
import { useModalStore } from "~/store/modalStore";
import { DeskIconLabel, DeskType } from "~/types/deskTypes";
import { NotificationType } from "~/types/notificationType";

const modalStore = useModalStore();
const inputValue = ref<string>("");

const handleEnterKeyEnter = (): void => {
    const toggleSelectedModal = (modal: DeskType): void => {
        modalStore.toggleModal(modal);
        setTimeout(() => modalStore.toggleModal(DeskType.SpkBrowser), 150);
    };

    switch (inputValue.value) {
        case DeskIconLabel.SpkSupply:
            toggleSelectedModal(DeskType.Shop);
            break;
        case DeskIconLabel.SpkConsole:
            toggleSelectedModal(DeskType.Terminal);
            break;
        case DeskIconLabel.SpkPlayer:
            toggleSelectedModal(DeskType.Player);
            break;
        default:
            useNotification({
                type: NotificationType.Error,
                message: "Invalid command",
            });
            break;
    }
};
</script>

<template>
    <div class="browser-w">
        <div class="logo">
            <img src="/img/browser-img.png" alt="browser Logo" />
            <img src="/img/ScarpackageNetworkLogo.png" alt="Search Logo" />
        </div>

        <div class="input-search">
            <div id="input-w">
                <img src="/img/search-line.svg" alt="Search Logo" />
                <input
                    v-model="inputValue"
                    id="input-search"
                    type="text"
                    placeholder="Search"
                    name="Search"
                    @keyup.enter="handleEnterKeyEnter"
                />
            </div>
        </div>
    </div>
</template>
