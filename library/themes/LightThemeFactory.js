import {ThemeFactory} from "./ThemeFactory.js";
import {LightButton} from "./elements/ThemeButton.js";
import {LightBadge} from "./elements/ThemeBadge.js";

export class LightThemeFactory extends ThemeFactory {
    get name() {
        return 'light';
    }

    createButton(label, onClick, options = {}) {
        const button = new LightButton({label, onClick, ...options});
        button.build();
        return button.getDOMElement();
    }

    createBadge(text) {
        const badge = new LightBadge({text});
        badge.build();
        return badge.getDOMElement();
    }

    cardClass() {
        return 'card-light';
    }
}
