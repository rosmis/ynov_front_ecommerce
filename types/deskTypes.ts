export interface DeskIcon {
    id: DeskType;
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
    Terminal = "spk_console",
    Player = "spk_player",
    SpkBrowser = "spk-browser",
    ProductItem = "product-item",
    Credits = "credits",
    Cgv = "Cgv",
    LegalNotice = "LegalNotice",
    Irko = "irko",
    Amne = "amne",
    Femtogo = "femtogo",
    Giacoshi = "giacoshi",
    Album = "Album",

    // Readonly purposes to dissociate browser content type
    Shop = "Shop",
    Error = "Error",
}

type BrowserContentTypeKeys = "SpkBrowser" | "Shop" | 'Error' | 'Album';

type BrowserContentType = {
    [K in BrowserContentTypeKeys]: DeskType;
};

type BrowserUrlType = {
    [K in DeskType]: string;
};

export const BrowserContentTypes = {
    SpkBrowser: DeskType.SpkBrowser,
    Shop: DeskType.Shop,
    Error: DeskType.Error,
    Album: DeskType.Album,
} as BrowserContentType;

export const BrowserUrls = {
    [DeskType.Shop]: "www.spknetwork.com/spk_supply",
    [DeskType.SpkBrowser]: "www.spknetwork.com",
    [DeskType.Error]: "www.spknetwork.com/404",
    [DeskType.Album]: "www.spknetwork.com/ALSNYTBVQIHUGMEDPFJWRZXKOC",
} as BrowserUrlType;

export const appModalMapTypes = new Map<DeskType, AppModal>([
    [
        DeskType.Terminal,
        {
            type: DeskType.Terminal,
            label: "Terminal",
            icon: "/img/terminal-img.webp",
        },
    ],
    [
        DeskType.Player,
        {
            type: DeskType.Player,
            label: "Player",
            icon: "/img/player-img.webp",
        },
    ],
    [
        DeskType.SpkBrowser,
        {
            type: DeskType.SpkBrowser,
            label: "SPK Network",
            icon: "/img/browser-img.webp",
        },
    ],
    [
        DeskType.Album,
        {
            type: DeskType.Album,
            label: "SPK Album",
            icon: "/img/browser-img.webp",
        },
    ],
    [
        DeskType.Error,
        {
            type: DeskType.Error,
            label: "SPK Network",
            icon: "/img/browser-img.webp",
        },
    ],
    [
        DeskType.Shop,
        {
            type: DeskType.Shop,
            label: "SPK Supply",
            icon: "/img/shop-img.webp",
        },
    ],
    [
        DeskType.ProductItem,
        {
            type: DeskType.ProductItem,
            label: "Product item",
            icon: "/img/shop-img.webp",
        },
    ],
    [
        DeskType.Credits,
        {
            type: DeskType.Credits,
            label: "©redits",
            icon: "/img/credits-img.webp",
        },
    ],
    [
        DeskType.Cgv,
        {
            type: DeskType.Cgv,
            label: "General conditions",
            icon: "/img/programs-img.webp",
        },
    ],
    [
        DeskType.LegalNotice,
        {
            type: DeskType.LegalNotice,
            label: "Legal Notice",
            icon: "/img/programs-img.webp",
        },
    ],
    [
        DeskType.Irko,
        {
            type: DeskType.Irko,
            label: "Irko",
            icon: "/img/player-img.webp",
        },
    ],
    [
        DeskType.Amne,
        {
            type: DeskType.Amne,
            label: "Amne",
            icon: "/img/player-img.webp",
        },
    ],
    [
        DeskType.Femtogo,
        {
            type: DeskType.Femtogo,
            label: "Femtogo",
            icon: "/img/player-img.webp",
        },
    ],
    [
        DeskType.Giacoshi,
        {
            type: DeskType.Giacoshi,
            label: "giacoshi",
            icon: "/img/player-img.webp",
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
    SpkBrowser = "spk_network",
    SpkSupply = "spk_supply",
    Credits = "©redits",
    Cgv = "General conditions",
    LegalNotice = "Legal notice",
}

export const deskIcons: DeskIcon[] = [
    {
        id: DeskType.Terminal,
        label: DeskIconLabel.SpkConsole,
        src: "/img/terminal-img.webp",
        alt: "Terminal Icon",
        isFocused: false,
        isShortcut: true,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.Player,
        label: DeskIconLabel.SpkPlayer,
        src: "/img/player-img.webp",
        alt: "Player Icon",
        isFocused: false,
        isShortcut: true,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.SpkBrowser,
        label: DeskIconLabel.SpkBrowser,
        src: "/img/browser-img.webp",
        alt: "browser Icon",
        isFocused: false,
        isShortcut: true,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.Shop,
        label: DeskIconLabel.SpkSupply,
        src: "/img/shop-img.webp",
        alt: "browser Icon",
        isFocused: false,
        isShortcut: true,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.Credits,
        label: DeskIconLabel.Credits,
        src: "/img/credits-img.webp",
        alt: "credits Icon",
        isFocused: false,
        isShortcut: false,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.Cgv,
        label: DeskIconLabel.Cgv,
        src: "/img/programs-img.webp",
        alt: "Cgv Icon",
        isFocused: false,
        isShortcut: false,
        position: setIconInitialPosition(),
    },
    {
        id: DeskType.LegalNotice,
        label: DeskIconLabel.LegalNotice,
        src: "/img/programs-img.webp",
        alt: "LegalNotice Icon",
        isFocused: false,
        isShortcut: false,
        position: setIconInitialPosition(),
    },
];
