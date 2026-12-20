import {AnimeCard} from "./AnimeCard.js";

export class SeriesCard extends AnimeCard {
    typeLabel() {
        return 'Серіал';
    }

    details() {
        return `${this.params.anime.episodes} еп.`;
    }
}
