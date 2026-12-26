# varkeui

## 0.30.1

### Patch Changes

- 1eedbd1: Button: хвостики букв «р», «у», «g» больше не срезаются снизу. Размеры кнопки не меняются.

## 0.30.0

### Minor Changes

- 2d70a55: `Modal`: вариант `compact` — кнопки, содержимое и крестик в 12 px от края, углы повторяют углы окна. Без него окно не меняется.

## 0.29.1

### Patch Changes

- d4f33e1: Modal: заголовок стоит на одной линии с крестиком

## 0.29.0

### Minor Changes

- 1a2e498: Modal: `count` — число рядом с заголовком, набегает от нуля при открытии. StatusScreen: `size="sm"` — пустое состояние внутри страницы. Счётчик заголовка больше не мелькает отрицательным числом на первом кадре.

## 0.28.1

### Patch Changes

- 5fec7cb: NumberInput: кнопки «−» и «+» больше не вылезают за рамку поля в Safari 26.

## 0.28.0

### Minor Changes

- 90eac4e: Breadcrumbs: хлебные крошки со стрелками, значками и сворачиванием длинного пути в «…». Иконка `MoreIcon`.

## 0.27.0

### Minor Changes

- 6e17ac0: Modal: проп `image` — обложка у верхнего края окна во всю ширину, `imageAlt` — её подпись

### Patch Changes

- 6e17ac0: Fact: широкий значок (LevelMeter с пятью-шестью делениями) больше не залезает на подпись и значение

## 0.26.1

### Patch Changes

- 44e1d4e: SectionHeader: кнопка в `action` больше не раздвигает строку заголовка, и подзаголовок стоит сразу под заголовком. Кнопка по-прежнему по центру заголовка; рядом с ней подзаголовок кончается перед кнопкой.

## 0.26.0

### Minor Changes

- 1da8a5a: Новый компонент `ProgressBar`: шкала заполнения с подписью и процентом, цвета `info`, `success` и `accent`.
- 1da8a5a: Новый компонент `Tooltip`: подсказка при наведении и фокусе с клавиатуры для кнопок-иконок, сверху или снизу (`placement`).

## 0.25.0

### Minor Changes

- 644d72a: Banner: новый проп `size` — `sm` даёт компактную плашку (меньше отступы и скругление, текст 14px средней жирности) для второстепенных сообщений вроде уведомления о cookie. Новый проп `actionPosition`: `end` ставит кнопки справа от текста.

## 0.24.0

### Minor Changes

- e0e30f8: Avatar: фото грузится лениво (`loading="lazy"`, `decoding="async"`); новый проп `loading` — `eager` для аватара на первом экране.

## 0.23.0

### Minor Changes

- ceed048: `FactList` и `Fact` — строка фактов о материале (значок, подпись и значение) в размерах `sm`, `md`, `lg`. `LevelMeter` — шкала сложности из столбиков растущей высоты.

## 0.22.0

### Minor Changes

- d017029: Добавлен размер Chip `xs` (28 px) для компактных характеристик и тегов в карточках.
- 1331fe4: SectionHeader: числовой `count` анимируется — от нуля при появлении и от прежнего значения при смене. Строки, дробные числа, гидрация с сервера и `prefers-reduced-motion` — без анимации; выключить можно через `animateCount={false}`.

## 0.21.0

### Minor Changes

- 5bcf88c: Modal: `headerActions` — кнопки в шапке справа от заголовка, перед крестиком. На узком экране уходят под заголовок.

## 0.20.0

### Minor Changes

- 35963c0: SectionHeader: размер `xs` (15 px, начертание 500, как подпись поля) — заголовок группы внутри формы или модалки.

## 0.19.0

### Minor Changes

- ded26c3: ShineButton: кнопка с бликом, как у главных кнопок Telegram. Те же пропсы, что у `Button`, плюс `color`, `textColor` и `shineColor`.

## 0.18.0

### Minor Changes

- 6734013: Checkbox: новый проп `align`. `start` (по умолчанию, как раньше) ставит квадрат по первой строке подписи, `center` — по центру всей подписи, например когда в ней аватарка.

## 0.17.1

### Patch Changes

- 2f66d43: ImageInput: в Safari загрузка картинок больше не падает с ошибкой обработки. Safari не умеет кодировать WebP, поэтому подходящий по размеру оригинал отправляется как есть, а слишком большой уменьшается и сохраняется в JPEG (PNG для PNG и GIF).

