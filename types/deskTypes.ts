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
    stayInBrowserContext?: boolean;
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
    ProductItem = "product-item",
    Credits = "credits",
    Irko = "irko",
    Amne = "amne",
    Femtogo = "femtogo",
    Stalgamin = "stalgamin",

    // Readonly purposes to dissociate browser content type
    Shop = "shop",
}

type BrowserContentTypeKeys = "SpkBrowser" | "Shop";

type BrowserContentType = {
    [K in BrowserContentTypeKeys]: DeskType;
};

type BrowserUrlType = {
    [K in DeskType]: string;
};

export const BrowserContentTypes = {
    SpkBrowser: DeskType.SpkBrowser,
    Shop: DeskType.Shop,
} as BrowserContentType;

export const BrowserUrls = {
    [DeskType.Shop]: "www.searchpk.com/spk_supply",
    [DeskType.SpkBrowser]: "www.searchpk.com",
} as BrowserUrlType;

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
            label: "SPK Supply",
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
            icon: "/img/player-img.png",
        },
    ],
    [
        DeskType.Amne,
        {
            type: DeskType.Amne,
            label: "Amne",
            icon: "/img/player-img.png",
        },
    ],
    [
        DeskType.Femtogo,
        {
            type: DeskType.Femtogo,
            label: "Femtogo",
            icon: "/img/player-img.png",
        },
    ],
    [
        DeskType.Stalgamin,
        {
            type: DeskType.Stalgamin,
            label: "stalgamin",
            icon: "/img/player-img.png",
        },
    ],
]);

const setIconInitialPosition = (): Position => ({
    x: 0,
    y: 0,
});

export enum DeskIconLabel {
    SpkConsole = "spk_console",
    SpkPlayer = "spk_player",
    SpkBrowser = "spk_browser",
    SpkSupply = "spk_supply",
    Credits = "©redits",
}

export const deskIcons: DeskIcon[] = [
    {
        id: DeskType.Terminal,
        label: DeskIconLabel.SpkConsole,
        src: "/img/terminal-img.png",
        alt: "Terminal Icon",
        isFocused: false,
        isShortcut: true,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.Player,
        label: DeskIconLabel.SpkPlayer,
        src: "/img/player-img.png",
        alt: "Player Icon",
        isFocused: false,
        isShortcut: true,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.SpkBrowser,
        label: DeskIconLabel.SpkBrowser,
        src: "/img/browser-img.png",
        alt: "browser Icon",
        isFocused: false,
        isShortcut: true,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.Shop,
        label: DeskIconLabel.SpkSupply,
        src: "/img/shop-img.png",
        alt: "browser Icon",
        isFocused: false,
        isShortcut: true,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.Credits,
        label: DeskIconLabel.Credits,
        src: "/img/credits-img.png",
        alt: "credits Icon",
        isFocused: false,
        isShortcut: false,
        position: setIconInitialPosition(),
    },
];
