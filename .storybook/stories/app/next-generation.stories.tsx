import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import NextGeneration from '../../../src/services/app/page/next-generation'

const meta = {
  id: 'app-next-generation',
  title: '사용자/다음세대',
  component: NextGeneration,
  parameters: { nextjs: { navigation: { pathname: '/next-generation' } } },
} satisfies Meta<typeof NextGeneration>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
