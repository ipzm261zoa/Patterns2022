export class PageElement {
    domElement;
    params;

    constructor(params) {
        this.params = params;
    }

    build() {
        throw new Error('Метод build() має бути реалізований у підкласі');
    }

    getDOMElement() {
        return this.domElement;
    }
}
