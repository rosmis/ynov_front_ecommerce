<template>
    <div class="mobile">
        <div class="head">
            <NuxtLink to="/mobile">
                <p>scarpackage<br>offical_supply</p>
            </NuxtLink>
        </div>
        <UiOsModalMobile v-if="isModalOpen">
            [nocluuue] : 
            Welcome to the official SCARPACKAGE website. This website as been designed and developed to be used on a computer. You might miss important informations or details by staying on the mobile version. If you can, use your computer to fully enjoy the experience.
            <button class="button-primary" @click="closeModal">I UNDERSTAND</button>
        </UiOsModalMobile>
        <UiWebglCanvas />
        <div class="waiting_screen">
            <p>[admin] : <br>
                Welcome to the official SCARPACKAGE website. A desktop is required to get access to the website.<br><br>
                Mobile version of this website will be available in : <br><br>{{ remainingTime }}</p>
        </div>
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
import { ref, onMounted, onUnmounted } from "vue";
import { ProductType, type Product } from "~/types/cartTypes";

const isModalOpen = ref(true);
const closeModal = () => {
    isModalOpen.value = false;
};

const remainingTime = ref("");

const updateTimer = () => {
    const now = new Date();
    const releaseDate = new Date(now.getTime() + 8 * 24 * 60 * 60 * 1000);
    releaseDate.setHours(0, 0, 0, 0);

    const diff = releaseDate.getTime() - now.getTime();

    if (diff <= 0) {
        remainingTime.value = "00j 00h:00m:00s:000";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    const milliseconds = Math.floor(diff % 1000);

    remainingTime.value = `${days}j ${String(hours).padStart(2, "0")}h:${String(minutes).padStart(2, "0")}m:${String(seconds).padStart(2, "0")}s:${String(milliseconds).padStart(3, "0")}`;
};

let timerInterval: ReturnType<typeof setInterval>;

onMounted(() => {
    updateTimer();
    timerInterval = setInterval(updateTimer, 1);
});

onUnmounted(() => {
    clearInterval(timerInterval);
});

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
