import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SermonDetail from '../../../src/services/app/page/sermon-detail'
import { sampleData } from '../../../src/lib/sample-church'

const { id } = sampleData.sermons[0]

const meta = {
  id: 'app-sermon-detail',
  title: '사용자/설교 상세',
  component: SermonDetail,
  parameters: { nextjs: { navigation: { pathname: `/sermons/${id}`, segments: [['id', id]] } } },
} satisfies Meta<typeof SermonDetail>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
