import { useModalStore } from "~/store/modalStore";
import {
    appModalMapTypes,
    BrowserContentTypes,
    BrowserUrls,
    DeskType,
    type AppModalMeta,
} from "~/types/deskTypes";
import type { ModalState } from "~/types/modalTypes";
import { useNotification } from "../utils/useNotification";
import { NotificationType } from "~/types/notificationType";

interface NavigationState {
    type: DeskType;
}

/**
 * Composable for handling browser header actions
 */
export const useHeaderBrowser = () => {
    const modalStore = useModalStore();

    const currentBrowserModal = computed<ModalState | undefined>(() =>
        modalStore.modalsState.get(DeskType.SpkBrowser)
    );

    const navigationIndex = ref<number>(0);
    const navigationStates = ref<NavigationState[]>([
        { type: BrowserContentTypes.SpkBrowser },
    ]);

    const searchValue = ref<string>(
        BrowserUrls[currentBrowserModal.value!.meta.type]
    );

    const isShopModalOpened = computed<boolean>(() => {
        if (!currentBrowserModal.value) return false;

        return currentBrowserModal.value.meta.type === DeskType.Shop;
    });
    const canGoBack = computed<boolean>(() => navigationIndex.value > 0);
    const canGoForward = computed<boolean>(
        () => navigationIndex.value < navigationStates.value.length - 1
    );

    /**
     * Dictionary of browser URL actions
     */
    const browserUrlActionsDict = ref(
        Object.entries(BrowserUrls).reduce((acc, [key, value]) => {
            acc[value] = () => goTo(key as DeskType);
            return acc;
        }, {} as Record<string, () => void>)
    );

    const handleSearchKeyEnter = (): void => {
        const action = browserUrlActionsDict.value[searchValue.value];
        if (action) {
            return action();
        }

        useNotification({
            type: NotificationType.Error,
            message: "Input value does not match the target URL",
        });
    };

    const goToNavigationState = (modalMeta?: AppModalMeta): void =>
        modalStore.toggleModal(
            navigationStates.value[navigationIndex.value].type,
            modalMeta
        );

    const goForward = (): void => {
        if (!canGoForward.value) return;

        navigationIndex.value++;
        goToNavigationState();
        searchValue.value = BrowserUrls[currentBrowserModal.value!.meta.type];
    };

    const goBackToPreviousIndexState = (): void => {
        const previousStateMeta = appModalMapTypes.get(
            navigationStates.value[navigationIndex.value].type
        );

        if (!previousStateMeta) return;

        searchValue.value = BrowserUrls[previousStateMeta.type];

        goToNavigationState({
            stayInBrowserContext: true,
            ...previousStateMeta,
        });
    };

    const goBack = (): void => {
        if (!canGoBack.value) return;

        navigationIndex.value--;
        goBackToPreviousIndexState();
    };

    /**
     * Go to the specified browser modal type
     * Special case on favorite tab click if already present in navigation states, go to that state
     */
    const goTo = (type: DeskType): void => {
        if (currentBrowserModal.value?.meta.type === type) return;
        if (navigationStates.value.find((state) => state.type === type)) {
            const index = navigationStates.value.findIndex(
                (state) => state.type === type
            );

            if (index > navigationIndex.value) {
                navigationIndex.value = index;
                searchValue.value = BrowserUrls[type];
                return goToNavigationState();
            }
            navigationIndex.value = index;
            return goBackToPreviousIndexState();
        }

        navigationIndex.value++;
        navigationStates.value.push({ type });
        searchValue.value = BrowserUrls[type];

        goToNavigationState();
    };

    return {
        isShopModalOpened,
        navigationStates,
        canGoBack,
        canGoForward,
        searchValue,
        goTo,
        goForward,
        goBack,
        handleSearchKeyEnter,
    };
};
