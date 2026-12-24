import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import { AdminSermons } from '../../../src/services/admin/page/contents'

const meta = {
  id: 'admin-sermons',
  title: '어드민/설교',
  component: AdminSermons,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.dashboard } } },
} satisfies Meta<typeof AdminSermons>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Editing: Story = {
  name: '고치기',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click((await canvas.findAllByRole('button', { name: /고치기$/ }))[2])
    await expect(await within(document.body).findByRole('dialog')).toBeVisible()
  },
}
