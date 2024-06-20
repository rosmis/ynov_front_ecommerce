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

export interface ProductImage {
    id: number;
    url: string;
    alt?: string;
    mediaContentType?: string;
}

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
    variant: ProductVariant;
}
