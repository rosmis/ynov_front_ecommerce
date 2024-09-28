import { api } from "~/services/api";
import { useApi } from "~/services/useApiFetch";
import type { Cart, Product } from "~/types/cartTypes";

export const useCartStore = defineStore("cart", () => {
    const products = ref<Product[] | undefined>(undefined);
    const activeCart = ref<Cart | undefined>(undefined);

    const fetchProducts = async () => {
        const { data: dataProducts } = await useApi<{
            data: Product[];
        }>("/api/products");

        products.value = dataProducts.value?.data;
    };

    const fetchCart = async () => {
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

    const addProductToCart = async (variantId: number) => {
        if (!activeCart.value) {
            await createCart();
        }

        const cartItemsPayload = activeCart.value?.items.map((item) => {
            return {
                variantId: item.id,
                quantity: item.quantity,
                productId: item.id,
            };
        });

        const reponse = api.post(`/api/cart/${activeCart.value?.id}`, {});

        console.log(reponse);
    };

    return {
        products,
        activeCart,
        fetchProducts,
        fetchCart,
        createCart,
        addProductToCart,
    };
});
