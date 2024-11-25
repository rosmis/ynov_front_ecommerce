<template>
    <UiShopHeaderBrowser :modalParent="DeskType.SpkBrowser" />

    <div class="browser-w">
        <div class="logo">
            <img src="/img/browser-img.png" alt="browser Logo" />
            <img src="/img/SearchPK.svg" alt="Search Logo" />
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

<script lang="ts" setup>
import { DeskType, type AppModalMeta } from "~/types/deskTypes";
import { useModalStore } from "~/store/modalStore";

defineProps<{
    modal: AppModalMeta;
}>();

const modalStore = useModalStore();
const inputValue = ref<string>("");

const handleEnterKeyEnter = (): void => {
    if (inputValue.value !== "spk_supply") return;

    modalStore.toggleModal(DeskType.Shop);
    setTimeout(() => modalStore.toggleModal(DeskType.SpkBrowser), 100);
};
</script>
