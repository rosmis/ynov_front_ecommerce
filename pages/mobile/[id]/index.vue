<template>
    <div class="mobile">
        <div class="head">
            <NuxtLink to="/mobile">
                <p>scarpackage<br>offical_supply</p>
            </NuxtLink>
        </div>
        <UiWebglCanvas />
        <div class="product_wrapper">
            <div v-if="product">
                <div class="product">
                    <div class="border"></div>
                    <div class="content">
                        <p>/ {{ product.title }}</p>
                        <img class="product" :src="product.images[0].url" alt="Product image" />
                        <p>/ {{ product.variants[0].price }} EUR</p>
                    </div>
                </div>
                <p>/ {{ product.description }}</p>
                <div class="action">
                    <div class="btn_wrapper">
                        <div class="variant_wrapper">
                            <UiShopProductItemVariant v-for="variant in product.variants" :variant="variant"
                                :selectedVariantId="selectedVariantId" :key="variant.id"
                                @variant="selectedVariantId = $event" />
                        </div>
                    </div>
                    <div class="container">
                        <div class="select-container">
                            <select class="button-select" v-model="selectedQuantity">
                                <option :value="undefined">0</option>
                                <option :value="1">1</option>
                                <option :value="2">2</option>
                                <option :value="3">3</option>
                            </select>
                        </div>
                        <div
                            class="button-primary"
                            :class="{
                                 '--disable': !selectedVariantId || !selectedQuantity,
                            }"
                            @click="store.getCheckoutUrl"
                            >
                            <div class="sub-button">
                                <img src="/img/shopping-cart-icon.svg" alt="" />
                                <p>BUY NOW</p>
                            </div>
                            <p class="price">{{ product.variants[0].price }} EUR</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts" setup>
import UiWebglCanvas from "../../../components/Ui/webgl/canvas.vue";
import { useRoute } from "vue-router";
import { ProductType, type Product } from "~/types/cartTypes";
import { useCartStore } from "~/store/cartStore";

const store = useCartStore();
const selectedVariantId = ref<number | undefined>(undefined);
const selectedQuantity = ref<number | undefined>(1);

const route = useRoute();
const productId = Number(route.params.id);

const products: Product[] = [
    {
        id: 1,
        title: "T Shirt anniversary",
        type: ProductType.Accessories,
        description: "Danger rapproché anniversary shirt 100% coton produced in France ",
        variants: [
            { id: 1, title: "S", price: 100, quantityAvailable: 10 },
            { id: 2, title: "M", price: 100, quantityAvailable: 10 },
            { id: 3, title: "L", price: 100, quantityAvailable: 0 },
            { id: 4, title: "XL", price: 100, quantityAvailable: 1 },
            { id: 5, title: "XXL", price: 100, quantityAvailable: 3 },
        ],
        images: [
            { id: 1, url: "https://7vhhuekun3vrtl2f-60623683649.shopifypreview.com/cdn/shop/files/tshirt.png?v=1729459174&width=1426" },
        ],
    },
    {
        id: 2,
        title: "T Shirt anniversary 2",
        type: ProductType.Accessories,
        description: "Danger rapproché anniversary shirt 100% coton produced in France ",
        variants: [
            { id: 1, title: "S", price: 100, quantityAvailable: 10 },
            { id: 2, title: "M", price: 100, quantityAvailable: 10 },
            { id: 3, title: "L", price: 100, quantityAvailable: 1 },
            { id: 4, title: "XL", price: 100, quantityAvailable: 0 },
            { id: 5, title: "XXL", price: 100, quantityAvailable: 2 },
        ],
        images: [
            { id: 1, url: "https://7vhhuekun3vrtl2f-60623683649.shopifypreview.com/cdn/shop/files/tshirt.png?v=1729459174&width=1426" },
        ],
    },
];

const product = products.find((p) => p.id === productId);
</script>