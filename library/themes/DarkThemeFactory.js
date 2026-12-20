import {ThemeFactory} from "./ThemeFactory.js";
import {DarkButton} from "./elements/ThemeButton.js";
import {DarkBadge} from "./elements/ThemeBadge.js";

export class DarkThemeFactory extends ThemeFactory {
    get name() {
        return 'dark';
    }

    createButton(label, onClick, options = {}) {
        const button = new DarkButton({label, onClick, ...options});
        button.build();
        return button.getDOMElement();
    }

    createBadge(text) {
        const badge = new DarkBadge({text});
        badge.build();
        return badge.getDOMElement();
    }

    cardClass() {
        return 'card-dark';
    }
}
