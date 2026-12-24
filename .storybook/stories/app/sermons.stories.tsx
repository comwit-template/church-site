import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Sermons from '../../../src/services/app/page/sermons'

const meta = {
  id: 'app-sermons',
  title: '사용자/설교',
  component: Sermons,
  parameters: { nextjs: { navigation: { pathname: '/sermons' } } },
} satisfies Meta<typeof Sermons>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
