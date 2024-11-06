export interface DeskIcon {
    id: DeskType;
    // id: keyof DeskType;
    label: string;
    src: string;
    alt: string;
    position: Position;
    isFocused: boolean;
    isShortcut: boolean;
}

export interface AppModal {
    type: DeskType;
    label: string;
    icon: string;
}

export interface Position {
    x: number;
    y: number;
}

export interface AppModalMeta extends AppModal {
    productVariantId?: number;
    selectedQuantity?: number;
    minimizeLeftPosition?: number;
}

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: Date | null;
    created_at: Date | null;
    updated_at: Date | null;
}

export enum DeskType {
    Terminal = "terminal",
    Player = "player",
    SpkBrowser = "spk-browser",
    Shop = "shop",
    ProductItem = "product-item",
    Credits = "credits",
    Irko = "irko",
    Amne = "amne",
    Femtogo = "femtogo",
    Snorunt = "snorunt",
}

export const appModalMapTypes = new Map<DeskType, AppModal>([
    [
        DeskType.Terminal,
        {
            type: DeskType.Terminal,
            label: "Terminal",
            icon: "/img/terminal-img.png",
        },
    ],
    [
        DeskType.Player,
        {
            type: DeskType.Player,
            label: "Player",
            icon: "/img/player-img.png",
        },
    ],
    [
        DeskType.SpkBrowser,
        {
            type: DeskType.SpkBrowser,
            label: "SPK Browser",
            icon: "/img/browser-img.png",
        },
    ],
    [
        DeskType.Shop,
        {
            type: DeskType.Shop,
            label: "SPK Shop",
            icon: "/img/shop-img.png",
        },
    ],
    [
        DeskType.ProductItem,
        {
            type: DeskType.ProductItem,
            label: "Product item",
            icon: "/img/browser-img.png",
        },
    ],
    [
        DeskType.Credits,
        {
            type: DeskType.Credits,
            label: "©redits",
            icon: "/img/credits-img.png",
        },
    ],
    [
        DeskType.Irko,
        {
            type: DeskType.Irko,
            label: "Irko",
            icon: "/img/utility_pp_irko.png",
        },
    ],
    [
        DeskType.Amne,
        {
            type: DeskType.Amne,
            label: "Amne",
            icon: "/img/utility_pp_amne.png",
        },
    ],
    [
        DeskType.Femtogo,
        {
            type: DeskType.Femtogo,
            label: "Femtogo",
            icon: "/img/utility_pp_femtogo.png",
        },
    ],
    [
        DeskType.Snorunt,
        {
            type: DeskType.Snorunt,
            label: "Snorunt",
            icon: "/img/utility_pp_snorunt.png",
        },
    ],
]);

const setIconInitialPosition = (): Position => ({
    x: 0,
    y: 0,
});

export const deskIcons: DeskIcon[] = [
    {
        id: DeskType.Terminal,
        label: "spk_console",
        src: "/img/terminal-img.png",
        alt: "Terminal Icon",
        isFocused: false,
        isShortcut: true,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.Player,
        label: "spk_player",
        src: "/img/player-img.png",
        alt: "Player Icon",
        isFocused: false,
        isShortcut: true,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.SpkBrowser,
        label: "spk_browser",
        src: "/img/browser-img.png",
        alt: "browser Icon",
        isFocused: false,
        isShortcut: true,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.Shop,
        label: "spk_supply",
        src: "/img/shop-img.png",
        alt: "browser Icon",
        isFocused: false,
        isShortcut: true,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.Credits,
        label: "©redits",
        src: "/img/credits-img.png",
        alt: "credits Icon",
        isFocused: false,
        isShortcut: false,
        position: setIconInitialPosition(),
    },
];
