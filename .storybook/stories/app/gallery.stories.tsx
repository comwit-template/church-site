import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Gallery from '../../../src/services/app/page/gallery'

const meta = {
  id: 'app-gallery',
  title: '사용자/사진첩',
  component: Gallery,
  parameters: { nextjs: { navigation: { pathname: '/gallery' } } },
} satisfies Meta<typeof Gallery>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
