import { useApi } from "~/services/useApiFetch";
import type {
    Cart,
    CartItem,
    Product,
    ProductImage,
    ProductVariant,
} from "~/types/cartTypes";

export const useCartStore = defineStore("cart", () => {
    const products = ref<Product[]>([]);
    const activeCart = ref<Cart>();
    const selectedProduct = ref<Product>();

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

    const addProductToCart = async (
        quantity: number,
        variant: ProductVariant,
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
                variantId: variant.id,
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

        await fetchCart();
    };

    return {
        products,
        activeCart,
        selectedProduct,
        fetchProducts,
        fetchCart,
        createCart,
        addProductToCart,
        removeItemFromCart,
    };
});
