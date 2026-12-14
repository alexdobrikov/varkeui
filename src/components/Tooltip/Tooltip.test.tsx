import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PlusIcon } from '../../icons';
import { IconButton } from '../Button';
import { Tooltip } from './Tooltip';

describe('Tooltip', () => {
  it('describes the trigger with its content', () => {
    render(
      <Tooltip content="Добавит новый блок в конец урока">
        <button type="button">Добавить</button>
      </Tooltip>,
    );
    const tip = screen.getByRole('tooltip');
    expect(tip).toHaveTextContent('Добавит новый блок в конец урока');
    expect(screen.getByRole('button')).toHaveAttribute('aria-describedby', tip.id);
  });

  it('hides a tooltip that repeats the aria-label', () => {
    render(
      <Tooltip content="Добавить">
        <IconButton aria-label="Добавить" icon={<PlusIcon />} />
      </Tooltip>,
    );
    expect(screen.queryByRole('tooltip')).toBeNull();
    expect(screen.getByRole('button', { name: 'Добавить' })).not.toHaveAttribute(
      'aria-describedby',
    );
    expect(screen.getByText('Добавить', { selector: '.vui-tooltip__bubble' })).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('applies placement class', () => {
    const { container } = render(
      <Tooltip content="Ниже" placement="bottom">
        <button type="button">x</button>
      </Tooltip>,
    );
    expect(container.firstChild).toHaveClass('vui-tooltip', 'vui-tooltip--bottom');
  });
});
