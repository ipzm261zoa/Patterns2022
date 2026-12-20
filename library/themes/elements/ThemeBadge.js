import {DOM} from "../../DOM.js";
import {PageElement} from "../../elements/PageElement.js";

export class LightBadge extends PageElement {
    build() {
        this.domElement = DOM.tag({name: 'span', class: ['badge', 'badge-light'], content: this.params.text});
    }
}

export class DarkBadge extends PageElement {
    build() {
        this.domElement = DOM.tag({name: 'span', class: ['badge', 'badge-dark'], content: `#${this.params.text}`});
    }
}
