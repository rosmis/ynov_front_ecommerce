import {
    appModalMapTypes,
    BrowserContentTypes,
    DeskType,
    type AppModalMeta,
} from "~/types/deskTypes";
import type {
    ModalBoundingRect,
    ModalPosition,
    ModalState,
} from "~/types/modalTypes";
import { useCartStore } from "./cartStore";
import { useIsProductVariantType } from "~/composables/utils/useIsProductVariantType";
import type { CartItem, ProductVariantWithImage } from "~/types/cartTypes";

const setInitialModalPosition = (): ModalPosition => ({
    pos1: 0,
    pos2: 0,
    pos3: 0,
    pos4: 0,
});

const setInitialModalBoundingRect = (
    modalRef: HTMLDivElement
): ModalBoundingRect => {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const newWidth = modalRef.offsetWidth;
    const newHeight = modalRef.offsetHeight;
    const bottomBarHeight = 50;
    const opacity = 1;

    // Generate random top and left values within the viewport boundaries
    const top = Math.random() * (viewportHeight - newHeight - bottomBarHeight);
    const left = Math.random() * (viewportWidth - newWidth);

    return {
        top,
        left,
        width: newWidth,
        height: newHeight,
        opacity,
    };
};

export const useModalStore = defineStore("modal", () => {
    const cartStore = useCartStore();
    const modalsState = ref<Map<DeskType, ModalState>>(new Map());

    /**
     * Toggles modal visibility
     *
     * @param type
     * @param modalMeta required for creating product item modal with prefilled data, nullable otherwise
     */
    const toggleModal = (type: DeskType, modalMeta?: AppModalMeta): void => {
        const selectedModalState = modalsState.value.get(type);

        if (selectedModalState && !modalMeta?.stayInBrowserContext) {
            modalsState.value.delete(type);
            return;
        }

        setInitialModalState(type, modalMeta);
    };

    /**
     * Set initial modal state
     * NB; browser modal is a special case where its type will always be SpkBrowser
     * but the content of it will be determined by its meta.type
     */
    const setInitialModalState = (
        type: DeskType,
        modalMeta?: AppModalMeta
    ): void => {
        const computedType = (): DeskType => {
            if (Object.values(BrowserContentTypes).includes(type)) {
                return DeskType.SpkBrowser;
            }

            return type;
        };

        modalsState.value.set(computedType(), {
            position: setInitialModalPosition(),
            boundingRect: undefined,
            isMinimized: false,
            isFullscreen: false,
            zIndex: (modalsState.value.size + 1) * 10,
            meta: modalMeta ?? appModalMapTypes.get(type)!,
        });
    };

    const setModalZIndex = (type: DeskType): void => {
        const selectedModal = modalsState.value.get(type)!;
        const zIndex = selectedModal.zIndex;

        modalsState.value.forEach((modal) => {
            if (modal.zIndex > zIndex) {
                modal.zIndex -= 10;
            }
        });

        selectedModal.zIndex = modalsState.value.size * 10;
    };

    const isModalOpened = (type: DeskType): boolean => {
        return modalsState.value.has(type);
    };

    /**
     * Handle closing modal
     * NB: small edge case when product item modal opens once, an item is added to cart,
     * this cart item is a temporary cart item and should be removed if the modal is closed
     *
     * @param type
     */
    const handleCloseModal = (type: DeskType): void => {
        toggleModal(type);

        if (type !== DeskType.ProductItem) return;

        // usecase where first cart item is added into cart and activeCart is still undefined
        if (!cartStore.activeCart && cartStore.temporaryCartItems.length > 0) {
            cartStore.temporaryCartItems = [];
            return;
        }

        // temporary cart item will always be at last index
        const lastCartItem: CartItem | ProductVariantWithImage | undefined =
            cartStore.activeCart?.items[cartStore.activeCart?.items.length - 1];

        if (lastCartItem && !useIsProductVariantType(lastCartItem)) return;

        cartStore.activeCart?.items.splice(
            cartStore.activeCart.items.length - 1,
            1
        );
    };

    const $reset = (): void => {
        modalsState.value.clear();
    };

    return {
        modalsState,
        toggleModal,
        setModalZIndex,
        handleCloseModal,
        setInitialModalBoundingRect,
        isModalOpened,
        $reset,
    };
});
