import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Catalog} from '../library/store/Catalog.js';
import {AnimeBuilder, AnimeValidationError} from '../library/builders/AnimeBuilder.js';
import {Anime} from '../library/models/Anime.js';
import {creatorFor} from '../library/creators/creatorFor.js';
import {SeriesCard} from '../library/elements/SeriesCard.js';
import {MovieCard} from '../library/elements/MovieCard.js';
import {OvaCard} from '../library/elements/OvaCard.js';
import {LightThemeFactory} from '../library/themes/LightThemeFactory.js';
import {DarkThemeFactory} from '../library/themes/DarkThemeFactory.js';
import {ThemeFactory} from '../library/themes/ThemeFactory.js';

const series = () => new AnimeBuilder().setTitle('Steins;Gate').setType('series').setYear(2011).setEpisodes(24);

test('одинак: getInstance повертає той самий каталог', () => {
    assert.equal(Catalog.getInstance(), Catalog.getInstance());
});

test('одинак: new Catalog() заборонено', () => {
    assert.throws(() => new Catalog(), /getInstance/);
});

test('одинак: каталог видає id і сповіщає підписників', () => {
    const catalog = Catalog.getInstance();
    let received = null;
    catalog.subscribe((items) => { received = items; });
    const anime = catalog.add(series().build());
    assert.ok(anime.id > 0);
    assert.equal(received.at(-1), anime);
    catalog.remove(anime.id);
    assert.equal(catalog.findById(anime.id), null);
});

test('будівельник: складає аніме покроково', () => {
    const anime = series().addGenre('трилер').addGenre(' трилер ').addGenre('').setScore('9').build();
    assert.ok(anime instanceof Anime);
    assert.deepEqual(anime.genres, ['трилер']);
    assert.equal(anime.episodes, 24);
    assert.equal(anime.duration, null);
    assert.equal(anime.score, 9);
});

test('будівельник: для фільму потрібна тривалість, а не епізоди', () => {
    const builder = new AnimeBuilder().setTitle('Your Name').setType('movie').setYear(2016).setEpisodes(1);
    assert.throws(() => builder.build(), /тривалість/);
    const movie = builder.setDuration(106).build();
    assert.equal(movie.duration, 106);
    assert.equal(movie.episodes, null);
});

test('будівельник: відхиляє некоректні дані', () => {
    assert.throws(() => new AnimeBuilder().setType('series').setYear(2000).setEpisodes(1).build(), /назву/);
    assert.throws(() => series().setType('manga').build(), /тип/);
    assert.throws(() => series().setYear(1800).build(), /Рік/);
    assert.throws(() => series().setYear('abc').build(), /Рік/);
    assert.throws(() => series().setEpisodes(0).build(), /епізодів/);
    assert.throws(() => series().setScore(11).build(), /Оцінка/);
    assert.throws(() => series().setScore('x').build(), /Оцінка/);
});

test('будівельник: помилка вказує, яке поле некоректне', () => {
    const cases = [
        [() => new AnimeBuilder().setType('series').setYear(2000).setEpisodes(1), 'title'],
        [() => series().setYear(1800), 'year'],
        [() => series().setEpisodes(0), 'episodes'],
        [() => new AnimeBuilder().setTitle('X').setType('movie').setYear(2000), 'duration'],
        [() => series().setScore(11), 'score']
    ];
    for (const [make, field] of cases) {
        assert.throws(() => make().build(), (error) => error instanceof AnimeValidationError && error.field === field);
    }
});

test('прототип: clone створює незалежну копію', () => {
    const original = series().addGenre('трилер').build();
    original.id = 7;
    const copy = original.clone();
    assert.ok(copy instanceof Anime);
    assert.notEqual(copy, original);
    assert.equal(copy.id, null);
    assert.equal(copy.title, original.title);
    copy.genres.push('драма');
    assert.deepEqual(original.genres, ['трилер']);
});

test('фабричний метод: кожен творець створює свою картку', () => {
    const params = {anime: series().build()};
    assert.ok(creatorFor('series').create(params) instanceof SeriesCard);
    assert.ok(creatorFor('movie').create(params) instanceof MovieCard);
    assert.ok(creatorFor('ova').create(params) instanceof OvaCard);
    assert.throws(() => creatorFor('manga'), /manga/);
});

test('абстрактна фабрика: теми мають однаковий інтерфейс', () => {
    for (const factory of [new LightThemeFactory(), new DarkThemeFactory()]) {
        assert.ok(factory instanceof ThemeFactory);
        assert.equal(typeof factory.createButton, 'function');
        assert.equal(typeof factory.createBadge, 'function');
    }
    assert.equal(new LightThemeFactory().cardClass(), 'card-light');
    assert.equal(new DarkThemeFactory().cardClass(), 'card-dark');
    assert.throws(() => new ThemeFactory().createButton('x'), /кнопки/);
});
