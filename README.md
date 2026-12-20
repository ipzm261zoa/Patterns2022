# Patterns2022

Лабораторна робота 4 з дисципліни «Розробка та реінжиніринг програмних систем»: побудова загальної структури проєкту на JavaScript і реалізація породжуючих патернів.

Виконав студент групи ІПЗм-26-1 ***Залозний О.А.***

## Про проєкт

Каталог аніме у браузері: список карток серіалів, фільмів і OVA, форма додавання, клонування запису, видалення і перемикання світлої та темної теми. Структура проєкту повторює приклад з практикуму «Фабричний метод»: `index.html`, `script.js`, `style.css` і бібліотека класів у папці `library`.

Усі п'ять породжуючих патернів працюють разом в одному застосунку.

| Патерн | Де | Що робить |
|---|---|---|
| Одинак | `library/store/Catalog.js` | Єдиний каталог аніме, з яким працюють форма, картки і кнопки |
| Фабричний метод | `library/creators/` | Творці створюють картку потрібного типу: серіал, фільм або OVA |
| Абстрактна фабрика | `library/themes/` | Фабрика теми створює узгоджені кнопки, позначки і стиль картки |
| Будівельник | `library/builders/AnimeBuilder.js` | Покроково складає запис аніме і перевіряє дані |
| Прототип | `library/models/Anime.js` | Метод `clone()` створює копію запису для нового тайтлу |

## Як патерни взаємодіють

1. Початкові записи і дані з форми складає `AnimeBuilder` і додає в `Catalog.getInstance()`.
2. Каталог сповіщає сторінку про зміни, і `script.js` перемальовує список.
3. Для кожного запису `creatorFor(type)` повертає творця, а його фабричний метод `create()` створює картку `SeriesCard`, `MovieCard` або `OvaCard`.
4. Картка отримує поточну фабрику теми, `LightThemeFactory` або `DarkThemeFactory`, і бере в неї кнопки та позначки.
5. Кнопка «Клонувати» викликає `anime.clone()` і додає копію в каталог.

## Структура

```
index.html
script.js
style.css
library/
  DOM.js
  builders/AnimeBuilder.js
  creators/CardCreator.js, SeriesCardCreator.js, MovieCardCreator.js, OvaCardCreator.js, creatorFor.js
  elements/PageElement.js, AnimeCard.js, SeriesCard.js, MovieCard.js, OvaCard.js
  models/Anime.js
  store/Catalog.js
  themes/ThemeFactory.js, LightThemeFactory.js, DarkThemeFactory.js, elements/
tests/patterns.test.js
server.js
```

## Запуск

Браузер не завантажує модулі JavaScript з файлу, відкритого напряму, тому сторінку треба відкривати через локальний сервер. У проєкті є власний сервер на Node.js 20 або новішому, без сторонніх бібліотек:

```
npm start
```

і відкрити http://localhost:8000

Також можна відкрити `index.html` у WebStorm через значок браузера або у VS Code через розширення Live Server.

Тести:

```
npm test
```
