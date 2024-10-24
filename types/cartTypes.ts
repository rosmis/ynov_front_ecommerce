export interface Product {
    id: number;
    title: string;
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
    title: string;
    iconPath: string;
    isLocked: boolean;
}

export const productCategories: ProductCategory[] = [
    {
        title: "all",
        iconPath: "img/categories/all.png",
        isLocked: false,
    },
    {
        title: "tshirts",
        iconPath: "img/categories/tshirts.png",
        isLocked: false,
    },
    {
        title: "sweatshirts",
        iconPath: "img/categories/sweatshirts.png",
        isLocked: false,
    },
    {
        title: "jackets",
        iconPath: "img/categories/jackets.png",
        isLocked: false,
    },
    {
        title: "pants",
        iconPath: "img/categories/pants.png",
        isLocked: false,
    },
    {
        title: "gloves",
        iconPath: "img/categories/gloves.png",
        isLocked: false,
    },
    {
        title: "headwear",
        iconPath: "img/categories/headwear.png",
        isLocked: false,
    },
    {
        title: "shoes",
        iconPath: "img/categories/footwear.png",
        isLocked: false,
    },
    {
        title: "accessories",
        iconPath: "img/categories/accessories.png",
        isLocked: false,
    },
];
