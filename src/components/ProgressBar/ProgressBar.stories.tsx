import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar } from './ProgressBar';

const meta = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  args: { value: 25, max: 100, label: 'Уже заполнено', tone: 'info', showValue: true },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Tones: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <ProgressBar label="Уже заполнено" max={5} value={2} />
      <ProgressBar label="Уже заполнено" max={5} tone="success" value={5} />
      <ProgressBar label="Уже заполнено" max={5} tone="accent" value={3} />
    </div>
  ),
};

export const BarOnly: Story = { args: { label: undefined, showValue: false, value: 60 } };
