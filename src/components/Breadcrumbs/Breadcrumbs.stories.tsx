import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumbs } from './Breadcrumbs';

const icon = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
} as const;

function HomeIcon() {
  return (
    <svg {...icon}>
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-7h6v7" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg {...icon}>
      <path d="M4 20V10M12 20V4M20 20v-7" />
    </svg>
  );
}

const path = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Workspace', href: '#workspace' },
  { label: 'Reports', href: '#reports' },
  { label: 'Social', href: '#social' },
  { label: 'Export' },
];

const meta = {
  title: 'Components/Breadcrumbs',
  component: Breadcrumbs,
  args: { items: path, size: 'md', maxItems: 4 },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Depth: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <Breadcrumbs items={[path[0], { label: 'Reports' }]} />
      <Breadcrumbs items={[path[0], path[2], { label: 'Export' }]} />
      <Breadcrumbs items={[path[0], path[2], path[3], { label: 'Export' }]} />
      <Breadcrumbs items={path} />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <Breadcrumbs size="sm" items={path} />
      <Breadcrumbs size="md" items={path} />
      <Breadcrumbs size="lg" items={path} />
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <Breadcrumbs
      items={[
        { label: 'Dashboard', href: '#dashboard', icon: <HomeIcon /> },
        { label: 'Reports', href: '#reports', icon: <ChartIcon /> },
        { label: 'Export' },
      ]}
    />
  ),
};

/** Домик вместо названия главной. */
export const HomeIconOnly: Story = {
  render: () => (
    <Breadcrumbs
      items={[
        { label: 'Home', href: '#home', icon: <HomeIcon />, iconOnly: true },
        { label: 'Reports', href: '#reports' },
        { label: 'Export' },
      ]}
    />
  ),
};

/** Длинное название текущей страницы обрезается, путь остаётся в одну строку. */
export const LongTitle: Story = {
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '#home' },
          { label: 'Articles', href: '#articles' },
          { label: 'Chinese numbers: from zero to a billion' },
        ]}
      />
    </div>
  ),
};
