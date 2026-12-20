import {CardCreator} from "./CardCreator.js";
import {OvaCard} from "../elements/OvaCard.js";

export class OvaCardCreator extends CardCreator {
    create(params) {
        return new OvaCard(params);
    }
}
