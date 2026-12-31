/**
 * @file Test the server response and hydrated page against the same production build.
 */

import { fileURLToPath } from 'node:url'
import { $fetch, createPage, setup } from '@nuxt/test-utils/e2e'
import { describe, expect, it } from 'vitest'

/**
 * Setup test environment
 *
 * @see [Setup Vitest](https://github.com/nuxt/test-utils/blob/main/src/e2e/setup/vitest.ts#L3)
 */
await setup({
  rootDir: fileURLToPath(new URL('../../', import.meta.url)),
  browser: true,
})

describe('server', () => {
  it('/ -> should contain html doctype', async () => {
    const html = await $fetch<string>('/')
    expect(html.slice(0, 15)).toMatchInlineSnapshot(`"<!DOCTYPE html>"`)
  })
})

describe('browser', () => {
  it('/ -> should contain html doctype', async () => {
    // Render page in headless browser and wait until hydration is complete
    const page = await createPage('/')
    const html = await page.content()
    expect(html).toContain('<!DOCTYPE html>')
    await page.close()
  })
})
