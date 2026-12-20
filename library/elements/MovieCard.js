import {AnimeCard} from "./AnimeCard.js";

export class MovieCard extends AnimeCard {
    typeLabel() {
        return 'Фільм';
    }

    details() {
        const minutes = this.params.anime.duration;
        return `${Math.floor(minutes / 60)} год ${minutes % 60} хв`;
    }
}
