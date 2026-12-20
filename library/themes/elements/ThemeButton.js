import {DOM} from "../../DOM.js";
import {PageElement} from "../../elements/PageElement.js";

function buttonAttributes(params) {
    const attributes = {type: 'button'};
    if (params.ariaLabel) {
        attributes['aria-label'] = params.ariaLabel;
    }
    return attributes;
}

export class LightButton extends PageElement {
    build() {
        this.domElement = DOM.tag({
            name: 'button',
            class: ['btn', 'btn-light', ...(this.params.variant ? [`btn-${this.params.variant}`] : [])],
            attributes: buttonAttributes(this.params),
            events: {click: this.params.onClick},
            content: this.params.label
        });
    }
}

export class DarkButton extends PageElement {
    build() {
        this.domElement = DOM.tag({
            name: 'button',
            class: ['btn', 'btn-dark', ...(this.params.variant ? [`btn-${this.params.variant}`] : [])],
            attributes: buttonAttributes(this.params),
            events: {click: this.params.onClick},
            content: this.params.label.toUpperCase()
        });
    }
}
