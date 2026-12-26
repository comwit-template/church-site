import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import Register from '../../../src/services/app/page/register'

const meta = {
  id: 'app-register',
  title: '사용자/새가족 등록',
  component: Register,
  parameters: { nextjs: { navigation: { pathname: '/welcome/register' } } },
} satisfies Meta<typeof Register>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const NeedsConsent: Story = {
  name: '동의하지 않음',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(await canvas.findByLabelText(/^이름/), '김하늘')
    await userEvent.type(canvas.getByLabelText(/^전화번호/), '000-0000-0000')
    await userEvent.click(canvas.getByRole('button', { name: /등록하기|이 브라우저에만 저장/ }))
    await expect(await canvas.findByText('개인정보 수집·이용에 동의해 주세요.')).toBeVisible()
  },
}
