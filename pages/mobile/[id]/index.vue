<template>
    <div class="mobile">
        <div class="head">
            <NuxtLink to="/mobile">
                <p>scarpackage<br />offical_supply</p>
            </NuxtLink>
        </div>

        <UiWebglCanvas />

        <div class="product_wrapper">
            <div v-if="selectedProduct">
                <div class="product">
                    <div class="border"></div>
                    <div class="content">
                        <p>/ {{ selectedProduct.title }}</p>
                        <img
                            class="product"
                            :src="selectedProduct.images[0].url"
                            alt="Product image"
                        />
                        <p>/ {{ selectedProduct.variants[0].price }} EUR</p>
                    </div>
                </div>
                <p>/ {{ selectedProduct.description }}</p>
                <div class="action">
                    <div class="btn_wrapper">
                        <div class="variant_wrapper">
                            <UiShopProductItemVariant
                                v-for="variant in selectedProduct.variants"
                                :variant="variant"
                                :selectedVariantId="selectedVariantId"
                                :key="variant.id"
                                @variant="selectedVariantId = $event"
                            />
                        </div>
                    </div>
                    <div class="container">
                        <div class="select-container">
                            <select
                                class="button-select"
                                v-model="selectedQuantity"
                            >
                                <option :value="undefined">0</option>
                                <option :value="1">1</option>
                                <option :value="2">2</option>
                                <option :value="3">3</option>
                            </select>
                        </div>
                        <div
                            class="button-primary"
                            :class="{
                                '--disable':
                                    !selectedVariantId || !selectedQuantity,
                            }"
                            @click="store.getCheckoutUrl"
                        >
                            <div class="sub-button">
                                <img src="/img/shopping-cart-icon.svg" alt="" />
                                <p>BUY NOW</p>
                            </div>
                            <p class="price">
                                {{ selectedProduct.variants[0].price }} EUR
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { useCartStore } from "~/store/cartStore";
import type { Product } from "~/types/cartTypes";

const store = useCartStore();
const selectedVariantId = ref<number>();
const selectedQuantity = ref<number | undefined>(1);

const route = useRoute();
const productId = +route.params.id;

onMounted(() => {
    if (store.products.length) return;

    store.fetchProducts();
});

const selectedProduct = computed<Product | undefined>(() =>
    store.products?.find((product) => product.id === productId)
);
</script>
