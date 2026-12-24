import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { adminRoutes } from '../../../src/lib/admin-routes'
import AdminChurch from '../../../src/services/admin/page/church'

const meta = {
  id: 'admin-church',
  title: '어드민/교회 정보',
  component: AdminChurch,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.church } } },
} satisfies Meta<typeof AdminChurch>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
