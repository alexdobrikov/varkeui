import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { ChevronRightIcon, MoreIcon } from '../../icons';
import { cx } from '../../utils/cx';

export interface BreadcrumbItem {
  /** Название раздела или страницы. */
  label: ReactNode;
  /** Адрес. У последней крошки не нужен: это текущая страница. */
  href?: string;
  /** Значок слева от названия. Декоративный — скринридер его не читает. */
  icon?: ReactNode;
  /** Показать только значок, без названия: домик вместо «Главная». Скринридер прочитает `label`. */
  iconOnly?: boolean;
}

export interface BreadcrumbsProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Путь от главной до текущей страницы. Последняя крошка — текущая страница. */
  items: BreadcrumbItem[];
  /**
   * Сколько крошек показывать целиком. Если их больше, остаются первая и последние
   * `maxItems - 1`, а середина прячется под кнопку «…». Меньше 2 не бывает.
   * @default 4
   */
  maxItems?: number;
  /**
   * Размер текста: 13, 14 или 16 px.
   * @default md
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Элемент ссылки: `Link` из роутера.
   * @default a
   */
  linkAs?: ElementType;
  /**
   * Подпись кнопки «…» для скринридера.
   * @default Показать весь путь
   */
  expandLabel?: string;
  /**
   * Название навигации для скринридера.
   * @default Хлебные крошки
   */
  'aria-label'?: string;
}

/** Хлебные крошки: путь до текущей страницы, длинный путь сворачивается в «…». */
export const Breadcrumbs = forwardRef<HTMLElement, BreadcrumbsProps>(function Breadcrumbs(
  {
    items,
    maxItems = 4,
    size = 'md',
    linkAs: LinkElement = 'a',
    expandLabel = 'Показать весь путь',
    'aria-label': ariaLabel = 'Хлебные крошки',
    className,
    ...rest
  },
  ref,
) {
  const [expanded, setExpanded] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);

  const limit = Math.max(2, maxItems);
  const collapsed = !expanded && items.length > limit;
  // Спрятаны крошки с индексами от 1 до firstTail - 1.
  const firstTail = collapsed ? items.length - (limit - 1) : 1;

  // Кнопка «…» исчезает при нажатии: переводим фокус на первую открывшуюся крошку.
  useEffect(() => {
    if (expanded) listRef.current?.querySelectorAll<HTMLElement>('a')[1]?.focus();
  }, [expanded]);

  return (
    <nav
      ref={ref}
      {...rest}
      aria-label={ariaLabel}
      className={cx(
        'vui-breadcrumbs',
        `vui-breadcrumbs--${size}`,
        expanded && 'vui-breadcrumbs--expanded',
        className,
      )}
    >
      <ol ref={listRef} className="vui-breadcrumbs__list">
        {items.map((item, index) => {
          const current = index === items.length - 1;
          // Спрятанные крошки остаются в HTML: ссылки видят поисковики.
          const hidden = index > 0 && index < firstTail;
          const iconOnly = item.iconOnly === true && item.icon != null;
          const title = typeof item.label === 'string' ? item.label : undefined;
          const content = (
            <>
              {item.icon != null && (
                <span className="vui-breadcrumbs__icon" aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <span
                className={cx(
                  'vui-breadcrumbs__label',
                  iconOnly && 'vui-breadcrumbs__label--hidden',
                )}
              >
                {item.label}
              </span>
            </>
          );

          return [
            collapsed && index === 1 && (
              <li key="more" className="vui-breadcrumbs__item vui-breadcrumbs__item--more">
                <ChevronRightIcon className="vui-breadcrumbs__separator" />
                <button
                  type="button"
                  className="vui-breadcrumbs__more"
                  aria-label={expandLabel}
                  onClick={() => setExpanded(true)}
                >
                  <MoreIcon />
                </button>
              </li>
            ),
            <li
              key={index}
              hidden={hidden}
              className={cx('vui-breadcrumbs__item', current && 'vui-breadcrumbs__item--current')}
            >
              {index > 0 && <ChevronRightIcon className="vui-breadcrumbs__separator" />}
              {item.href !== undefined && !current ? (
                <LinkElement href={item.href} title={title} className="vui-breadcrumbs__link">
                  {content}
                </LinkElement>
              ) : (
                <span
                  aria-current={current ? 'page' : undefined}
                  title={title}
                  className="vui-breadcrumbs__text"
                >
                  {content}
                </span>
              )}
            </li>,
          ];
        })}
      </ol>
    </nav>
  );
});
