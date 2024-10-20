<script lang="ts" setup></script>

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
            <div class="button-primary --disable">
                <div class="sub-button">
                    <img src="/img/shopping-cart-icon.svg" alt="">
                    <p>BUY NOW</p>
                </div>
                <p class="price">0.00 EUR</p>
            </div>
        </div>
    </div>
</template>
