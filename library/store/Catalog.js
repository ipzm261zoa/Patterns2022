/**
 * Патерн "Одинак".
 * Каталог аніме існує в застосунку в одному екземплярі: форма, картки
 * і кнопки працюють з тим самим списком через Catalog.getInstance().
 */
export class Catalog {
    static #instance = null;
    static #creating = false;

    #items = [];
    #nextId = 1;
    #listeners = [];

    constructor() {
        if (!Catalog.#creating) {
            throw new Error('Використовуйте Catalog.getInstance()');
        }
    }

    static getInstance() {
        if (Catalog.#instance === null) {
            Catalog.#creating = true;
            Catalog.#instance = new Catalog();
            Catalog.#creating = false;
        }
        return Catalog.#instance;
    }

    add(anime) {
        anime.id = this.#nextId++;
        this.#items.push(anime);
        this.#notify();
        return anime;
    }

    remove(id) {
        this.#items = this.#items.filter((anime) => anime.id !== id);
        this.#notify();
    }

    findById(id) {
        return this.#items.find((anime) => anime.id === id) ?? null;
    }

    all() {
        return [...this.#items];
    }

    subscribe(listener) {
        this.#listeners.push(listener);
    }

    #notify() {
        this.#listeners.forEach((listener) => listener(this.all()));
    }
}
