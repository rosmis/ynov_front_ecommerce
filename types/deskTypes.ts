export interface DeskIcon {
    id: DeskType;
    // id: keyof DeskType;
    label: string;
    src: string;
    alt: string;
    isFocused: boolean;
}

export interface AppModal {
    id: DeskType;
    label: string;
    icon: string;
}

export enum DeskType {
    Terminal = "terminal",
    Player = "player",
    SpkBrowser = "spk-browser",
    Shop = "shop",
    ProductItem = "product-item",
}

export const appModals: AppModal[] = [
    {
        id: DeskType.Terminal,
        label: "Terminal",
        icon: "/img/terminal-img.png",
    },
    {
        id: DeskType.Player,
        label: "Player",
        icon: "/img/player-img.png",
    },
    {
        id: DeskType.SpkBrowser,
        label: "SPK Browser",
        icon: "/img/browser-img.png",
    },
    {
        id: DeskType.Shop,
        label: "SPK Shop",
        icon: "/img/browser-img.png",
    },
    {
        id: DeskType.ProductItem,
        label: "Product item",
        icon: "/img/browser-img.png",
    },
];

export const deskIcons: DeskIcon[] = [
    {
        id: DeskType.Terminal,
        label: "spk_console",
        src: "/img/terminal-img.png",
        alt: "Terminal Icon",
        isFocused: false,
    },
    {
        id: DeskType.Player,
        label: "spk_player",
        src: "/img/player-img.png",
        alt: "Player Icon",
        isFocused: false,
    },
    {
        id: DeskType.SpkBrowser,
        label: "SPK Browser",
        src: "/img/browser-img.png",
        alt: "browser Icon",
        isFocused: false,
    },
    {
        id: DeskType.Shop,
        label: "SPK Shop",
        src: "/img/browser-img.png",
        alt: "browser Icon",
        isFocused: false,
    },
];
