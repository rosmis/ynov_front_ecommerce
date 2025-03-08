<template>
    // WAITING
    <p>test mobile</p>

    <template v-for="product in products" :key="product.id">
        <NuxtLink
            :to="{
                name: 'mobile-id',
                params: { id: product.id.toString() },
            }"
        >
            <p>{{ product.title }}</p>
        </NuxtLink>
    </template>
</template>

<script lang="ts" setup>
import { ProductType, type Product } from "~/types/cartTypes";

const products: Product[] = [
    {
        id: 1,
        title: "test",
        type: ProductType.Accessories,
        description: "test",
        variants: [
            {
                id: 1,
                title: "SMALL",
                price: 100,
                quantityAvailable: 10,
            },
            {
                id: 1,
                title: "MEDIUM",
                price: 100,
                quantityAvailable: 10,
            },
            {
                id: 1,
                title: "LARGE",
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
        title: "test 2",
        type: ProductType.Accessories,
        description: "test",
        variants: [
            {
                id: 1,
                title: "SMALL",
                price: 100,
                quantityAvailable: 10,
            },
            {
                id: 1,
                title: "MEDIUM",
                price: 100,
                quantityAvailable: 10,
            },
            {
                id: 1,
                title: "LARGE",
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
