export class DOM {
    static tag(params) {
        const element = document.createElement(params.name);
        if (typeof params.class === 'string') {
            element.classList.add(params.class);
        }
        if (params.class instanceof Array) {
            params.class.forEach((elem) => element.classList.add(elem));
        }
        if (params.attributes !== undefined) {
            for (const attrName in params.attributes) {
                element.setAttribute(attrName, params.attributes[attrName]);
            }
        }
        if (params.events !== undefined) {
            for (const eventName in params.events) {
                element.addEventListener(eventName, params.events[eventName]);
            }
        }
        if (typeof params.content === 'string' || typeof params.content === 'number') {
            element.textContent = String(params.content);
        }
        if (params.content instanceof Array) {
            params.content.forEach((elem) => element.appendChild(elem));
        }
        if (params.content instanceof HTMLElement) {
            element.appendChild(params.content);
        }
        return element;
    }
}