## 0.17.0

### Minor Changes

- 1de7271: Sidebar: переменная `--vui-sidebar-group-gap` задаёт отступ между группами пунктов и разделителем (по умолчанию 16px, как раньше). Длинное меню можно сделать компактнее, не переопределяя классы.

## 0.16.0

### Minor Changes

- 6325037: Add StatusScreen: a status screen for 404/403 errors, empty sections and results, with eyebrow, icon, title, description and stacked or inline actions.

## 0.15.0

### Minor Changes

- be20fbf: Redesign ImageInput as a dashed drop area with standard buttons, and preview. Remove external URL input. Add dropLabel/pasteHint and page-wide image paste outside text editors, with one visible recipient, modal isolation and protection against duplicate uploads.

## 0.14.0

### Minor Changes

- ImageInput: optional size limits, local WebP resizing, clipboard/keyboard paste, URL input, async upload state and recoverable errors. Export prepareImage for shared upload pipelines.

## 0.13.0

### Minor Changes

- Add a 72px xs TileButton size, keeping the corner badge at the same 28px size as sm.

## 0.12.0

### Minor Changes

- Add a native Select using Input sizes, tokens, states and accessible labels.

## 0.11.1

### Patch Changes

- 5bf46a8: Input: подсветка автозаполненного поля при наведении больше не распадается на прямоугольник и скруглённую часть — тень автозаполнения меняет цвет вместе с фоном поля.

## 0.11.0

### Minor Changes

- 1a348b6: NumberInput: вариант `outlined` — с обводкой и без фона, как у Input.

## 0.10.0

### Minor Changes

- d9f8e9b: Новые компоненты: NumberInput — поле для числа с кнопками «−» и «+» (шаг, границы, формат, стрелки клавиатуры) и Avatar/AvatarGroup — аватар с фото или инициалами на цветном круге и группа аватаров с наездом и «+N». Иконка MinusIcon.

## 0.9.0

### Minor Changes

- 034db93: Новые компоненты: Modal — модальное окно на нативном `<dialog>` (заголовок, описание, иконка, кнопки равной ширины, Esc и клик по фону) и ImageInput — поле для картинки с превью, загрузкой и перетаскиванием файла. Иконка ImageIcon.

  SegmentedControl с `block`: сегменты растягиваются от ширины своей подписи, а не делят ширину поровну — длинные подписи больше не обрезаются, когда места хватает.

### Patch Changes

- f20f0d1: Toaster: уведомления показываются поверх открытого Modal — область уведомлений стала поповером в верхнем слое браузера и поднимается на каждое новое уведомление.

## 0.8.2

### Patch Changes

- 133f563: SectionHeader: кнопка в `action` выравнивается по центру строки заголовка, а не всего блока — с подзаголовком она больше не съезжает вниз. Подзаголовок идёт под заголовком на всю ширину.

## 0.8.1

### Patch Changes

- 02f22a9: Input: browser autofill no longer paints a mismatched rectangle inside the rounded field

## 0.8.0

### Minor Changes

- fd2334a: Add Sidebar: collapsible app menu with a slide-out panel on phones
- fd2334a: Add StatCard and StatRow

## 0.7.0

### Minor Changes

- 350a017: Новые компоненты `PromoCard` и `PromoCarousel`. `PromoCard` — промо-карточка с крупным заголовком, иллюстрацией, кнопкой и крестиком. Тоны `dark`, `light` и `neutral` или свой фон, картинка может выходить за верхний край, раскладка подстраивается под ширину карточки. `PromoCarousel` листает карточки по таймеру с полоской прогресса на точках и ставит таймер на паузу при наведении и фокусе. На телефоне листается свайпом, на компьютере — стрелками и клавиатурой.
- 7f995bc: `SectionHeader`: проп `count` — число рядом с заголовком приглушённым цветом, например «Notifications 30». Работает и с заголовком-ссылкой.

## 0.6.0

### Minor Changes

