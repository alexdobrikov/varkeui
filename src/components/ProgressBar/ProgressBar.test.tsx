import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressBar } from './ProgressBar';

describe('ProgressBar', () => {
  it('shows the percent and exposes progressbar values', () => {
    render(<ProgressBar label="Уже заполнено" max={4} value={1} />);
    expect(screen.getByText('Уже заполнено')).toBeInTheDocument();
    expect(screen.getByText('25%')).toBeInTheDocument();
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuenow', '1');
    expect(bar).toHaveAttribute('aria-valuemax', '4');
    expect(bar).toHaveAttribute('aria-valuetext', '25%');
    expect(bar).toHaveAccessibleName('Уже заполнено');
  });

  it('clamps the value into range', () => {
    const { rerender } = render(<ProgressBar value={150} />);
    expect(screen.getByText('100%')).toBeInTheDocument();
    rerender(<ProgressBar value={-5} />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });

  it('applies tone and hides the head', () => {
    const { container } = render(
      <ProgressBar aria-label="План" showValue={false} tone="success" value={100} />,
    );
    expect(screen.getByRole('progressbar', { name: 'План' })).toBeInTheDocument();
    expect(container.firstChild).toHaveClass('vui-progress', 'vui-progress--success');
    expect(screen.queryByText('100%')).toBeNull();
  });
});
