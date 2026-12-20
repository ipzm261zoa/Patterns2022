import {Anime} from "../models/Anime.js";

export const ANIME_TYPES = ['series', 'movie', 'ova'];

export class AnimeValidationError extends Error {
    constructor(field, message) {
        super(message);
        this.name = 'AnimeValidationError';
        this.field = field;
    }
}

/**
 * Патерн "Будівельник".
 * Аніме має багато необов'язкових полів, тому об'єкт складається покроково,
 * а build() перевіряє, що всі обов'язкові поля задано коректно.
 */
export class AnimeBuilder {
    #data = {genres: []};

    setTitle(title) {
        this.#data.title = String(title).trim();
        return this;
    }

    setType(type) {
        this.#data.type = type;
        return this;
    }

    setYear(year) {
        this.#data.year = Number(year);
        return this;
    }

    setEpisodes(episodes) {
        this.#data.episodes = Number(episodes);
        return this;
    }

    setDuration(minutes) {
        this.#data.duration = Number(minutes);
        return this;
    }

    addGenre(genre) {
        const value = String(genre).trim();
        if (value !== '' && !this.#data.genres.includes(value)) {
            this.#data.genres.push(value);
        }
        return this;
    }

    setScore(score) {
        this.#data.score = Number(score);
        return this;
    }

    build() {
        const d = this.#data;
        if (!d.title) {
            throw new AnimeValidationError('title', 'Вкажіть назву аніме');
        }
        if (!ANIME_TYPES.includes(d.type)) {
            throw new AnimeValidationError('type', 'Невідомий тип аніме');
        }
        if (!Number.isInteger(d.year) || d.year < 1917 || d.year > 2100) {
            throw new AnimeValidationError('year', 'Рік має бути цілим числом від 1917 до 2100');
        }
        if (d.type === 'movie') {
            if (!Number.isInteger(d.duration) || d.duration <= 0) {
                throw new AnimeValidationError('duration', 'Для фільму вкажіть тривалість у хвилинах');
            }
        } else if (!Number.isInteger(d.episodes) || d.episodes <= 0) {
            throw new AnimeValidationError('episodes', 'Вкажіть кількість епізодів');
        }
        if (d.score !== undefined && (Number.isNaN(d.score) || d.score < 0 || d.score > 10)) {
            throw new AnimeValidationError('score', 'Оцінка має бути від 0 до 10');
        }
        return new Anime({
            title: d.title,
            type: d.type,
            year: d.year,
            episodes: d.type === 'movie' ? null : d.episodes,
            duration: d.type === 'movie' ? d.duration : null,
            genres: [...d.genres],
            score: d.score ?? null
        });
    }
}
