import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import News from '../../../src/services/app/page/news'

const meta = {
  id: 'app-news',
  title: '사용자/소식',
  component: News,
  parameters: { nextjs: { navigation: { pathname: '/news' } } },
} satisfies Meta<typeof News>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
