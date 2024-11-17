<script lang="ts" setup>
import { useCartStore } from "~/store/cartStore";
import type { ProductCategory } from "~/types/cartTypes";

const props = defineProps<{
    category: ProductCategory;
}>();

const store = useCartStore();

const isCategoryDisabled = computed<boolean>(() => {
    if (props.category.title === "all") {
        return false;
    }

    return !store.products.some(
        (product) => product.type === props.category.title
    );
});

const setSelectedCategory = (): void => {
    if (isCategoryDisabled.value) {
        return;
    }

    if (props.category.title === "all") {
        store.selectedCategory = undefined;
        return;
    }

    store.selectedCategory = props.category.title;
};
</script>

<template>
    <div
        class="cat"
        :class="{
            '--disable': isCategoryDisabled,
            '--active':
                store.selectedCategory === category.title ||
                (!store.selectedCategory && category.title === 'all'),
        }"
        @click="setSelectedCategory"
    >
        <p>
            {{ category.title }}
            <span></span>
        </p>
        <img :src="category.iconPath" :alt="category.title" />
    </div>
</template>
