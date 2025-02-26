import { useNotification } from "~/composables/utils/useNotification";
import { useApi } from "~/services/useApiFetch";
import type {
    Cart,
    CartItem,
    Product,
    ProductImage,
    ProductType,
    ProductVariantWithImage,
} from "~/types/cartTypes";
import { NotificationType, type ApiError } from "~/types/notificationType";
import { useModalStore } from "./modalStore";
import { DeskType } from "~/types/deskTypes";

export const useCartStore = defineStore("cart", () => {
    const modalStore = useModalStore();

    const products = ref<Product[]>([]);
    const activeCart = ref<Cart>();
    const selectedProductId = ref<number>();
    const isCartUrlFetching = ref<boolean>(false);
    const selectedCategory = ref<ProductType>();

    const selectedProduct = computed<Product | undefined>(() =>
        products.value.find((product) => product.id === selectedProductId.value)
    );

    // temporary cart items for when activeCart is not yet created
    const temporaryCartItems = ref<ProductVariantWithImage[]>([]);

    const fetchProducts = async (): Promise<void> => {
        try {
            const { data: dataProducts } = await useApi<{
                data: Product[];
            }>("/api/products");

            products.value = dataProducts;
        } catch (err: any) {
            const error = err.response as ApiError;
            useNotification({
                message: error._data.message ?? "Failed to fetch products",
                type: NotificationType.Error,
            });
        }
    };

    const fetchCart = async (): Promise<void> => {
        if (!!activeCart.value) return;

        try {
            const { data: dataCart } = await useApi<{
                data: Cart;
            }>("/api/cart");

            activeCart.value = dataCart;
        } catch (err: any) {
            const error = err.response as ApiError;
            if (!error) return;

            useNotification({
                message: error._data.message ?? "Failed to fetch cart",
                type: NotificationType.Error,
            });
        }
    };

    const createCart = async (): Promise<void> => {
        try {
            const { data: dataCart } = await useApi<{
                data: Cart;
            }>("/api/cart", {
                method: "POST",
            });

            temporaryCartItems.value = [];
            activeCart.value = dataCart;
        } catch (err: any) {
            const error = err.response as ApiError;
            useNotification({
                message: error._data.message ?? "Failed to create cart",
                type: NotificationType.Error,
            });
        }
    };

    const addProductToCart = async (
        quantity: number,
        variantId: number,
        image: ProductImage
    ) => {
        if (!activeCart.value) {
            await createCart();
        }

        try {
            const { data: dataCart } = await useApi<{
                data: Cart;
            }>(`/api/cart/${activeCart.value?.id}`, {
                method: "PUT",
                body: {
                    variantId,
                    quantity,
                    imageUrl: image.url,
                },
            });

            activeCart.value = dataCart;

            useNotification({
                message: `${selectedProduct.value?.title} added to cart`,
                type: NotificationType.Success,
                image: selectedProduct.value?.images[0].url,
            });

            modalStore.toggleModal(DeskType.ProductItem);
        } catch (err: any) {
            const error = err.response as ApiError;
            useNotification({
                message: error._data.message ?? "Failed to add product to cart",
                type: NotificationType.Error,
            });

            // we need to delete the temporary product item from the cart
            modalStore.handleCloseModal(DeskType.ProductItem);
        }
    };

    const removeItemFromCart = async (cartItem: CartItem) => {
        if (!activeCart.value) return;

        try {
            await useApi<{
                data: Cart;
            }>(`/api/cart/${activeCart.value?.id}/cart-item/${cartItem.id}`, {
                method: "DELETE",
            });

            activeCart.value.items = activeCart.value.items.filter(
                (item) => item.id !== cartItem.id
            );

            useNotification({
                message: "Variant removed from cart",
                type: NotificationType.Success,
                image: cartItem.imageUrl,
            });
        } catch (err: any) {
            const error = err.response as ApiError;
            useNotification({
                message:
                    error._data.message ?? "Failed to remove item from cart",
                type: NotificationType.Error,
            });
        }
    };

    const getCheckoutUrl = async (): Promise<void> => {
        if (!activeCart.value) return;

        isCartUrlFetching.value = true;

        try {
            const response = await useApi<{ checkout_url: string }>(
                `/api/cart/${activeCart.value.id}/checkout-url`,
                {
                    method: "POST",
                }
            );

            if (response.checkout_url) {
                window.location.href = response.checkout_url;
            }
        } catch (err: any) {
            const error = err.response as ApiError;
            useNotification({
                message: error._data.message ?? "Failed to get checkout URL",
                type: NotificationType.Error,
            });
        } finally {
            isCartUrlFetching.value = false;
        }
    };

    return {
        products,
        activeCart,
        selectedProduct,
        selectedProductId,
        isCartUrlFetching,
        temporaryCartItems,
        selectedCategory,
        fetchProducts,
        fetchCart,
        createCart,
        addProductToCart,
        removeItemFromCart,
        getCheckoutUrl,
    };
});
