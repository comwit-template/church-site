import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Prayer from '../../../src/services/app/page/prayer'

const meta = {
  id: 'app-prayer',
  title: '사용자/기도 요청',
  component: Prayer,
  parameters: { nextjs: { navigation: { pathname: '/prayer' } } },
} satisfies Meta<typeof Prayer>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
