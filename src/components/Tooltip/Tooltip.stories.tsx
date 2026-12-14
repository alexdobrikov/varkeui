import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronLeftIcon, ChevronRightIcon, PlusIcon, TrashIcon } from '../../icons';
import { IconButton } from '../Button';
import { Tooltip } from './Tooltip';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: {
    content: 'Добавить',
    placement: 'top',
    children: <IconButton aria-label="Добавить" icon={<PlusIcon />} />,
  },
  decorators: [
    (Story) => <div style={{ display: 'inline-block', padding: '48px 24px 16px' }}>{Story()}</div>,
  ],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const IconToolbar: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 4 }}>
      <Tooltip content="Назад">
        <IconButton aria-label="Назад" icon={<ChevronLeftIcon />} size="sm" variant="ghost" />
      </Tooltip>
      <Tooltip content="Вперёд">
        <IconButton aria-label="Вперёд" icon={<ChevronRightIcon />} size="sm" variant="ghost" />
      </Tooltip>
      <Tooltip content="Удалить">
        <IconButton aria-label="Удалить" icon={<TrashIcon />} size="sm" variant="ghost" />
      </Tooltip>
    </div>
  ),
};

export const Bottom: Story = { args: { placement: 'bottom' } };
