import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { McMcidButton } from '@/registry/ui/mc-mcid-button';

const meta: Meta<typeof McMcidButton> = {
  title: 'Components/McMcidButton',
  component: McMcidButton,
  argTypes: {
    appearance: {
      control: 'select',
      options: ['filled', 'primary', 'outline'],
    },
    text: {
      control: 'select',
      options: ['signin', 'signup', 'continue'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    isLoading: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    appearance: 'filled',
    text: 'signin',
    size: 'md',
    isLoading: false,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof McMcidButton>;

export const Default: Story = {};

export const Appearances: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <McMcidButton {...args} appearance="filled" />
      <McMcidButton {...args} appearance="primary" />
      <McMcidButton {...args} appearance="outline" />
    </div>
  ),
};

export const Labels: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <McMcidButton {...args} text="signin" />
      <McMcidButton {...args} text="signup" />
      <McMcidButton {...args} text="continue" />
    </div>
  ),
};

export const Loading: Story = {
  args: { isLoading: true, children: 'Signing in' },
};
