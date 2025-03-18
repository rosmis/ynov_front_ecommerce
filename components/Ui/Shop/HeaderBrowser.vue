<template>
    <div class="header-browser">
        <div class="t">
            <div class="action">
                <img
                    src="/img/arrow-left-line.svg"
                    :class="{ disabled: !canGoBack }"
                    @click.stop="goBack"
                />
                <img
                    src="/img/arrow-right-line.svg"
                    :class="{ disabled: !canGoForward }"
                    @click.stop="goForward"
                />
                <img
                    src="/img/replay.svg"
                    :class="{ rotate: isRefreshing }"
                    @click="rotateImage"
                />
            </div>
            <div class="searchBar">
                <input
                    v-model="searchValue"
                    class="url"
                    type="text"
                    @keyup.enter="handleSearchKeyEnter"
                />
            </div>
        </div>
        <div class="b">
            <div class="fav">
                <ul>
                    <li>
                        <div
                            class="item"
                            @click.stop="goTo(BrowserContentTypes.Shop)"
                            :class="{ disabled: isShopModalOpened }"
                        >
                            <img src="/img/shop-img.webp" alt="" />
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

<script lang="ts" setup>
import { useHeaderBrowser } from "~/composables/modal/useHeaderBrowser";
import { BrowserContentTypes } from "~/types/deskTypes";

const {
    isShopModalOpened,
    canGoBack,
    canGoForward,
    searchValue,
    goTo,
    goForward,
    goBack,
    handleSearchKeyEnter,
} = useHeaderBrowser();

const isRefreshing = ref<boolean>(false);

const rotateImage = (): void => {
    isRefreshing.value = true;
    setTimeout(() => (isRefreshing.value = false), 750);
};
</script>
