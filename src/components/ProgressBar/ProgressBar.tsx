import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';

export type ProgressBarTone = 'info' | 'success' | 'accent';

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Сколько готово: от 0 до `max`. */
  value: number;
  /**
   * Сколько всего.
   * @default 100
   */
  max?: number;
  /** Подпись слева над шкалой. */
  label?: ReactNode;
  /**
   * Показывать процент справа над шкалой.
   * @default true
   */
  showValue?: boolean;
  /**
   * Цвет заполненной части.
   * @default info
   */
  tone?: ProgressBarTone;
}

/** Шкала заполнения с процентом: сколько шагов пройдено, сколько осталось. */
export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(function ProgressBar(
  {
    value,
    max = 100,
    label,
    showValue = true,
    tone = 'info',
    className,
    'aria-label': ariaLabel,
    ...rest
  },
  ref,
) {
  const safeMax = max > 0 ? max : 1;
  const clamped = Math.min(Math.max(value, 0), safeMax);
  const percent = Math.round((clamped / safeMax) * 100);
  const head = label !== undefined || showValue;
  const labelId = useId();

  return (
    <div ref={ref} {...rest} className={cx('vui-progress', `vui-progress--${tone}`, className)}>
      {head && (
        <div className="vui-progress__head">
          {label !== undefined && (
            <span className="vui-progress__label" id={labelId}>
              {label}
            </span>
          )}
          {showValue && <span className="vui-progress__value">{percent}%</span>}
        </div>
      )}
      <div
        aria-label={ariaLabel}
        aria-labelledby={label !== undefined && !ariaLabel ? labelId : undefined}
        aria-valuemax={safeMax}
        aria-valuemin={0}
        aria-valuenow={clamped}
        aria-valuetext={`${percent}%`}
        className="vui-progress__track"
        role="progressbar"
      >
        <div className="vui-progress__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
});
