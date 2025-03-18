<script lang="ts" setup>
import { useCartStore } from "~/store/cartStore";

const store = useCartStore();

const imageIndex = ref<number>(0);
const productImagesLength = computed<number>(() => {
    return store.selectedProduct?.images.length ?? 0;
});

const previous = (): void => {
    if (imageIndex.value === 0) return;

    imageIndex.value--;
};

const next = (): void => {
    if (imageIndex.value === productImagesLength.value - 1) return;

    imageIndex.value++;
};
</script>

<template>
    <div class="slider_wrapper">
        <picture v-if="store.selectedProduct">
            <img
                :src="store.selectedProduct.images[imageIndex].url"
                :alt="store.selectedProduct.images[imageIndex].alt"
            />
        </picture>
        <div class="navigation">
            <div
                :class="{
                    '--disable': imageIndex === 0,
                }"
                @click.stop="previous"
            >
                <img src="/img/arrow_forward_ios.webp" />
            </div>

            <div
                :class="{
                    '--disable': imageIndex === productImagesLength - 1,
                }"
                @click.stop="next"
            >
                <img src="/img/arrow_forward_ios.webp" />
            </div>
        </div>
    </div>
</template>
