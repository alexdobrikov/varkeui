import {
  cloneElement,
  forwardRef,
  isValidElement,
  useId,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cx } from '../../utils/cx';

export type TooltipPlacement = 'top' | 'bottom';

export interface TooltipProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  'content' | 'children'
> {
  /** Текст подсказки. */
  content: ReactNode;
  /** Элемент, над которым появляется подсказка: обычно `IconButton`. */
  children: ReactElement<{ 'aria-label'?: string; 'aria-describedby'?: string }>;
  /**
   * С какой стороны от элемента.
   * @default top
   */
  placement?: TooltipPlacement;
}

/**
 * Короткая подсказка при наведении и при фокусе с клавиатуры: что делает кнопка-иконка.
 * Появляется с небольшой задержкой, на сенсорных экранах не показывается.
 */
export const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>(function Tooltip(
  { content, children, placement = 'top', className, ...rest },
  ref,
) {
  const id = useId();
  // Подсказка с тем же текстом, что и aria-label, скринридеру ничего не добавляет: не дублируем её.
  const duplicate =
    typeof content === 'string' &&
    isValidElement(children) &&
    children.props['aria-label'] === content;
  const trigger =
    isValidElement(children) && !duplicate
      ? cloneElement(children, {
          'aria-describedby': cx(children.props['aria-describedby'], id) || undefined,
        })
      : children;

  return (
    <span ref={ref} {...rest} className={cx('vui-tooltip', `vui-tooltip--${placement}`, className)}>
      {trigger}
      <span
        aria-hidden={duplicate || undefined}
        className="vui-tooltip__bubble"
        id={duplicate ? undefined : id}
        role={duplicate ? undefined : 'tooltip'}
      >
        {content}
      </span>
    </span>
  );
});
