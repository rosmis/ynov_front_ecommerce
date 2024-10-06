<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";

const store = useDeskStore();
</script>

<template>
    <div class="h-full w-full flex items-start gap-4 bg-black p-10 caca">
        <p>Product</p>

        <UiShopProductItemBody />
    </div>
</template>
