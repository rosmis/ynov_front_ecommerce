export interface DeskIcon {
    id: DeskType;
    // id: keyof DeskType;
    label: string;
    src: string;
    alt: string;
    isFocused: boolean;
    isShortcut: boolean;
}

export interface AppModal {
    type: DeskType;
    label: string;
    icon: string;
}

export enum DeskType {
    Terminal = "terminal",
    Player = "player",
    SpkBrowser = "spk-browser",
    Shop = "shop",
    ProductItem = "product-item",
    Credits = "credits",
}

export const appModals: AppModal[] = [
    {
        type: DeskType.Terminal,
        label: "Terminal",
        icon: "/img/terminal-img.png",
    },
    {
        type: DeskType.Player,
        label: "Player",
        icon: "/img/player-img.png",
    },
    {
        type: DeskType.SpkBrowser,
        label: "SPK Browser",
        icon: "/img/browser-img.png",
    },
    {
        type: DeskType.Shop,
        label: "SPK Shop",
        icon: "/img/shop-img.png",
    },
    {
        type: DeskType.ProductItem,
        label: "Product item",
        icon: "/img/browser-img.png",
    },
    {
        type: DeskType.Credits,
        label: "©redits",
        icon: "/img/credits-img.png",
    },
];

export const appModalsMap = new Map<DeskType, AppModal>([
    [DeskType.Terminal, appModals[0]],
    [DeskType.Player, appModals[1]],
    [DeskType.SpkBrowser, appModals[2]],
    [DeskType.Shop, appModals[3]],
    [DeskType.ProductItem, appModals[4]],
    [DeskType.Credits, appModals[5]],
]);

export const deskIcons: DeskIcon[] = [
    {
        id: DeskType.Terminal,
        label: "spk_console",
        src: "/img/terminal-img.png",
        alt: "Terminal Icon",
        isFocused: false,
        isShortcut: true,
    },
    {
        id: DeskType.Player,
        label: "spk_player",
        src: "/img/player-img.png",
        alt: "Player Icon",
        isFocused: false,
        isShortcut: true,
    },
    {
        id: DeskType.SpkBrowser,
        label: "SPK Browser",
        src: "/img/browser-img.png",
        alt: "browser Icon",
        isFocused: false,
        isShortcut: true,
    },
    {
        id: DeskType.Shop,
        label: "SPK Shop",
        src: "/img/shop-img.png",
        alt: "browser Icon",
        isFocused: false,
        isShortcut: true,
    },
    {
        id: DeskType.ProductItem,
        label: "SPK Shop",
        src: "/img/browser-img.png",
        alt: "browser Icon",
        isFocused: false,
        isShortcut: true,
    },
    {
        id: DeskType.Credits,
        label: "©redits",
        src: "/img/credits-img.png",
        alt: "credits Icon",
        isFocused: false,
        isShortcut: true,
    },
];
