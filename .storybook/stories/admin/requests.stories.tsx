import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import AdminRequests from '../../../src/services/admin/page/requests'

const meta = {
  id: 'admin-requests',
  title: '어드민/새가족·기도',
  component: AdminRequests,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.requests } } },
} satisfies Meta<typeof AdminRequests>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Done: Story = {
  name: '안내 마침',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const [first] = await canvas.findAllByRole('checkbox')
    await userEvent.click(first)
    await expect((await canvas.findAllByRole('checkbox'))[0]).toBeChecked()
  },
}
