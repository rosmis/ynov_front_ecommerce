<template>
    <UiShopHeaderBrowser :modalParent="DeskType.SpkBrowser" />

    <Component :is="componentIs" />
</template>

<script lang="ts" setup>
import { DeskType, type AppModalMeta } from "~/types/deskTypes";

const props = defineProps<{
    modal: AppModalMeta;
}>();

const resolveAsyncComponent = (type: DeskType) =>
    defineAsyncComponent(() => import(`@/components/Ui/${type}/Wrapper.vue`));

const componentIs = shallowRef(resolveAsyncComponent(props.modal.type));

watch(
    () => props.modal.type,
    () => {
        componentIs.value = resolveAsyncComponent(props.modal.type);
    }
);
</script>
