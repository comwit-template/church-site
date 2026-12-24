import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Bulletins from '../../../src/services/app/page/bulletins'

const meta = {
  id: 'app-bulletins',
  title: '사용자/주보',
  component: Bulletins,
  parameters: { nextjs: { navigation: { pathname: '/bulletins' } } },
} satisfies Meta<typeof Bulletins>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
