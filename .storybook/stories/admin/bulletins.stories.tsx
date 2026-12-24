import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import { AdminBulletins } from '../../../src/services/admin/page/contents'

const meta = {
  id: 'admin-bulletins',
  title: '어드민/주보',
  component: AdminBulletins,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.bulletins } } },
} satisfies Meta<typeof AdminBulletins>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Editing: Story = {
  name: '고치기',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click((await canvas.findAllByRole('button', { name: /고치기$/ }))[0])
    await expect(await within(document.body).findByRole('dialog')).toBeVisible()
  },
}
