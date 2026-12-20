import {SeriesCardCreator} from "./SeriesCardCreator.js";
import {MovieCardCreator} from "./MovieCardCreator.js";
import {OvaCardCreator} from "./OvaCardCreator.js";

const creators = {
    series: new SeriesCardCreator(),
    movie: new MovieCardCreator(),
    ova: new OvaCardCreator()
};

export function creatorFor(type) {
    const creator = creators[type];
    if (creator === undefined) {
        throw new Error(`Немає творця для типу "${type}"`);
    }
    return creator;
}
