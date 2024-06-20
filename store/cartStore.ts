import { useCustomFetch } from "~/services/useApiFetch";
import type { Cart, Product } from "~/types/cartTypes";

export const useCartStore = defineStore("cart", () => {
    const products = ref<Product[] | undefined>(undefined);
    const activeCart = ref<Cart | undefined>(undefined);

    const fetchProducts = async () => {
        const { data: dataProducts } = await useCustomFetch<{
            data: Product[];
        }>("/api/products");

        products.value = dataProducts.value?.data;
    };

    const fetchCart = async () => {
        const { data: dataCart } = await useCustomFetch<{
            data: Cart;
        }>("/api/cart");

        activeCart.value = dataCart.value?.data;
    };

    const createCart = async () => {
        const { data: dataCart } = await useCustomFetch<{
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

        // await useCustomFetch("/api/cart/items", {
        //     method: "PATCH",
        //     body:
        // });
    };

    return {
        products,
        activeCart,
        fetchProducts,
        fetchCart,
        createCart,
    };
});
