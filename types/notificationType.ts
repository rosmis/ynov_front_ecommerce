export enum NotificationActionType {
    ProductAdded = "product-added",
    ProductDeleted = "product-deleted",
}

export enum NotificationType {
    Success = "success",
    Error = "error",
    Warning = "warning",
}

export interface Notification {
    type: NotificationType;
    message: string;
    image?: string;
}

export interface ApiError {
    _data: {
        message: string;
        errors: {
            [key: string]: string[];
        };
    };
}
