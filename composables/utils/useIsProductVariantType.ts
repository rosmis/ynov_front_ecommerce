import type { CartItem, ProductVariantWithImage } from "~/types/cartTypes";

export const useIsProductVariantType = (
    product: ProductVariantWithImage | CartItem
): product is ProductVariantWithImage =>
    (product as ProductVariantWithImage).price !== undefined;
