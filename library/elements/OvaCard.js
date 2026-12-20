import {AnimeCard} from "./AnimeCard.js";

export class OvaCard extends AnimeCard {
    typeLabel() {
        return 'OVA';
    }

    details() {
        return `${this.params.anime.episodes} еп. на диску`;
    }
}
