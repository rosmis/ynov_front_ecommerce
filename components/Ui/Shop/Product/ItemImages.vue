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
    if (imageIndex.value >= productImagesLength.value - 1) {
        imageIndex.value = 0;
    } else {
        imageIndex.value++;
    }
};
let intervalId: number;

onMounted(() => {
    intervalId = window.setInterval(() => {
        if (productImagesLength.value > 0) {
            next();
        }
    }, 200);
});

onUnmounted(() => {
    clearInterval(intervalId);
});

</script>

<template>
    <div class="slider_wrapper">
        <picture v-if="store.selectedProduct">
            <img
                :src="store.selectedProduct.images[imageIndex].url"
                :alt="store.selectedProduct.images[imageIndex].alt"
            />
        </picture>
    </div>
</template>
