import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { Modal } from './Modal';

// jsdom не умеет showModal/close — подставляем минимальную реализацию.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute('open');
  };
});

describe('Modal', () => {
  it('opens and closes with the open prop', () => {
    const { container, rerender } = render(<Modal open={false} onClose={() => {}} title="Title" />);
    const dialog = container.querySelector('dialog')!;
    expect(dialog).not.toHaveAttribute('open');
    rerender(<Modal open onClose={() => {}} title="Title" />);
    expect(dialog).toHaveAttribute('open');
    rerender(<Modal open={false} onClose={() => {}} title="Title" />);
    expect(dialog).not.toHaveAttribute('open');
  });

  it('is compact only when asked', () => {
    const { rerender } = render(<Modal open onClose={() => {}} title="Title" />);
    expect(screen.getByRole('dialog')).not.toHaveClass('vui-modal--compact');
    rerender(<Modal open onClose={() => {}} title="Title" compact />);
    expect(screen.getByRole('dialog')).toHaveClass('vui-modal--compact');
  });

  it('labels the dialog with title and description', () => {
    render(<Modal open onClose={() => {}} title="New lesson" description="Add a cover" />);
    const dialog = screen.getByRole('dialog', { name: 'New lesson' });
    expect(dialog).toHaveAccessibleDescription('Add a cover');
  });

  it('shows the count next to the title and in the dialog name', () => {
    render(<Modal open onClose={() => {}} title="Words" count={0} animateCount={false} />);
    expect(screen.getByRole('dialog', { name: 'Words 0' })).toBeInTheDocument();
    expect(screen.getByText('0')).toHaveClass('vui-modal__count');
  });

  it('counts up from zero every time it opens', () => {
    const shown = () =>
      document.querySelector('.vui-modal__count [aria-hidden="true"]')?.textContent;
    const modal = (open: boolean) => (
      <Modal open={open} onClose={() => {}} title="Words" count={45} />
    );
    vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
    try {
      const { rerender } = render(modal(false));
      for (let i = 0; i < 2; i++) {
        rerender(modal(true));
        expect(shown()).toBe('0');
        expect(screen.getByRole('dialog', { name: 'Words 45' })).toBeInTheDocument();
        act(() => vi.advanceTimersByTime(800));
        expect(screen.getByText('45')).toHaveClass('vui-modal__count');
        rerender(modal(false));
      }
    } finally {
      vi.useRealTimers();
    }
  });

  it('calls onClose from the close button, Esc and the backdrop', async () => {
    const onClose = vi.fn();
    const { container } = render(
      <Modal open onClose={onClose} title="Title" closeLabel="Hide">
        <p>Body</p>
      </Modal>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Hide' }));
    const dialog = container.querySelector('dialog')!;
    dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
    await userEvent.click(dialog);
    await userEvent.click(screen.getByText('Body'));
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it('keeps the backdrop click when closeOnBackdrop is false', async () => {
    const onClose = vi.fn();
    const { container } = render(
      <Modal open onClose={onClose} closeOnBackdrop={false} title="T" />,
    );
    await userEvent.click(container.querySelector('dialog')!);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('centers the header when there is an icon and renders actions', () => {
    const { container } = render(
      <Modal
        open
        onClose={() => {}}
        icon="📖"
        title="T"
        actions={<button type="button">OK</button>}
        size="sm"
      />,
    );
    const dialog = container.querySelector('dialog')!;
    expect(dialog).toHaveClass('vui-modal', 'vui-modal--sm', 'vui-modal--centered');
    expect(container.querySelector('.vui-modal__actions')).toHaveTextContent('OK');
  });

  it('renders a cover image from a URL at the top', () => {
    const { container } = render(
      <Modal open onClose={() => {}} title="T" image="/cover.png" imageAlt="Cover" />,
    );
    expect(container.querySelector('dialog')).toHaveClass('vui-modal--with-image');
    const panel = container.querySelector('.vui-modal__panel')!;
    const cover = panel.querySelector('.vui-modal__image')!;
    expect(cover.querySelector('img')).toHaveAttribute('src', '/cover.png');
    expect(screen.getByRole('img', { name: 'Cover' })).toBeInTheDocument();
    // Обложка идёт перед шапкой.
    expect(cover.compareDocumentPosition(panel.querySelector('.vui-modal__header')!)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it('renders a custom cover node and keeps the header uncentered', () => {
    const { container } = render(
      <Modal open onClose={() => {}} title="T" image={<div data-testid="art" />} />,
    );
    expect(screen.getByTestId('art').parentElement).toHaveClass('vui-modal__image');
    expect(container.querySelector('dialog')).not.toHaveClass('vui-modal--centered');
  });

  it('renders header actions next to the title', () => {
    const { container } = render(
      <Modal
        open
        onClose={() => {}}
        title="T"
        headerActions={<button type="button">Buy</button>}
      />,
    );
    const header = container.querySelector('.vui-modal__header')!;
    expect(header).toHaveClass('vui-modal__header--actions');
    expect(header.querySelector('.vui-modal__header-actions')).toHaveTextContent('Buy');
  });

  it('keeps the plain header without header actions', () => {
    const { container } = render(<Modal open onClose={() => {}} title="T" />);
    expect(container.querySelector('.vui-modal__header')).not.toHaveClass(
      'vui-modal__header--actions',
    );
  });
});
