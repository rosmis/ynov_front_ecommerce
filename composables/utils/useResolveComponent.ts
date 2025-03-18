import type { Component } from "vue";
import type { DeskType as DeskTypeType } from "~/types/deskTypes";
import { DeskType } from "~/types/deskTypes";
import Terminal from "~/components/Ui/App/Terminal.vue";
import Iframe from "~/components/Ui/App/Iframe.vue";
import ProductItem from "~/components/Ui/App/ProductItem.vue";
import Credits from "~/components/Ui/App/Credits.vue";
import Player from "~/components/Ui/App/Player.vue";
import Browser from "~/components/Ui/App/Browser.vue";
import Cgv from "~/components/Ui/App/Cgv.vue";
import LegalNotice from "~/components/Ui/App/LegalNotice.vue";

export const useResolveComponent = (componentType: DeskTypeType): Component => {
    switch (componentType) {
        case DeskType.Terminal:
            return Terminal;
        case DeskType.ProductItem:
            return ProductItem;
        case DeskType.Credits:
            return Credits;
        case DeskType.Player:
            return Player;
        case DeskType.SpkBrowser:
            return Browser;
        case DeskType.Cgv:
            return Cgv;
        case DeskType.LegalNotice:
            return LegalNotice;
        default:
            return Iframe;
    }
};
