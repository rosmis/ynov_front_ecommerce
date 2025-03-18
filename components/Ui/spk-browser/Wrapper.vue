<script lang="ts" setup>
import { useNotification } from "~/composables/utils/useNotification";
import { useDeskStore } from "~/store/deskStore";
import { useModalStore } from "~/store/modalStore";
import { DeskIconLabel, DeskType } from "~/types/deskTypes";
import { NotificationType } from "~/types/notificationType";

const modalStore = useModalStore();
const deskStore = useDeskStore();
const inputValue = ref<string>("");

const browserSearchValuesDict = computed(() => {
    return deskStore.reactiveDeskIcons.reduce((acc, icon) => {
        acc[icon.id] = () => modalStore.toggleModal(icon.id);
        return acc;
    }, {} as Record<DeskType, () => void>);
});

const handleSearchKeyEnter = (): void => {
    const action = browserSearchValuesDict.value[inputValue.value as DeskType];
    if (action) {
        return action();
    }

    useNotification({
        type: NotificationType.Error,
        message: "Invalid search value",
    });
};
</script>

<template>
    <div class="browser-w">
        <div class="logo">
            <img src="/img/browser-img.webp" alt="browser Logo" />
            <img src="/img/ScarpackageNetworkLogo.webp" alt="Search Logo" />
        </div>

        <div class="input-search">
            <div id="input-w">
                <img src="/img/search-line.svg" alt="Search Logo" />
                <input
                    v-model="inputValue"
                    id="input-search"
                    type="text"
                    placeholder="Search"
                    name="Search"
                    @keyup.enter="handleSearchKeyEnter"
                />
            </div>
        </div>
    </div>
</template>
