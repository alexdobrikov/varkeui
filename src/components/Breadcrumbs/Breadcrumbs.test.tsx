import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { AnchorHTMLAttributes } from 'react';
import { describe, expect, it } from 'vitest';
import { Breadcrumbs } from './Breadcrumbs';

const path = (count: number) =>
  Array.from({ length: count }, (_, i) => ({ label: `Page ${i + 1}`, href: `/${i + 1}` }));

const visibleLinks = () => screen.getAllByRole('link').map((link) => link.textContent);

describe('Breadcrumbs', () => {
  it('renders links and marks the last item as the current page', () => {
    render(<Breadcrumbs items={path(3)} />);
    expect(screen.getByRole('navigation', { name: 'Хлебные крошки' })).toHaveClass(
      'vui-breadcrumbs--md',
    );
    expect(visibleLinks()).toEqual(['Page 1', 'Page 2']);
    expect(screen.getByText('Page 3').parentElement).toHaveAttribute('aria-current', 'page');
  });

  it('shows up to four items without collapsing', () => {
    render(<Breadcrumbs items={path(4)} />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(visibleLinks()).toHaveLength(3);
  });

  it('hides the middle of a longer path but keeps its links in the markup', () => {
    render(<Breadcrumbs items={path(6)} />);
    expect(visibleLinks()).toEqual(['Page 1', 'Page 4', 'Page 5']);
    expect(screen.getByText('Page 2').closest('a')).toHaveAttribute('href', '/2');
  });

  it('expands the path and focuses the first revealed link', async () => {
    render(<Breadcrumbs items={path(6)} />);
    await userEvent.click(screen.getByRole('button', { name: 'Показать весь путь' }));
    expect(screen.queryByRole('button')).toBeNull();
    expect(visibleLinks()).toHaveLength(5);
    expect(screen.getByRole('link', { name: 'Page 2' })).toHaveFocus();
  });

  it('respects maxItems', () => {
    render(<Breadcrumbs maxItems={2} items={path(4)} />);
    expect(visibleLinks()).toEqual(['Page 1']);
  });

  it('renders icons as decorative', () => {
    render(
      <Breadcrumbs
        items={[{ label: 'Home', href: '/', icon: <svg data-testid="icon" /> }, { label: 'Page' }]}
      />,
    );
    expect(screen.getByTestId('icon').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('keeps the label for screen readers when only the icon is shown', () => {
    render(
      <Breadcrumbs
        items={[{ label: 'Home', href: '/', icon: <svg />, iconOnly: true }, { label: 'Page' }]}
      />,
    );
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByText('Home')).toHaveClass('vui-breadcrumbs__label--hidden');
  });

  it('uses a custom link element', () => {
    const RouterLink = (props: AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a data-router {...props} />
    );
    render(<Breadcrumbs linkAs={RouterLink} items={path(2)} />);
    expect(screen.getByRole('link')).toHaveAttribute('data-router');
  });
});
