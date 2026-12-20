import {Catalog} from "./library/store/Catalog.js";
import {AnimeBuilder, AnimeValidationError} from "./library/builders/AnimeBuilder.js";
import {creatorFor} from "./library/creators/creatorFor.js";
import {LightThemeFactory} from "./library/themes/LightThemeFactory.js";
import {DarkThemeFactory} from "./library/themes/DarkThemeFactory.js";

const catalog = Catalog.getInstance();
const themes = {light: new LightThemeFactory(), dark: new DarkThemeFactory()};
let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? themes.dark : themes.light;

const list = document.getElementById('list');
const toolbar = document.getElementById('toolbar');
const counter = document.getElementById('counter');
const form = document.getElementById('add-form');
const catalogSection = document.getElementById('catalog');
const formStatus = document.getElementById('form-status');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function revealCard(id) {
    const card = list.querySelector(`[data-id="${id}"]`);
    if (!card) {
        return;
    }
    card.classList.add('card-new');
    card.scrollIntoView({block: 'nearest', behavior: reduceMotion.matches ? 'auto' : 'smooth'});
    setTimeout(() => card.classList.remove('card-new'), 2000);
}

function onClone(id) {
    const copy = catalog.findById(id).clone();
    copy.title = `${copy.title} (копія)`;
    catalog.add(copy);
    revealCard(copy.id);
    list.querySelector(`[data-id="${copy.id}"] .btn`)?.focus({preventScroll: true});
}

function onRemove(id) {
    catalog.remove(id);
    catalogSection.focus();
}

function toggleTheme() {
    theme = theme === themes.light ? themes.dark : themes.light;
    render(catalog.all());
    toolbar.querySelector('.btn').focus();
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
        toggleTheme,
        {ariaLabel: theme === themes.light ? 'Увімкнути темну тему' : 'Увімкнути світлу тему'}
    ));
    const count = `У каталозі ${items.length} ${pluralRecords(items.length)}`;
    if (counter.textContent !== count) {
        counter.textContent = count;
    }
    list.replaceChildren();
    if (items.length === 0) {
        list.append(Object.assign(document.createElement('p'), {
            className: 'empty',
            textContent: 'Каталог порожній. Додайте перше аніме через форму.'
        }));
    }
    items.forEach((anime) => {
        creatorFor(anime.type).createAndAppendTo(list, {anime, theme, onClone, onRemove});
    });
}

function syncTypeFields() {
    const isMovie = form.elements.type.value === 'movie';
    form.querySelector('[data-field="episodes"]').hidden = isMovie;
    form.querySelector('[data-field="duration"]').hidden = !isMovie;
}

function clearFieldError(field) {
    const input = form.elements[field];
    const error = document.getElementById(`e-${field}`);
    if (input && error) {
        input.removeAttribute('aria-invalid');
        error.textContent = '';
    }
}

function showFieldError(field, message) {
    const input = form.elements[field];
    document.getElementById(`e-${field}`).textContent = message;
    input.setAttribute('aria-invalid', 'true');
    input.focus();
}

form.elements.type.addEventListener('change', () => {
    syncTypeFields();
    ['episodes', 'duration'].forEach(clearFieldError);
});
form.addEventListener('input', (event) => {
    clearFieldError(event.target.name);
    formStatus.textContent = '';
});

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
    ['title', 'type', 'year', 'episodes', 'duration', 'score'].forEach(clearFieldError);
    formStatus.textContent = '';
    try {
        const anime = catalog.add(builder.build());
        form.reset();
        syncTypeFields();
        formStatus.textContent = `«${anime.title}» додано до каталогу`;
        f.title.focus({preventScroll: true});
        revealCard(anime.id);
    } catch (error) {
        if (!(error instanceof AnimeValidationError)) {
            throw error;
        }
        showFieldError(error.field, error.message);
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
