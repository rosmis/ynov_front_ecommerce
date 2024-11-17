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
        iconPath: "img/categories/all.png",
    },
    {
        title: ProductType.TShirt,
        iconPath: "img/categories/tshirts.png",
    },
    {
        title: ProductType.Sweatshirt,
        iconPath: "img/categories/sweatshirts.png",
    },
    {
        title: ProductType.Jacket,
        iconPath: "img/categories/jackets.png",
    },
    {
        title: ProductType.Pants,
        iconPath: "img/categories/pants.png",
    },
    {
        title: ProductType.Gloves,
        iconPath: "img/categories/gloves.png",
    },
    {
        title: ProductType.Headwear,
        iconPath: "img/categories/headwear.png",
    },
    {
        title: ProductType.Shoes,
        iconPath: "img/categories/footwear.png",
    },
    {
        title: ProductType.Accessories,
        iconPath: "img/categories/accessories.png",
    },
];
