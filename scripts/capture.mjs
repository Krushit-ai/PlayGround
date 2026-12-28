import { createRequire } from 'node:module'
import { readFileSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const url = process.env.CAPTURE_URL
const outputDir = process.env.CAPTURE_DIR
if (!url || !outputDir) {
  console.error('Set CAPTURE_URL and CAPTURE_DIR.')
  process.exit(1)
}

const runtimePlaywright = join(process.env.HOME || '', '.local/share/omgithub-playwright')
const requireFromRuntime = createRequire(join(runtimePlaywright, 'package.json'))

let chromium
let config
try {
  ;({ chromium } = requireFromRuntime('playwright'))
  const platform = process.platform === 'darwin' ? 'metal.json' : 'linux.json'
  config = JSON.parse(readFileSync(join(runtimePlaywright, platform), 'utf8'))
  if (process.platform === 'linux') {
    process.env.DISPLAY ||= ':' + readFileSync(join(runtimePlaywright, 'display'), 'utf8').trim()
  }
} catch (error) {
  console.error(`Capture browser setup failed: ${error.message}`)
  process.exit(75)
}

// Keep the runtime's screenshot provenance hook when available.
try {
  const runtimeDir = process.env.RUNTIME_DIR || '/home/runner/work/_temp/omgithub-runtime'
  const wip = createRequire(import.meta.url)(join(runtimeDir, 'scripts/wip-screenshots.cjs'))
  wip.instrument({ chromium })
} catch {
  // Instrumentation is optional; direct captures still land in CAPTURE_DIR.
}

const mkdirStart = Date.now()
mkdirSync(outputDir, { recursive: true })
console.log(`[timing] prepare capture dir: ${Date.now() - mkdirStart} ms`)

const transient = (message, cause) => {
  const error = new Error(cause ? `${message}: ${cause.message || cause}` : message)
  error.exitCode = 75
  return error
}
const defect = (message) => {
  const error = new Error(message)
  error.exitCode = 1
  return error
}

let targetOrigin
try {
  targetOrigin = new URL(url).origin
} catch {
  console.error(`Invalid CAPTURE_URL: ${url}`)
  process.exit(1)
}

const views = [
  { name: 'desktop', width: 1440, height: 900, context: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  {
    name: 'mobile',
    width: 390,
    height: 844,
    context: {
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    },
  },
]

async function captureView(browser, view) {
  const viewStart = Date.now()
  let context
  try {
    context = await browser
      .newContext({ ...view.context, locale: 'en-US' })
      .catch((error) => { throw transient('Browser context creation failed', error) })
    const page = await context
      .newPage()
      .catch((error) => { throw transient('Browser page creation failed', error) })
    page.setDefaultTimeout(45000)

    const pageErrors = []
    const failedResponses = []
    page.on('pageerror', (error) => pageErrors.push(error.message))
    page.on('response', (response) => {
      if (response.status() < 400) return
      let origin = ''
      try { origin = new URL(response.url()).origin } catch {}
      if (origin === targetOrigin) failedResponses.push({ status: response.status(), url: response.url() })
    })

    let response
    const navStart = Date.now()
    try {
      response = await page.goto(url, { waitUntil: 'load', timeout: 60000 })
    } catch (error) {
      throw transient(`Navigation failed for ${url}`, error)
    }
    console.log(`[timing] ${view.name} navigation: ${Date.now() - navStart} ms`)
    if (!response) throw transient(`Navigation returned no response for ${url}`)
    if (!response.ok()) {
      const status = response.status()
      const message = `HTTP ${status} loading ${url}`
      if (status >= 500 || status === 408 || status === 429) throw transient(message)
      throw defect(message)
    }

    const renderStart = Date.now()
    await page.locator('body').waitFor({ state: 'visible', timeout: 15000 }).catch((error) => {
      throw defect(`Page body did not render: ${error.message}`)
    })
    await page.waitForFunction(() => document.fonts.status === 'loaded', null, { timeout: 30000 }).catch(() => {})
    await page.waitForFunction(() => {
      const canvas = document.getElementById('game-canvas')
      const loading = document.getElementById('loading')
      const canvasReady = !canvas || (canvas.width > 0 && canvas.height > 0 && canvas.clientWidth > 0)
      if (!loading) return canvasReady
      const style = getComputedStyle(loading)
      const loadingDone =
        loading.classList.contains('done') ||
        style.display === 'none' ||
        style.visibility === 'hidden' ||
        Number(style.opacity) === 0
      return canvasReady && loadingDone
    }, null, { timeout: 45000 }).catch((error) => {
      throw defect(`Rendered content did not become ready: ${error.message}`)
    })

    const startButton = await page.evaluate(() => {
      const button = document.getElementById('start-btn')
      if (!button) return false
      const style = getComputedStyle(button)
      if (button.disabled || button.offsetParent === null || style.visibility === 'hidden' || style.display === 'none') return false
      button.click()
      return true
    })
    if (startButton) {
      await page.waitForFunction(() => window.__spiderGame && window.__spiderGame.state === 'playing', null, { timeout: 45000 }).catch((error) => {
        throw defect(`Game failed to start after clicking Start: ${error.message}`)
      })
    }
    await page.waitForTimeout(1500)
    console.log(`[timing] ${view.name} wait for rendered content: ${Date.now() - renderStart} ms`)

    if (pageErrors.length) throw defect(`Page error on ${view.name}: ${pageErrors[0]}`)
    const transientResponse = failedResponses.find((entry) => entry.status >= 500 || entry.status === 408 || entry.status === 429)
    if (transientResponse) throw transient(`HTTP ${transientResponse.status}: ${transientResponse.url}`)
    if (failedResponses.length) throw defect(`HTTP ${failedResponses[0].status}: ${failedResponses[0].url}`)

    const renderedState = await page.evaluate(() => {
      const canvas = document.getElementById('game-canvas')
      const game = window.__spiderGame
      return {
        canvas: canvas ? [canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight] : null,
        state: game ? game.state : null,
        textLength: document.body.innerText.trim().length,
      }
    })
    if (!renderedState.canvas || renderedState.canvas[2] < 100 || renderedState.canvas[3] < 100) {
      throw defect(`${view.name} canvas is missing or too small: ${JSON.stringify(renderedState)}`)
    }
    if (renderedState.state !== null && renderedState.state !== 'playing') {
      throw defect(`${view.name} game state is ${renderedState.state}, expected playing`)
    }
    if (renderedState.textLength < 10) {
      throw defect(`${view.name} page has no rendered text content`)
    }

    const shotStart = Date.now()
    const screenshotPath = join(resolve(outputDir), `final-${view.name}.png`)
    await page.screenshot({ path: screenshotPath, type: 'png', timeout: 90000 }).catch((error) => {
      if (error.name === 'TimeoutError' || !browser.isConnected()) throw transient(`Screenshot failed on ${view.name}`, error)
      throw error
    })
    console.log(`[timing] ${view.name} screenshot: ${Date.now() - shotStart} ms`)
    console.log(`Capture ${view.name}: final-${view.name}.png (${Date.now() - viewStart} ms)`)
  } finally {
    if (context) await context.close().catch(() => {})
  }
}

let exitCode = 0
let browser
try {
  const launchStart = Date.now()
  browser = await chromium
    .launch({ ...config.browser.launchOptions, timeout: 30000 })
    .catch((error) => { throw transient('Browser launch failed', error) })
  console.log(`[timing] browser launch: ${Date.now() - launchStart} ms`)
  for (const view of views) await captureView(browser, view)
} catch (error) {
  console.error(error?.stack || String(error))
  exitCode = error?.exitCode === 75 ? 75 : 1
} finally {
  if (browser) {
    const closeStart = Date.now()
    await browser.close().catch((error) => {
      console.error(`Browser close failed: ${error.message}`)
      if (!exitCode) exitCode = 75
    })
    console.log(`[timing] browser close: ${Date.now() - closeStart} ms`)
  }
}
process.exit(exitCode)
