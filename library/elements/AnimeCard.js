import {DOM} from "../DOM.js";
import {PageElement} from "./PageElement.js";

export class AnimeCard extends PageElement {
    typeLabel() {
        throw new Error('Картка має повернути назву типу');
    }

    details() {
        throw new Error('Картка має повернути опис');
    }

    build() {
        const {anime, theme, onClone, onRemove} = this.params;
        const score = anime.score === null ? 'без оцінки' : `оцінка ${anime.score}`;
        this.domElement = DOM.tag({
            name: 'div',
            class: ['card', `card-${anime.type}`, theme.cardClass()],
            attributes: {'data-id': anime.id},
            content: [
                DOM.tag({
                    name: 'div', class: 'card-head',
                    content: [
                        DOM.tag({name: 'div', class: 'card-title', content: anime.title}),
                        theme.createBadge(this.typeLabel())
                    ]
                }),
                DOM.tag({name: 'div', class: 'card-info', content: `${anime.year} · ${this.details()} · ${score}`}),
                DOM.tag({
                    name: 'div', class: 'card-genres',
                    content: anime.genres.map((genre) => theme.createBadge(genre))
                }),
                DOM.tag({
                    name: 'div', class: 'card-actions',
                    content: [
                        theme.createButton('Клонувати', () => onClone(anime.id)),
                        theme.createButton('Видалити', () => onRemove(anime.id))
                    ]
                })
            ]
        });
    }
}
