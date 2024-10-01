import { api } from "~/services/api";
import { useApi } from "~/services/useApiFetch";
import type { Cart, CartItem, Product } from "~/types/cartTypes";

export const useCartStore = defineStore("cart", () => {
    const products = ref<Product[]>([]);
    const activeCart = ref<Cart>();

    const fetchProducts = async () => {
        if (products.value.length) return;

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

        activeCart.value = dataCart.value?.data;
    };

    const addProductToCart = async (product: Product) => {
        if (!activeCart.value) {
            await createCart();
        }

        const { data: dataCart } = await useApi<{
            data: Cart;
        }>(`/api/cart/${activeCart.value?.id}`, {
            method: "PUT",
            body: {
                variantId: product.variants[0].id,
                quantity: 1,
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

        await fetchCart();
    };

    return {
        products,
        activeCart,
        fetchProducts,
        fetchCart,
        createCart,
        addProductToCart,
        removeItemFromCart,
    };
});
