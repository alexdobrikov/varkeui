import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { CloseIcon } from '../../icons';
import { CountUp } from '../../utils/CountUp';
import { cx } from '../../utils/cx';
import { IconButton } from '../Button';

export type ModalSize = 'sm' | 'md' | 'lg';

export interface ModalProps extends Omit<HTMLAttributes<HTMLDialogElement>, 'title'> {
  /** Открыто ли окно. Управляется снаружи. */
  open: boolean;
  /** Пользователь хочет закрыть окно: крестик, Esc или клик по фону. Закрыть — поставить `open={false}`. */
  onClose: () => void;
  title?: ReactNode;
  /** Число рядом с заголовком приглушённым цветом, как у `SectionHeader`: «Words 45». */
  count?: ReactNode;
  /**
   * Анимировать числовой `count`: при каждом открытии окна он набегает от нуля. Строки и дробные
   * числа выводятся как есть, при `prefers-reduced-motion` число сразу конечное.
   * @default true
   */
  animateCount?: boolean;
  /** Текст под заголовком. */
  description?: ReactNode;
  /** Картинка или эмодзи над заголовком. С ней шапка выравнивается по центру. */
  icon?: ReactNode;
  /**
   * Обложка у верхнего края окна, во всю ширину и без отступов. URL или любой React-узел.
   * Высоту задаёт сама картинка; ограничить её можно через `--vui-modal-image-height`.
   */
  image?: ReactNode;
  /** alt для обложки, если `image` — URL. По умолчанию пустой: картинка декоративная. */
  imageAlt?: string;
  /** Кнопки внизу. Встают в ряд равной ширины. */
  actions?: ReactNode;
  /** Кнопки в шапке справа от заголовка, перед крестиком: главное действие длинного окна. На узком экране уходят под заголовок. */
  headerActions?: ReactNode;
  /**
   * Ширина: 400, 520 или 720 px.
   * @default md
   */
  size?: ModalSize;
  /**
   * Плотные поля: кнопки, содержимое и крестик в 12 px от края, их углы повторяют углы окна.
   * Для подтверждений и выбора из плиток.
   * @default false
   */
  compact?: boolean;
  /**
   * Закрывать по клику на затемнённый фон.
   * @default true
   */
  closeOnBackdrop?: boolean;
  /**
   * Подпись крестика для скринридеров.
   * @default Close
   */
  closeLabel?: string;
}

export const Modal = forwardRef<HTMLDialogElement, ModalProps>(function Modal(
  {
    open,
    onClose,
    title,
    count,
    animateCount = true,
    description,
    icon,
    image,
    imageAlt = '',
    actions,
    headerActions,
    size = 'md',
    compact = false,
    closeOnBackdrop = true,
    closeLabel = 'Close',
    className,
    children,
    ...rest
  },
  ref,
) {
  const dialog = useRef<HTMLDialogElement>(null);
  useImperativeHandle(ref, () => dialog.current as HTMLDialogElement);
  const titleId = useId();
  const descriptionId = useId();

  // Нативный <dialog> в модальном режиме: верхний слой, фокус внутри, фон недоступен.
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) {
      node.showModal();
      // Браузер ставит фокус на первую кнопку — крестик — и он загорается рамкой.
      // Фокус на само окно: Tab всё равно поведёт по полям, а поле с autoFocus фокус оставит себе.
      if (document.activeElement?.classList.contains('vui-modal__close')) node.focus();
    }
    if (!open && node.open) node.close();
  }, [open]);

  // Esc: браузер закрыл бы окно сам — отдаём решение наружу, как и крестик.
  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    onClose();
  };

  // Клик по самому <dialog> вне панели — это клик по фону.
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (closeOnBackdrop && event.target === event.currentTarget) onClose();
  };

  const closeButton = (
    <IconButton
      aria-label={closeLabel}
      className="vui-modal__close"
      icon={<CloseIcon />}
      onClick={onClose}
      size="sm"
      variant="ghost"
    />
  );

  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      aria-labelledby={title != null ? titleId : undefined}
      aria-describedby={description != null ? descriptionId : undefined}
      {...rest}
      className={cx(
        'vui-modal',
        `vui-modal--${size}`,
        compact && 'vui-modal--compact',
        icon != null && 'vui-modal--centered',
        image != null && 'vui-modal--with-image',
        className,
      )}
      onCancel={handleCancel}
      onClick={handleClick}
    >
      <div className="vui-modal__panel">
        {closeButton}
        {image != null && (
          <div className="vui-modal__image">
            {typeof image === 'string' ? (
              <img src={image} alt={imageAlt} draggable={false} />
            ) : (
              image
            )}
          </div>
        )}
        {(icon != null || title != null || description != null || headerActions != null) && (
          <header
            className={cx(
              'vui-modal__header',
              headerActions != null && 'vui-modal__header--actions',
            )}
          >
            {icon != null && (
              <div className="vui-modal__icon" aria-hidden="true">
                {icon}
              </div>
            )}
            {title != null && (
              <h2 id={titleId} className="vui-modal__title">
                {title}
                {/* Только в открытом окне: тогда счёт начинается заново при каждом открытии. */}
                {open && count != null && (
                  <>
                    {' '}
                    <CountUp value={count} animate={animateCount} className="vui-modal__count" />
                  </>
                )}
              </h2>
            )}
            {description != null && (
              <p id={descriptionId} className="vui-modal__description">
                {description}
              </p>
            )}
            {headerActions != null && (
              <div className="vui-modal__header-actions">{headerActions}</div>
            )}
          </header>
        )}
        {children != null && <div className="vui-modal__body">{children}</div>}
        {actions != null && <footer className="vui-modal__actions">{actions}</footer>}
      </div>
    </dialog>
  );
});
