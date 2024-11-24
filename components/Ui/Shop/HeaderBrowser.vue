<template>
    <div class="header-browser">
        <div class="t">
            <div class="action">
                <img
                    src="/img/arrow-left-line.svg"
                    :class="{
                        disabled: !isShopModalOpened,
                    }"
                    @click.stop="toggleShopModal"
                />
                <img
                    src="/img/arrow-right-line.svg"
                    :class="{
                        disabled: isShopModalOpened,
                    }"
                    @click.stop="toggleShopModal"
                />
                <img src="/img/replay.svg" @click.stop="refresh"/>
            </div>
            <div class="searchBar">
                <input 
                class="url" 
                type="text" 
                v-model="inputValue" 
                @keyup.enter="handleEnterKey"
                :placeholder="isShopModalOpened ? 'www.searchpk.com/spk_supply/' : 'www.searchpk.com/'">
            </div>
        </div>
        <div class="b">
            <div class="fav">
                <ul>
                    <li>
                        <div class="item" @click.stop="toggleShopModal" :class="{ disabled: isShopModalOpened }">
                            <img src="/img/shop-img.png" alt="" />
                            <p>SPK SUPPLY</p>
                        </div>
                    </li>
                </ul>
            </div>
            <span></span>
            <img src="/img/fav-icon.svg"/>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { useModalStore } from "~/store/modalStore";
import { DeskType } from "~/types/deskTypes";
import { ref } from "vue";

const inputValue = ref("");

const handleEnterKey = (): void => {
    if (inputValue.value === "www.searchpk.com/spk_supply/") {
        if(isShopModalOpened.value){
            refresh()
        }else{
            modalStore.toggleModal(DeskType.Shop);
            setTimeout(() => modalStore.toggleModal(DeskType.SpkBrowser), 100);
        }
    }else if(inputValue.value === "www.searchpk.com/"){
        if(isBrowserModalOpened.value){
            refresh()
        }else{
            modalStore.toggleModal(DeskType.Shop);
            setTimeout(() => modalStore.toggleModal(DeskType.SpkBrowser), 100);
        }
    } else{
        console.log("Input value does not match the target URL");
    }
};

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

const refresh = (): void => {
    modalStore.toggleModal(props.modalParent);
    setTimeout(() => modalStore.toggleModal(props.modalParent), 100);
};

const toggleShopModal = (): void => {
    if (isShopModalOpened.value){
        modalStore.toggleModal(DeskType.Shop);
        setTimeout(() => modalStore.toggleModal(DeskType.SpkBrowser), 100);
    } else{
        modalStore.toggleModal(DeskType.Shop);
        setTimeout(() => modalStore.toggleModal(DeskType.SpkBrowser), 100);
    };
};
</script>
