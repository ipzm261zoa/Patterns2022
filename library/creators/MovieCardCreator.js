import {CardCreator} from "./CardCreator.js";
import {MovieCard} from "../elements/MovieCard.js";

export class MovieCardCreator extends CardCreator {
    create(params) {
        return new MovieCard(params);
    }
}
