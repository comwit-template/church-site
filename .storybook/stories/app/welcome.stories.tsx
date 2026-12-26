import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Welcome from '../../../src/services/app/page/welcome'

const meta = {
  id: 'app-welcome',
  title: '사용자/첫 방문 안내',
  component: Welcome,
  parameters: { nextjs: { navigation: { pathname: '/welcome' } } },
} satisfies Meta<typeof Welcome>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
