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
import { NotificationType } from "~/types/notificationType";

export const useCartStore = defineStore("cart", () => {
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

    const fetchProducts = async () => {
        // TODO wrap this in a try/catch block after implementing error handling
        const { data: dataProducts } = await useApi<{
            data: Product[];
        }>("/api/products");

        products.value = dataProducts.value?.data as Product[];
    };

    const fetchCart = async () => {
        if (!!activeCart.value) return;

        const { data: dataCart } = await useApi<{
            data: Cart;
        }>("/api/cart");

        activeCart.value = dataCart.value?.data;
    };

    const createCart = async () => {
        const { data: dataCart } = await useApi<{
            data: Cart;
        }>("/api/cart", {
            method: "POST",
        });

        temporaryCartItems.value = [];
        activeCart.value = dataCart.value?.data;
    };

    const addProductToCart = async (
        quantity: number,
        variantId: number,
        image: ProductImage
    ) => {
        if (!activeCart.value) {
            await createCart();
        }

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

        activeCart.value = dataCart.value?.data;
    };

    const removeItemFromCart = async (cartItem: CartItem) => {
        if (!activeCart.value) return;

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
    };

    const getCheckoutUrl = async (): Promise<void> => {
        if (!activeCart.value) return;

        isCartUrlFetching.value = true;

        const response = await useApi<{ checkout_url: string }>(
            `/api/cart/${activeCart.value.id}/checkout-url`,
            {
                method: "POST",
            }
        );

        isCartUrlFetching.value = false;

        if (response.data.value?.checkout_url) {
            window.location.href = response.data.value.checkout_url;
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
