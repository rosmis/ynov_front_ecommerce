<script lang="ts" setup>
import { useCartStore } from "~/store/cartStore";

const store = useCartStore();

const totalItemsPrice = computed<number | undefined>(() => {
    if (!store.activeCart) return undefined;

    return store.activeCart?.items.reduce((acc, item) => {
        if (!item.variant) return acc;

        return acc + +item.variant.price * item.quantity;
    }, 0);
});

const isCheckoutCtaDisabled = computed<boolean>(() => {
    if (!store.activeCart) return true;

    return store.activeCart.items.length === 0 || store.isCartUrlFetching;
});
</script>

<template>
    <div class="shop-w">
        <UiShopHeaderBrowser />
        <p>SPK SUPPLY</p>
        <div class="s-w">
            <UiShopProductsWrapper />
            <span></span>
            <UiShopCartWrapper />
        </div>

        <div class="checkout">
            <div
                class="button-primary"
                :class="{
                    '--disable': isCheckoutCtaDisabled,
                }"
                @click="store.getCheckoutUrl"
            >
                <div class="sub-button">
                    <img src="/img/shopping-cart-icon.svg" alt="" />
                    <p>BUY NOW</p>
                </div>
                <p class="price">{{ totalItemsPrice ?? "0.00" }} EUR</p>
            </div>
        </div>
    </div>
</template>
