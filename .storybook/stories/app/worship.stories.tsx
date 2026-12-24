import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Worship from '../../../src/services/app/page/worship'

const meta = {
  id: 'app-worship',
  title: '사용자/예배 안내',
  component: Worship,
  parameters: { nextjs: { navigation: { pathname: '/worship' } } },
} satisfies Meta<typeof Worship>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
