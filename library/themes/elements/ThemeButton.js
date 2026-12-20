import {DOM} from "../../DOM.js";
import {PageElement} from "../../elements/PageElement.js";

export class LightButton extends PageElement {
    build() {
        this.domElement = DOM.tag({
            name: 'button',
            class: ['btn', 'btn-light'],
            attributes: {type: 'button'},
            events: {click: this.params.onClick},
            content: this.params.label
        });
    }
}

export class DarkButton extends PageElement {
    build() {
        this.domElement = DOM.tag({
            name: 'button',
            class: ['btn', 'btn-dark'],
            attributes: {type: 'button'},
            events: {click: this.params.onClick},
            content: this.params.label.toUpperCase()
        });
    }
}
