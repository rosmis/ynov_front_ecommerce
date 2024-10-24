import type { CartItem, ProductVariantWithImage } from "~/types/cartTypes";

export const useIsCartItemType = (
    product: ProductVariantWithImage | CartItem
): product is CartItem => !Array.isArray((product as CartItem).imageUrl);
