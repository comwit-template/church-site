import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import { AdminNews } from '../../../src/services/admin/page/contents'

const meta = {
  id: 'admin-news',
  title: '어드민/소식',
  component: AdminNews,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.news } } },
} satisfies Meta<typeof AdminNews>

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
