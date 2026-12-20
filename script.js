import {Catalog} from "./library/store/Catalog.js";
import {AnimeBuilder} from "./library/builders/AnimeBuilder.js";
import {creatorFor} from "./library/creators/creatorFor.js";
import {LightThemeFactory} from "./library/themes/LightThemeFactory.js";
import {DarkThemeFactory} from "./library/themes/DarkThemeFactory.js";

const catalog = Catalog.getInstance();
const themes = {light: new LightThemeFactory(), dark: new DarkThemeFactory()};
let theme = themes.light;

const list = document.getElementById('list');
const toolbar = document.getElementById('toolbar');
const counter = document.getElementById('counter');
const form = document.getElementById('add-form');
const formError = document.getElementById('form-error');

function onClone(id) {
    const copy = catalog.findById(id).clone();
    copy.title = `${copy.title} (копія)`;
    catalog.add(copy);
}

function onRemove(id) {
    catalog.remove(id);
}

function toggleTheme() {
    theme = theme === themes.light ? themes.dark : themes.light;
    render(catalog.all());
}

function pluralRecords(n) {
    const lastTwo = n % 100;
    const last = n % 10;
    if (lastTwo >= 11 && lastTwo <= 14) return 'записів';
    if (last === 1) return 'запис';
    if (last >= 2 && last <= 4) return 'записи';
    return 'записів';
}

function render(items) {
    document.body.dataset.theme = theme.name;
    toolbar.replaceChildren(theme.createButton(
        theme === themes.light ? 'Темна тема' : 'Світла тема',
        toggleTheme
    ));
    counter.textContent = `У каталозі ${items.length} ${pluralRecords(items.length)}`;
    list.replaceChildren();
    items.forEach((anime) => {
        creatorFor(anime.type).createAndAppendTo(list, {anime, theme, onClone, onRemove});
    });
}

function syncTypeFields() {
    const isMovie = form.elements.type.value === 'movie';
    form.querySelector('[data-for="episodes"]').hidden = isMovie;
    form.querySelector('[data-for="duration"]').hidden = !isMovie;
}

form.elements.type.addEventListener('change', syncTypeFields);

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const f = form.elements;
    const builder = new AnimeBuilder()
        .setTitle(f.title.value)
        .setType(f.type.value)
        .setYear(f.year.value);
    if (f.type.value === 'movie') {
        builder.setDuration(f.duration.value);
    } else {
        builder.setEpisodes(f.episodes.value);
    }
    f.genres.value.split(',').forEach((genre) => builder.addGenre(genre));
    if (f.score.value !== '') {
        builder.setScore(f.score.value);
    }
    try {
        catalog.add(builder.build());
        formError.textContent = '';
        form.reset();
        syncTypeFields();
    } catch (error) {
        formError.textContent = error.message;
    }
});

catalog.subscribe(render);

[
    new AnimeBuilder().setTitle('Fullmetal Alchemist: Brotherhood').setType('series').setYear(2009)
        .setEpisodes(64).addGenre('пригоди').addGenre('фентезі').setScore(9.1),
    new AnimeBuilder().setTitle('Your Name').setType('movie').setYear(2016)
        .setDuration(106).addGenre('драма').addGenre('романтика').setScore(8.8),
    new AnimeBuilder().setTitle('Hellsing Ultimate').setType('ova').setYear(2006)
        .setEpisodes(10).addGenre('бойовик').addGenre('жахи'),
    new AnimeBuilder().setTitle('Steins;Gate').setType('series').setYear(2011)
        .setEpisodes(24).addGenre('наукова фантастика').addGenre('трилер').setScore(9.0)
].forEach((builder) => catalog.add(builder.build()));

render(catalog.all());
