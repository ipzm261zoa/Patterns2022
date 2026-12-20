/**
 * Патерн "Прототип".
 * Аніме вміє створювати власну копію через clone(), тож новий запис
 * (наприклад, наступний сезон) можна зробити з наявного, а не з нуля.
 */
export class Anime {
    constructor({id = null, title, type, year, episodes = null, duration = null, genres = [], score = null}) {
        this.id = id;
        this.title = title;
        this.type = type;
        this.year = year;
        this.episodes = episodes;
        this.duration = duration;
        this.genres = genres;
        this.score = score;
    }

    clone() {
        const copy = Object.create(Object.getPrototypeOf(this));
        Object.assign(copy, this);
        copy.id = null;
        copy.genres = [...this.genres];
        return copy;
    }
}
