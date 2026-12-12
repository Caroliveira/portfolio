import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const PAGES = ['/', '/pt', '/projects', '/pt/projects', '/experience', '/pt/experience']

// Fake Turnstile: hands out a token right away, like the real widget does for most people.
const FAKE_TURNSTILE = `window.turnstile = {
  render: (el, o) => { setTimeout(() => o.callback('fake-token'), 50); return 'w1' },
  reset: () => {}
}`

const stubTurnstile = (page: Page) =>
  page.route('https://challenges.cloudflare.com/**', route =>
    route.fulfill({ contentType: 'text/javascript', body: FAKE_TURNSTILE }))

const watchErrors = (page: Page) => {
  const errors: string[] = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  return errors
}

for (const path of PAGES) {
  test(`${path} loads without errors and passes WCAG 2.2 AA`, async ({ page }) => {
    const errors = watchErrors(page)
    await page.goto(path)
    await expect(page.locator('h1')).toBeVisible()
    // Contrast is measured once the entrance animations have finished.
    await page.waitForFunction(() => document.getAnimations()
      .every(a => a.playState !== 'running' || a.effect?.getTiming().iterations === Infinity))
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(', ')}`)).toEqual([])
    expect(errors).toEqual([])
  })
}

test('the home page card leads to the request form', async ({ page }) => {
  await page.goto('/pt')
  await page.getByRole('link', { name: /Tem um app em mente|Sob encomenda/i }).first().click()
  await expect(page).toHaveURL(/\/pt\/projects#contact$/)
  await expect(page.getByRole('heading', { name: 'Tem um problema que merecia um app?' })).toBeVisible()
})

test('someone sends a project request and gets the letter', async ({ page }) => {
  await stubTurnstile(page)
  let sent: Record<string, string> | undefined
  await page.route('**/api/contact', async (route) => {
    sent = route.request().postDataJSON()
    await route.fulfill({ json: { ok: true } })
  })

  await page.goto('/pt/projects#contact')
  await page.getByLabel('Seu nome').fill('Maria Teste')
  await page.getByLabel('Seu email').fill('maria@example.com')
  await page.getByLabel('O que você precisa, e para quem é?').fill('Um app para a minha padaria.')
  await page.getByRole('button', { name: /Enviar ideia/ }).click()

  await expect(page.getByRole('heading', { name: 'Chegou aqui, Maria!' })).toBeVisible()
  await expect(page.getByText('maria@example.com')).toBeVisible()
  expect(sent).toMatchObject({ name: 'Maria Teste', email: 'maria@example.com', turnstile: 'fake-token', website: '' })

  const { violations } = await new AxeBuilder({ page }).include('#contact').withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()
  expect(violations.map(v => v.id)).toEqual([])
})

test('when Cloudflare asks for a click, the form asks for it instead of sending', async ({ page }) => {
  await page.route('https://challenges.cloudflare.com/**', route => route.fulfill({
    contentType: 'text/javascript',
    body: `window.turnstile = { render: (el, o) => { setTimeout(() => o['before-interactive-callback'](), 50); return 'w1' }, reset: () => {} }`
  }))
  let posted = false
  await page.route('**/api/contact', (route) => { posted = true; return route.fulfill({ json: { ok: true } }) })

  await page.goto('/pt/projects#contact')
  await page.getByLabel('Seu nome').fill('Maria')
  await page.getByLabel('Seu email').fill('maria@example.com')
  await page.getByLabel('O que você precisa, e para quem é?').fill('Um app.')
  await page.getByRole('button', { name: /Enviar ideia/ }).click()

  await expect(page.getByRole('alert')).toContainText('marque a caixa acima')
  expect(posted).toBe(false)
})

test('a failed send keeps the text and offers the email address', async ({ page }) => {
  await stubTurnstile(page)
  await page.route('**/api/contact', route => route.fulfill({ status: 502, json: { error: 'send_failed' } }))

  await page.goto('/projects#contact')
  await page.getByLabel('Your name').fill('Ann')
  await page.getByLabel('Your email').fill('ann@example.com')
  await page.getByLabel(/What do you need/).fill('An app.')
  await page.getByRole('button', { name: /Send/ }).click()

  await expect(page.getByRole('alert')).toContainText('contato@linaoliveira.dev')
  await expect(page.getByLabel(/What do you need/)).toHaveValue('An app.')
})
