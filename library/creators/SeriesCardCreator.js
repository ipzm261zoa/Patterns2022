import {CardCreator} from "./CardCreator.js";
import {SeriesCard} from "../elements/SeriesCard.js";

export class SeriesCardCreator extends CardCreator {
    create(params) {
        return new SeriesCard(params);
    }
}
