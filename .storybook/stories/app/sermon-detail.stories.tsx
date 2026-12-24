import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SermonDetail from '../../../src/services/app/page/sermon-detail'

const meta = {
  id: 'app-sermon-detail',
  title: '사용자/설교 상세',
  component: SermonDetail,
  parameters: { nextjs: { navigation: { pathname: '/sermons/sermon-1213', segments: [['id', 'sermon-1213']] } } },
} satisfies Meta<typeof SermonDetail>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
