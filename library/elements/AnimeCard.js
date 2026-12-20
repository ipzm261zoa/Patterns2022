import {DOM} from "../DOM.js";
import {PageElement} from "./PageElement.js";

const SVG_NS = 'http://www.w3.org/2000/svg';

function hueOf(text) {
    let hash = 0;
    for (const char of text) {
        hash = (hash * 31 + char.codePointAt(0)) % 360;
    }
    return hash;
}

function initialsOf(title) {
    const words = title.replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
    return words.slice(0, 2).map((word) => word[0].toUpperCase()).join('') || '?';
}

function starIcon() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('fill', 'currentColor');
    path.setAttribute('d', 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z');
    svg.appendChild(path);
    return svg;
}

export class AnimeCard extends PageElement {
    typeLabel() {
        throw new Error('Картка має повернути назву типу');
    }

    details() {
        throw new Error('Картка має повернути опис');
    }

    build() {
        const {anime, theme, onClone, onRemove} = this.params;
        const poster = [
            DOM.tag({
                name: 'span', class: 'card-initials',
                attributes: {'aria-hidden': 'true'},
                content: initialsOf(anime.title)
            }),
            DOM.tag({name: 'div', class: 'card-type', content: theme.createBadge(this.typeLabel())})
        ];
        if (anime.score !== null) {
            const score = DOM.tag({
                name: 'span', class: 'card-score',
                attributes: {'aria-label': `Оцінка ${anime.score} з 10`}
            });
            score.append(starIcon(), DOM.tag({name: 'span', attributes: {'aria-hidden': 'true'}, content: anime.score}));
            poster.push(score);
        }
        this.domElement = DOM.tag({
            name: 'article',
            class: ['card', `card-${anime.type}`, theme.cardClass()],
            attributes: {'data-id': anime.id},
            content: [
                DOM.tag({
                    name: 'div', class: 'card-poster',
                    attributes: {style: `--hue: ${hueOf(anime.title)}`},
                    content: poster
                }),
                DOM.tag({
                    name: 'div', class: 'card-body',
                    content: [
                        DOM.tag({name: 'h3', class: 'card-title', content: anime.title}),
                        DOM.tag({name: 'p', class: 'card-info', content: `${anime.year} · ${this.details()}`}),
                        DOM.tag({
                            name: 'div', class: 'card-genres',
                            content: anime.genres.map((genre) => theme.createBadge(genre))
                        }),
                        DOM.tag({
                            name: 'div', class: 'card-actions',
                            content: [
                                theme.createButton('Клонувати', () => onClone(anime.id),
                                    {ariaLabel: `Клонувати ${anime.title}`}),
                                theme.createButton('Видалити', () => onRemove(anime.id),
                                    {ariaLabel: `Видалити ${anime.title}`, variant: 'danger'})
                            ]
                        })
                    ]
                })
            ]
        });
    }
}
