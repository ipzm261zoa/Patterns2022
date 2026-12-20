/**
 * Патерн "Фабричний метод".
 * Базовий творець знає, як вбудувати картку в сторінку, але не знає,
 * яку саме картку створювати: це вирішує фабричний метод create()
 * у підкласах для серіалу, фільму та OVA.
 */
export class CardCreator {
    create(params) {
        throw new Error('Фабричний метод create() має бути реалізований у підкласі');
    }

    createAndAppendTo(domElement, params) {
        const element = this.create(params);
        element.build();
        domElement.appendChild(element.getDOMElement());
        return element;
    }
}
