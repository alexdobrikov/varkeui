import type { ReactNode } from 'react';
import { useCountUp } from './useCountUp';

/** Число рядом с заголовком (SectionHeader, Modal). Класс конечного числа для скринридера — `${className}-final`. */
export function CountUp({
  value,
  animate,
  className,
}: {
  value: ReactNode;
  animate: boolean;
  className: string;
}) {
  const shown = useCountUp(value, animate) as ReactNode;
  return (
    <span className={className}>
      {shown !== value ? (
        <>
          {/* Скринридер читает конечное число, а не каждый кадр анимации. */}
          <span aria-hidden="true">{shown}</span>
          <span className={`${className}-final`}>{value}</span>
        </>
      ) : (
        value
      )}
    </span>
  );
}