- 97cab89: Новые компоненты: `Banner` для сообщений на странице, `Toast` с функцией `toast()` и `Toaster`, `Chip` для фильтров и тегов, `Skeleton` для загрузки. Иконки `InfoIcon`, `CheckCircleIcon`, `WarningIcon`, `ErrorIcon`, токены `--vui-color-info`, `--vui-color-success`, `--vui-color-warning`.
- 21012d3: Единая шкала размеров. `Button`, `IconButton` и `SegmentedControl` теперь 40 / 48 / 56 px со скруглением 12 / 16 / 20 px — как `Input`, поэтому поле и кнопка одного размера стоят в ряд ровно. Раньше кнопка `md` была 44 px, переключатель — 40 px. Ячейки `CodeInput` — 56 и 64 px в высоту, мелкий вторичный текст поднят до 14–15 px, скругление `Skeleton` по умолчанию — 16 px.

### Patch Changes

- 72d0a94: `Banner`: иконка увеличена до 28 px и выровнена по первой строке. Размер можно поменять переменной `--vui-banner-icon-size`.
- 1fc0e13: `Chip`, `Badge`, `TileButton`, кликабельные `ListItem` и `BentoCard` больше не выделяют текст при клике и не показывают текстовый курсор: это цельные элементы, а не текст.
- 1aecc66: `Banner` и `Toast` стали просторнее, в ритме остальных компонентов: больше отступы и скругления, текст 16 px, иконки 24 px.

## 0.5.0

### Minor Changes

- ed2c66c: Новые компоненты форм: `SegmentedControl`, `CodeInput` для кодов подтверждения со вставкой и автоподстановкой из СМС, `Checkbox`, `Radio` с `RadioGroup` и `Textarea`, которая растёт с текстом. Токен `--vui-color-surface-raised`.

## 0.4.0

### Minor Changes

- d01ed68: Новые компоненты: `SectionHeader` — заголовок секции со стрелкой-ссылкой, `Scroller` — горизонтальная лента со стрелками на десктопе, `Switch` и `Badge`. `ListItem` получил `as`, чтобы строка могла быть `label` или ссылкой роутера. Иконка `ChevronLeftIcon`, токен `--vui-color-success-solid`.

### Patch Changes

- e359236: `TileButton`: выемка вокруг `Badge` в углу теперь обтягивает счётчик тонким кольцом и растягивается под двузначные числа, а не рисует круг на 40 px.
- 695d83e: Сборка помечена `"use client"`: компоненты с хуками (`Input`, `Scroller`, `Switch`) больше не ломают серверные компоненты Next.js.

## 0.3.0

### Minor Changes

- 75bc821: Новые компоненты `Button` и `IconButton`: варианты primary, secondary, outline, ghost и danger, три размера, иконки, состояние загрузки, ссылки через `href` и `as`. Иконка `TrashIcon`, токены `--vui-color-danger-solid*`.

### Patch Changes

- 9c871e6: README: скриншот бенто-сетки перенесён в раздел компонента.

## 0.2.0

### Minor Changes

- 904d8c2: Новые компоненты `BentoGrid` и `BentoCard` для бенто-сеток. Колонки, высота строк и размеры карточек задаются числом или по брейкпоинтам, брейкпоинты считаются от ширины самой сетки. Карточка — ссылка с `href`, кнопка с `onClick` или любой компонент через `as`, например `Link` из роутера.

### Patch Changes

- 94016a2: Разделитель над неактивным `ListItem` больше не бледнеет вместе с пунктом.
- 96d50e0: Ссылка на документацию, ключевые слова и описание пакета для поиска в npm.

## 0.1.0

### Minor Changes

- 4648bf3: Новые компоненты `Input` и `InputButton`: поле с подписью, подсказкой и ошибкой, иконками слева и справа и кнопкой внутри. Иконки `SearchIcon`, `CloseIcon`, `EyeIcon`, `EyeOffIcon`, `ArrowRightIcon`. В токены добавлены `--vui-color-accent*` и `--vui-color-danger`.
- d7960d6: Новые компоненты `List` и `ListItem` — пункт списка с иконкой, заголовком, подзаголовком и правым слотом. Добавлена иконка `ChevronRightIcon`.
- 5d91d1f: Первый компонент — `TileButton`: плитка с картинкой и подписью, варианты filled/outlined, бейдж с выемкой, произвольные размеры и соотношение сторон.

### Patch Changes

- 3255df5: `Input` прячет нативную кнопку очистки у `type="search"` и кнопку показа пароля в Edge, чтобы они не дублировали свои кнопки в `action`.
