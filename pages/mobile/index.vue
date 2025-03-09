<template>
    <div class="mobile">
        <div class="head">
            <NuxtLink to="/mobile">
                <p>scarpackage<br>offical_supply</p>
            </NuxtLink>
        </div>
        <UiWebglCanvas />
        <div class="product_wrapper">
            <template v-for="product in products" :key="product.id">
                <NuxtLink :to="{
                    name: 'mobile-id',
                    params: { id: product.id.toString() },
                }" class="product">
                    <div class="border"></div>
                    <div class="content">
                        <p>/ {{ product.title }}</p>
                        <img :src="product.images[0].url" />
                        <p>/ {{ product.variants[0].price }} EUR</p>
                    </div>
                </NuxtLink>
            </template>
        </div>
    </div>
</template>

<script lang="ts" setup>
import UiWebglCanvas from "../../components/Ui/webgl/canvas.vue";
import { ProductType, type Product } from "~/types/cartTypes";

const products: Product[] = [
    {
        id: 1,
        title: "T Shirt anniversary",
        type: ProductType.Accessories,
        description: "Danger rapproché anniversary shirt 100% coton produced in France ",
        variants: [
            {
                id: 1,
                title: "S",
                price: 100,
                quantityAvailable: 10,
            },
            {
                id: 1,
                title: "M",
                price: 100,
                quantityAvailable: 10,
            },
            {
                id: 1,
                title: "L",
                price: 100,
                quantityAvailable: 0,
            },
            {
                id: 1,
                title: "XL",
                price: 100,
                quantityAvailable: 0,
            },
            {
                id: 1,
                title: "XXL",
                price: 100,
                quantityAvailable: 0,
            },
        ],
        images: [
            {
                id: 1,
                url: "https://7vhhuekun3vrtl2f-60623683649.shopifypreview.com/cdn/shop/files/tshirt.png?v=1729459174&width=1426",
            },
        ],
    },
    {
        id: 2,
        title: "T Shirt anniversary 2",
        type: ProductType.Accessories,
        description: "Danger rapproché anniversary shirt 100% coton produced in France ",
        variants: [
            {
                id: 1,
                title: "S",
                price: 100,
                quantityAvailable: 10,
            },
            {
                id: 1,
                title: "M",
                price: 100,
                quantityAvailable: 10,
            },
            {
                id: 1,
                title: "L",
                price: 100,
                quantityAvailable: 0,
            },
            {
                id: 1,
                title: "XL",
                price: 100,
                quantityAvailable: 0,
            },
            {
                id: 1,
                title: "XXL",
                price: 100,
                quantityAvailable: 0,
            },
        ],
        images: [
            {
                id: 1,
                url: "https://7vhhuekun3vrtl2f-60623683649.shopifypreview.com/cdn/shop/files/tshirt.png?v=1729459174&width=1426",
            },
        ],
    },
];
</script>
