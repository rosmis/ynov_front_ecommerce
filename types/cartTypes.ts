export interface Product {
    id: number;
    title: string;
    type: ProductType;
    description: string;
    variants: ProductVariant[];
    images: ProductImage[];
}

export interface ProductVariant {
    id: number;
    title: string;
    price: number;
    quantityAvailable: number;
}

export enum ProductType {
    TShirt = "tshirts",
    Sweatshirt = "sweatshirts",
    Jacket = "jackets",
    Pants = "pants",
    Gloves = "gloves",
    Headwear = "headwear",
    Shoes = "shoes",
    Accessories = "accessories",
}

export interface ProductVariantWithImage extends ProductVariant {
    productId: number;
    productTitle: string;
    imageUrl: string;
}

export interface ProductImage {
    id: number;
    url: string;
    alt?: string;
    mediaContentType?: string;
}

export enum DragState {
    Added = "added",
    Removed = "removed",
}

export interface DragCartItem {
    element: ProductVariantWithImage | CartItem;
}

export type DragEvent = {
    [K in DragState]?: DragCartItem;
};

export enum CartStatus {
    Pending = "pending",
    Completed = "completed",
    Canceled = "canceled",
}

export interface Cart {
    id: number;
    status: CartStatus;
    items: CartItem[];
}

export interface CartItem {
    id: number;
    quantity: number;
    imageUrl: string;
    variant: ProductVariant;
}

export interface ProductCategory {
    title: ProductType | "all";
    iconPath: string;
}

export const productCategories: ProductCategory[] = [
    {
        title: "all",
        iconPath: "img/categories/all.webp",
    },
    {
        title: ProductType.TShirt,
        iconPath: "img/categories/tshirts.webp",
    },
    {
        title: ProductType.Sweatshirt,
        iconPath: "img/categories/sweatshirts.webp",
    },
    {
        title: ProductType.Jacket,
        iconPath: "img/categories/jackets.webp",
    },
    {
        title: ProductType.Pants,
        iconPath: "img/categories/pants.webp",
    },
    {
        title: ProductType.Gloves,
        iconPath: "img/categories/gloves.webp",
    },
    {
        title: ProductType.Headwear,
        iconPath: "img/categories/headwear.webp",
    },
    {
        title: ProductType.Shoes,
        iconPath: "img/categories/footwear.webp",
    },
    {
        title: ProductType.Accessories,
        iconPath: "img/categories/accessories.webp",
    },
];
