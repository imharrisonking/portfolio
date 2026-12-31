import type { SceneKind } from '../data'

const BAYER8 = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36,
  14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23,
  61, 29, 53, 21,
]

function hash2(x: number, y: number): number {
  let n = Math.imul(x, 0x165667b1) + Math.imul(y, 0x27d4eb2f)
  n = Math.imul(n ^ (n >>> 13), 0x4bf19f61)
  return ((n ^ (n >>> 16)) >>> 0) / 0x100000000
}

const ASSET_URLS: Partial<Record<SceneKind, string>> = {
  lccc: '/portfolio/lccc.webp',
  canopy: '/portfolio/canopy.webp',
  structa: '/portfolio/structa.webp',
  bath: '/portfolio/bath.svg',
}

const assetImages: Partial<Record<SceneKind, HTMLImageElement>> = {}
const assetListeners: Partial<Record<SceneKind, Set<() => void>>> = {}

function subscribeAssetImg(kind: SceneKind, onLoad: () => void): () => void {
  const src = ASSET_URLS[kind]
  if (!src || typeof Image === 'undefined') return () => {}

  let img = assetImages[kind]
  if (!img) {
    img = new Image()
    assetImages[kind] = img
    assetListeners[kind] = new Set()
    img.onload = () => {
      const cbs = assetListeners[kind]
      assetListeners[kind] = undefined
      cbs?.forEach((fn) => fn())
    }
    img.onerror = () => {
      assetListeners[kind]?.clear()
      assetListeners[kind] = undefined
      delete assetImages[kind]
    }
    img.src = src
  }

  if (img.complete && img.naturalWidth > 0) return () => {}

  const listeners = (assetListeners[kind] ??= new Set())
  listeners.add(onLoad)
  return () => {
    assetListeners[kind]?.delete(onLoad)
  }
}

function drawScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  kind: SceneKind,
): void {
  ctx.save()
  const assetImg = assetImages[kind]
  if (assetImg && assetImg.complete && assetImg.naturalWidth > 0) {
    const iw = assetImg.naturalWidth
    const ih = assetImg.naturalHeight
    const scale = Math.max(w / iw, h / ih)
    const dw = iw * scale
    const dh = ih * scale
    ctx.drawImage(assetImg, (w - dw) / 2, (h - dh) / 2, dw, dh)
    ctx.restore()
    return
  }

  if (kind === 'lccc') {
    ctx.fillStyle = '#5fbb46'
    ctx.fillRect(0, 0, w, h)
  } else if (kind === 'structa') {
    ctx.fillStyle = '#fafaf9'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#e7e5e4'
    ctx.lineWidth = Math.max(1, w * 0.003)
    const step = Math.max(10, w / 18)
    for (let x = step; x < w; x += step) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    ctx.strokeStyle = '#292524'
    ctx.lineWidth = Math.max(2, w * 0.008)
    ctx.strokeRect(w * 0.14, h * 0.16, w * 0.72, h * 0.68)
    ctx.beginPath()
    ctx.moveTo(w * 0.48, h * 0.16)
    ctx.lineTo(w * 0.48, h * 0.58)
    ctx.moveTo(w * 0.14, h * 0.52)
    ctx.lineTo(w * 0.36, h * 0.52)
    ctx.moveTo(w * 0.62, h * 0.44)
    ctx.lineTo(w * 0.86, h * 0.44)
    ctx.stroke()
    ctx.fillStyle = 'rgba(21, 93, 252, 0.16)'
    ctx.fillRect(w * 0.48, h * 0.16, w * 0.38, h * 0.28)
    ctx.fillStyle = '#155dfc'
    ctx.fillRect(w * 0.22, h * 0.25, w * 0.16, h * 0.14)
    ctx.fillStyle = '#f5a623'
    ctx.beginPath()
    ctx.arc(w * 0.68, h * 0.66, Math.min(w, h) * 0.09, 0, Math.PI * 2)
    ctx.fill()
  } else if (kind === 'canopy') {
    ctx.fillStyle = '#121816'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(255,255,255,0.09)'
    ctx.lineWidth = Math.max(1, w * 0.003)
    const step = Math.max(14, w / 14)
    for (let x = step; x < w; x += step) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    const roofs: Array<[number, number, number, number, string]> = [
      [0.12, 0.18, 0.28, 0.26, '#10b981'],
      [0.46, 0.14, 0.38, 0.3, '#2450ff'],
      [0.16, 0.54, 0.34, 0.3, '#2450ff'],
      [0.58, 0.52, 0.28, 0.28, '#10b981'],
    ]
    roofs.forEach(([rx, ry, rw, rh, col]) => {
      ctx.fillStyle = col
      ctx.fillRect(w * rx, h * ry, w * rw, h * rh)
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = Math.max(1.5, w * 0.006)
      ctx.strokeRect(w * rx, h * ry, w * rw, h * rh)
      ctx.beginPath()
      ctx.moveTo(w * rx, h * (ry + rh * 0.5))
      ctx.lineTo(w * (rx + rw), h * (ry + rh * 0.5))
      ctx.stroke()
    })
  } else if (kind === 'rencal') {
    ctx.fillStyle = '#f5f6f8'
    ctx.fillRect(0, 0, w, h)
    const cols = 10
    const rows = 6
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const v = 0.5 + 0.5 * Math.sin(c * 0.65 + r * 0.45)
        ctx.fillStyle = v > 0.65 ? '#2450ff' : v > 0.35 ? '#94a3b8' : '#e2e8f0'
        ctx.fillRect(
          w * (0.08 + c * 0.084),
          h * (0.14 + r * 0.12),
          w * 0.076,
          h * 0.105,
        )
      }
    }
    ctx.strokeStyle = '#0f172a'
    ctx.lineWidth = Math.max(2, w * 0.008)
    ctx.beginPath()
    for (let i = 0; i <= 24; i++) {
      const t = i / 24
      const y = h * (0.76 - 0.56 / (1 + Math.exp(-(t - 0.48) * 10)))
      if (i === 0) ctx.moveTo(w * (0.08 + t * 0.84), y)
      else ctx.lineTo(w * (0.08 + t * 0.84), y)
    }
    ctx.stroke()
  } else if (kind === 'bath') {
    ctx.fillStyle = '#003b73'
    ctx.fillRect(0, 0, w, h)
  } else if (kind === 'docs') {
    ctx.fillStyle = '#fafaf9'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#141417'
    ctx.fillRect(0, 0, w, h * 0.13)
    ctx.fillStyle = '#2450ff'
    ctx.fillRect(w * 0.04, h * 0.04, w * 0.045, h * 0.05)
    ctx.fillStyle = '#f5a623'
    ctx.fillRect(w * 0.84, h * 0.04, w * 0.12, h * 0.05)
    ctx.fillStyle = '#ededea'
    ctx.fillRect(0, h * 0.13, w * 0.25, h * 0.87)
    for (let r = 0; r < 6; r++) {
      ctx.fillStyle = r === 2 ? '#2450ff' : '#74747c'
      ctx.fillRect(
        w * (r % 2 ? 0.06 : 0.035),
        h * (0.21 + r * 0.115),
        w * (r === 2 ? 0.15 : 0.12),
        h * 0.045,
      )
    }
    ctx.strokeStyle = '#d6d3d1'
    ctx.lineWidth = Math.max(1, w * 0.004)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(w * 0.3, h * 0.21, w * 0.34, h * 0.68)
    ctx.strokeRect(w * 0.3, h * 0.21, w * 0.34, h * 0.68)
    ctx.fillStyle = '#141417'
    ctx.fillRect(w * 0.34, h * 0.29, w * 0.2, h * 0.07)
    ctx.fillStyle = '#94a3b8'
    for (let l = 0; l < 4; l++) {
      ctx.fillRect(
        w * 0.34,
        h * (0.42 + l * 0.085),
        w * (0.24 - l * 0.025),
        h * 0.035,
      )
    }
    ctx.fillStyle = '#2450ff'
    ctx.fillRect(w * 0.68, h * 0.21, w * 0.27, h * 0.32)
    ctx.fillStyle = '#141417'
    ctx.fillRect(w * 0.68, h * 0.58, w * 0.27, h * 0.31)
    ctx.fillStyle = '#f5a623'
    ctx.fillRect(w * 0.72, h * 0.65, w * 0.14, h * 0.06)
  }

  ctx.restore()
}

function hexRgb(hex: string): [number, number, number] {
  const c = parseInt(hex.replace('#', ''), 16)
  return [(c >> 16) & 255, (c >> 8) & 255, c & 255]
}

type BakedDither = {
  base: ImageData
  work: ImageData
  mask: Uint8Array
  bw: number
  bh: number
}

function bakeDither(
  sceneKind: SceneKind,
  bw: number,
  bh: number,
  equalize: boolean,
  darkHex = '#000000',
  lightHex = '#ffffff',
): BakedDither | null {
  const off = document.createElement('canvas')
  off.width = bw
  off.height = bh
  const octx = off.getContext('2d', { willReadFrequently: true })
  if (!octx) return null

  drawScene(octx, bw, bh, sceneKind)
  const img = octx.getImageData(0, 0, bw, bh)
  const d = img.data
  const total = bw * bh
  const lum = new Float32Array(total)
  for (let i = 0; i < total; i++) {
    lum[i] =
      (0.299 * d[4 * i] + 0.587 * d[4 * i + 1] + 0.114 * d[4 * i + 2]) / 255
  }

  if (equalize) {
    const hist = new Uint32Array(256)
    for (let i = 0; i < total; i++) hist[(lum[i] * 255) | 0]++
    const cdf = new Float32Array(256)
    let acc = 0
    for (let i = 0; i < 256; i++) {
      acc += hist[i]
      cdf[i] = acc / total
    }
    for (let i = 0; i < total; i++) {
      lum[i] = 0.45 * lum[i] + 0.55 * cdf[(lum[i] * 255) | 0]
    }
  }

  const dk = hexRgb(darkHex)
  const lt = hexRgb(lightHex)
  const base = new ImageData(bw, bh)
  const work = new ImageData(bw, bh)
  const mask = new Uint8Array(total)
  for (let y = 0, i = 0; y < bh; y++) {
    for (let x = 0; x < bw; x++, i++) {
      const b = BAYER8[(y & 7) * 8 + (x & 7)]
      const thr = (b + 0.5) / 64
      const col = lum[i] > thr ? lt : dk
      base.data[4 * i] = work.data[4 * i] = col[0]
      base.data[4 * i + 1] = work.data[4 * i + 1] = col[1]
      base.data[4 * i + 2] = work.data[4 * i + 2] = col[2]
      base.data[4 * i + 3] = work.data[4 * i + 3] = 255
      mask[i] = b
    }
  }
  return { base, work, mask, bw, bh }
}

function renderDitherProgress(
  ctx: CanvasRenderingContext2D,
  baked: BakedDither,
  L: number,
): void {
  if (L >= 1) {
    ctx.clearRect(0, 0, baked.bw, baked.bh)
    return
  }
  if (L <= 0) {
    ctx.putImageData(baked.base, 0, 0)
    return
  }
  const cut = L * L * (3 - 2 * L) * 64
  const wd = baked.work.data
  const m = baked.mask
  for (let i = 0; i < m.length; i++) {
    wd[4 * i + 3] = m[i] < cut ? 0 : 255
  }
  ctx.putImageData(baked.work, 0, 0)
}

export type DitherCardController = {
  setTarget: (val: number, instant?: boolean) => void
  setColors: (darkHex: string, lightHex: string) => void
  destroy: () => void
}

export function mountDitherCard(
  wrap: HTMLElement,
  sceneKind: SceneKind,
  opts: {
    cell?: number
    equalize?: boolean
    initialL?: number
    darkHex?: string
    lightHex?: string
  } = {},
): DitherCardController {
  const cell = opts.cell ?? 2
  const equalize = sceneKind === 'canopy' ? true : opts.equalize !== false
  let darkHex = opts.darkHex ?? '#000000'
  let lightHex = opts.lightHex ?? '#ffffff'

  const bgCanvas = wrap.querySelector<HTMLCanvasElement>('.scene-canvas')
  const fgCanvas = wrap.querySelector<HTMLCanvasElement>('.dither-canvas')
  const bgCtx = bgCanvas?.getContext('2d')
  const fgCtx = fgCanvas?.getContext('2d')

  if (!bgCanvas || !fgCanvas || !bgCtx || !fgCtx) {
    return {
      setTarget: () => {},
      setColors: () => {},
      destroy: () => {},
    }
  }

  let baked: BakedDither | null = null
  let L = opts.initialL ?? 0
  let target = L
  let lastT = 0
  let raf = 0

  const paint = (t: number) => {
    raf = 0
    if (!baked) return
    if (L !== target) {
      const dt = lastT ? Math.min(50, Math.max(0, t - lastT)) : 16
      lastT = t
      L = Math.min(1, Math.max(0, L + (target > L ? dt / 750 : -dt / 500)))
      if (L === target) lastT = 0
    } else {
      lastT = 0
    }
    renderDitherProgress(fgCtx, baked, L)
    if (L !== target) raf = requestAnimationFrame(paint)
  }

  const resize = () => {
    const w = Math.max(24, wrap.clientWidth)
    const h = Math.max(16, wrap.clientHeight)
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    bgCanvas.width = Math.round(w * dpr)
    bgCanvas.height = Math.round(h * dpr)
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    drawScene(bgCtx, w, h, sceneKind)

    const bw = Math.max(8, Math.ceil(w / cell))
    const bh = Math.max(8, Math.ceil(h / cell))
    fgCanvas.width = bw
    fgCanvas.height = bh
    baked = bakeDither(sceneKind, bw, bh, equalize, darkHex, lightHex)
    if (baked) renderDitherProgress(fgCtx, baked, L)
  }

  const ro = new ResizeObserver(resize)
  ro.observe(wrap)
  const unsubscribeAsset = subscribeAssetImg(sceneKind, resize)
  resize()

  const setTarget = (val: number, instant = false) => {
    target = val
    if (instant || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      L = val
      lastT = 0
      if (baked) renderDitherProgress(fgCtx, baked, L)
      return
    }
    if (!raf) raf = requestAnimationFrame(paint)
  }

  return {
    setTarget,
    setColors(nextDark: string, nextLight: string) {
      darkHex = nextDark
      lightHex = nextLight
      resize()
    },
    destroy() {
      cancelAnimationFrame(raf)
      unsubscribeAsset()
      ro.disconnect()
    },
  }
}

type Vec2 = [number, number]

type RunnerPose = {
  dir: number
  knee?: number
  elbow?: number
  hip: Vec2
  neck: Vec2
  head: Vec2
  hand1: Vec2
  hand2: Vec2
  foot1: Vec2
  foot2: Vec2
}

type PoseKey = 'hip' | 'neck' | 'head' | 'hand1' | 'hand2' | 'foot1' | 'foot2'

type RunnerAction = {
  dur: number
  t?: number
  at: (t: number) => RunnerPose
  done?: () => void
}

export type WordmarkController = {
  setPaused: (paused: boolean) => void
  setPalette: (fg: string, bg: string, head: string) => void
  destroy: () => void
}

export function mountWordmark(
  host: HTMLElement,
  opts: {
    cell?: number
    tile?: number
    fgColor?: string
    bgColor?: string
    headColor?: string
    initialPaused?: boolean
  } = {},
): WordmarkController {
  const cell = opts.cell ?? 3
  const tile = opts.tile ?? 3
  let fgHex = opts.fgColor ?? '#000000'
  let bgHex = opts.bgColor ?? '#ffffff'
  let headHex = opts.headColor ?? '#2450ff'

  const textEl = host.querySelector<HTMLElement>('.wm-text')
  const bitsCanvas = host.querySelector<HTMLCanvasElement>('.wm-bits')
  const runnerCanvas = host.querySelector<HTMLCanvasElement>('.wm-runner')
  const headCanvas = host.querySelector<HTMLCanvasElement>('.wm-head')
  const bctx = bitsCanvas?.getContext('2d')
  const rctx = runnerCanvas?.getContext('2d')
  const hctx = headCanvas?.getContext('2d')

  if (
    !textEl ||
    !bitsCanvas ||
    !runnerCanvas ||
    !headCanvas ||
    !bctx ||
    !rctx ||
    !hctx
  ) {
    return {
      setPaused: () => {},
      setPalette: () => {},
      destroy: () => {},
    }
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

  let bw = 1
  let bh = 1
  let tw = 1
  let th = 1
  let baked: ImageData | null = null
  const holes = new Map<number, number>()
  const ptr = { active: false, x: 0, y: 0 }
  let paused = opts.initialPaused ?? reduced
  let raf = 0

  const PAD_X = 10
  const PAD_TOP = 30
  let rW = 40
  let rH = 60
  let roof: Float32Array | null = null
  let pos = { x: 14, y: 34, dir: 1 }
  let walkPhase = 0
  let queue: RunnerAction[] = []
  let curPose: RunnerPose | null = null
  let pausedLedge: number | null = null

  const smooth = (t: number) => t * t * (3 - 2 * t)
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t
  const lerpPt = (a: Vec2, b: Vec2, t: number): Vec2 => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
  ]
  const rnd = (a: number, b: number) => a + Math.random() * (b - a)
  const KEYS: PoseKey[] = [
    'hip',
    'neck',
    'head',
    'hand1',
    'hand2',
    'foot1',
    'foot2',
  ]

  const blendPose = (a: RunnerPose, b: RunnerPose, t: number): RunnerPose => {
    const out: RunnerPose = {
      dir: t < 0.5 ? a.dir : b.dir,
      knee: b.knee,
      elbow: b.elbow,
      hip: lerpPt(a.hip, b.hip, t),
      neck: lerpPt(a.neck, b.neck, t),
      head: lerpPt(a.head, b.head, t),
      hand1: lerpPt(a.hand1, b.hand1, t),
      hand2: lerpPt(a.hand2, b.hand2, t),
      foot1: lerpPt(a.foot1, b.foot1, t),
      foot2: lerpPt(a.foot2, b.foot2, t),
    }
    for (const k of KEYS) out[k] = lerpPt(a[k], b[k], t)
    return out
  }

  const groundAt = (x: number): number =>
    roof && x >= 0 && x < roof.length ? roof[Math.round(x)] : Infinity

  const poseStand = (
    x: number,
    y: number,
    dir: number,
    lean = 0,
  ): RunnerPose => {
    const hip: Vec2 = [x - 0.6 * dir, y - 5.0]
    const neck: Vec2 = [
      hip[0] + 0.6 * dir + 0.4 * dir * lean,
      hip[1] - 4.8 + 0.3 * Math.abs(lean),
    ]
    return {
      dir,
      hip,
      neck,
      head: [
        neck[0] + dir * (0.4 + 0.9 * lean),
        neck[1] - 2.4 - 0.2 * Math.max(0, lean),
      ],
      foot1: [x + 1.5 * dir, y],
      foot2: [x - 1.1 * dir, y],
      hand1: [neck[0] + 0.9 * dir, neck[1] + 4.4],
      hand2: [neck[0] - 0.7 * dir, neck[1] + 4.5],
    }
  }

  const poseWalk = (
    x: number,
    y: number,
    dir: number,
    ph: number,
    slope = 0,
  ): RunnerPose => {
    const s = Math.sin(ph)
    const c = Math.cos(ph)
    const h = slope / 3
    const stride = 2.4
    const lift = 1.9
    const hip: Vec2 = [x + 0.4 * dir, y - 5.2 + Math.abs(c) * 0.55]
    const neck: Vec2 = [hip[0] + dir * (0.9 + 0.18 * slope), hip[1] - 4.9]
    return {
      dir,
      hip,
      neck,
      head: [neck[0] + 0.45 * dir, neck[1] - 2.5],
      foot1: [
        x + dir * stride * c,
        Math.min(
          groundAt(x + dir * stride * c),
          y - h * stride * c - Math.max(0, s) * lift,
        ),
      ],
      foot2: [
        x - dir * stride * c,
        Math.min(
          groundAt(x - dir * stride * c),
          y + h * stride * c - Math.max(0, -s) * lift,
        ),
      ],
      hand1: [neck[0] - dir * 2.2 * c, neck[1] + 4.1 - Math.abs(c)],
      hand2: [neck[0] + dir * 2.2 * c, neck[1] + 4.1 - Math.abs(c)],
    }
  }

  const poseCrouch = (
    x: number,
    y: number,
    dir: number,
    k: number,
  ): RunnerPose => {
    const hip: Vec2 = [x - 0.6 * dir * k, y - 5.2 + 2.2 * k]
    const neck: Vec2 = [hip[0] + 1.6 * dir * k, hip[1] - 4.9 + 0.6 * k]
    return {
      dir,
      hip,
      neck,
      head: [neck[0] + 0.6 * dir, neck[1] - 2.5],
      foot1: [x + 1.3, y],
      foot2: [x - 1.2, y],
      hand1: [neck[0] - 2.4 * dir * k + 1.2 * (1 - k), neck[1] + 4.4 - 1.3 * k],
      hand2: [neck[0] - 3.0 * dir * k - 1.2 * (1 - k), neck[1] + 4.4 - 0.6 * k],
    }
  }

  const poseJump = (
    x: number,
    y: number,
    dir: number,
    t: number,
  ): RunnerPose => {
    const arc = Math.sin(Math.PI * t)
    const hip: Vec2 = [x, y - 5.2 + 1.1 * arc]
    const neck: Vec2 = [hip[0] + 1.4 * dir, hip[1] - 4.8 + 0.3]
    return {
      dir,
      hip,
      neck,
      head: [neck[0] + 0.7 * dir, neck[1] - 2.4],
      foot1: [x + dir * (0.4 + 2.5 * t), y - 1.1 * arc],
      foot2: [x - dir * (2.5 - 1.2 * t), y - 2.2 * arc],
      hand1: [neck[0] + 2.8 * dir, neck[1] - 2.2 + 2.8 * t],
      hand2: [
        neck[0] - 2.2 * dir * (1 - t) + 1.8 * dir * t,
        neck[1] + 1 - 1.8 * arc,
      ],
    }
  }

  const poseHang = (lx: number, ly: number, dir: number): RunnerPose => {
    const wall = lx - dir
    const hip: Vec2 = [wall - dir * 1.4, ly + 8.0]
    const neck: Vec2 = [wall - dir * 0.8, hip[1] - 4.8]
    return {
      dir,
      knee: dir,
      elbow: -dir,
      hip,
      neck,
      head: [neck[0] - 0.6 * dir, neck[1] - 2.0],
      hand1: [lx, ly],
      hand2: [wall, ly],
      foot1: [hip[0] + 0.4 * dir, hip[1] + 5.0],
      foot2: [hip[0] - 0.6 * dir, hip[1] + 4.6],
    }
  }

  const pushTween = (targetPose: RunnerPose, dur: number) => {
    let start: RunnerPose | null = null
    queue.push({
      dur,
      at: (t) =>
        blendPose(
          start ?? (start = curPose ?? targetPose),
          targetPose,
          smooth(t),
        ),
    })
  }

  const pushHold = (dur: number) => {
    queue.push({
      dur,
      at: () => curPose ?? poseStand(pos.x, pos.y, pos.dir, 0),
    })
  }

  const pushJump = (tx: number, ty: number) => {
    const sx = pos.x
    const sy = pos.y
    const dir = pos.dir
    const dx = Math.abs(tx - sx)
    const arc = 3.2 + 0.22 * dx + 0.38 * Math.max(0, sy - ty)
    const airDur = 0.28 + 0.014 * dx + 0.007 * Math.abs(ty - sy)
    queue.push({
      dur: 0.14,
      at: (t) => poseCrouch(sx, sy, dir, Math.sin(Math.PI * t * 0.5)),
    })
    queue.push({
      dur: airDur,
      at: (t) => {
        pos.x = sx + (tx - sx) * (ty < sy - 2 ? t * t * 0.35 + t * 0.65 : t)
        pos.y = sy + (ty - sy) * t - 4 * arc * t * (1 - t)
        return poseJump(pos.x, pos.y, dir, t)
      },
    })
    queue.push({
      dur: 0.18,
      at: (t) => {
        pos.x = tx
        pos.y = ty
        return poseCrouch(tx, ty, dir, 1 - smooth(t))
      },
    })
  }

  const pushClimb = (lx: number, ly: number) => {
    const sx = pos.x
    const sy = pos.y
    const dir = pos.dir
    const hang = poseHang(lx, ly, dir)
    const cx = lx - 3.5 * dir
    const dx = Math.abs(cx - sx)
    const landX = Math.abs(groundAt(lx + dir) - ly) <= 2 ? lx + dir : lx
    const endCrouch = poseCrouch(landX, ly, dir, 0.7)
    queue.push({
      dur: 0.16,
      at: (t) => poseCrouch(sx, sy, dir, 0.7 * Math.sin(Math.PI * t * 0.5)),
    })
    queue.push({
      dur: 0.28 + 0.013 * dx,
      at: (t) =>
        blendPose(
          poseJump(
            lerp(sx, cx, t),
            lerp(sy, ly + 8, t) - 4 * (2.5 + 0.2 * dx) * t * (1 - t),
            dir,
            t * 0.6,
          ),
          hang,
          t * t,
        ),
    })
    queue.push({ dur: 0.36, at: () => hang })
    queue.push({
      dur: 0.55,
      at: (t) => {
        pos.x = landX
        pos.y = ly
        return blendPose(hang, endCrouch, smooth(t))
      },
    })
    queue.push({
      dur: 0.18,
      at: (t) => poseCrouch(landX, ly, dir, 0.7 * (1 - smooth(t))),
    })
  }

  const decideNext = () => {
    const { dir } = pos
    const ix = Math.round(pos.x)
    const nx = ix + dir
    const cy = pos.y
    const ny = groundAt(nx)

    let stepX = 0
    for (let k = 1, prev = cy; k <= 2; k++) {
      const gy = groundAt(ix + dir * k)
      if (!Number.isFinite(gy)) break
      if (prev - gy > 4.5) {
        stepX = ix + dir * k
        break
      }
      if (gy - prev > 5.5) break
      prev = gy
    }

    if (!stepX && Number.isFinite(ny) && Math.abs(ny - cy) <= 5) {
      pausedLedge = null
      const sx = pos.x
      const sy = pos.y
      const ahead = groundAt(ix + 3 * dir)
      const slope = Number.isFinite(ahead)
        ? Math.max(-8, Math.min(8, sy - ahead))
        : 0
      const ph0 = walkPhase
      queue.push({
        dur: 1 / 14,
        at: (t) => {
          pos.x = sx + (nx - sx) * t
          pos.y = sy + (ny - sy) * t
          return poseWalk(pos.x, pos.y, dir, ph0 + t * 0.62, slope)
        },
        done: () => {
          walkPhase = ph0 + 0.62
        },
      })
      return
    }

    let u = stepX || nx
    if (!stepX) {
      while (u > 1 && u < rW - 2 && !Number.isFinite(groundAt(u))) u += dir
    }

    if (!Number.isFinite(groundAt(u))) {
      pausedLedge = null
      pushTween(poseStand(pos.x, pos.y, dir, 1), 0.35)
      pushHold(rnd(0.85, 1.5))
      pushTween(poseStand(pos.x, pos.y, -dir, 0), 0.4)
      queue.push({
        dur: rnd(0.35, 0.7),
        at: () => curPose ?? poseStand(pos.x, pos.y, -dir, 0),
        done: () => {
          pos.dir = -dir
        },
      })
      return
    }

    const gapWidth = Math.abs(u - ix)
    if (pausedLedge !== u && (gapWidth >= 2 || stepX)) {
      pausedLedge = u
      pushTween(poseStand(pos.x, pos.y, dir, 1), 0.28)
      pushHold(gapWidth >= 5 ? rnd(0.75, 1.25) : rnd(0.5, 0.9))
      return
    }
    pausedLedge = null

    let targetX = u
    let targetY = groundAt(u)
    let featEnd = u
    while (
      featEnd > 1 &&
      featEnd < rW - 2 &&
      Number.isFinite(groundAt(featEnd + dir)) &&
      Math.abs(groundAt(featEnd + dir) - targetY) <= 2
    ) {
      featEnd += dir
    }
    const featW = Math.abs(featEnd - u) + 1
    if (featW <= 5 && targetY < cy - 2) {
      let beyond = featEnd + dir
      while (
        beyond > 1 &&
        beyond < rW - 2 &&
        !Number.isFinite(groundAt(beyond))
      ) {
        beyond += dir
      }
      if (Number.isFinite(groundAt(beyond)) && Math.abs(beyond - ix) <= 18) {
        targetX = beyond + dir
        if (!Number.isFinite(groundAt(targetX))) targetX = beyond
        targetY = groundAt(targetX)
      }
    }

    if (cy - targetY > 7.5 && Math.abs(targetX - ix) <= 22) {
      pushClimb(targetX, targetY)
      return
    }

    let land = targetX
    for (let k = 1; k <= 2; k++) {
      const gy = groundAt(targetX + dir * k)
      if (Number.isFinite(gy) && Math.abs(gy - targetY) <= 2) {
        land = targetX + dir * k
      }
    }
    pushJump(land, groundAt(land))
  }

  const drawLinePx = (ctx: CanvasRenderingContext2D, p0: Vec2, p1: Vec2) => {
    let x0 = Math.round(p0[0])
    let y0 = Math.round(p0[1])
    const x1 = Math.round(p1[0])
    const y1 = Math.round(p1[1])
    const dx = Math.abs(x1 - x0)
    const dy = -Math.abs(y1 - y0)
    const sx = x0 < x1 ? 1 : -1
    const sy = y0 < y1 ? 1 : -1
    let err = dx + dy
    for (let g = 0; g < 60; g++) {
      ctx.fillRect(x0, y0, 1, 1)
      if (x0 === x1 && y0 === y1) break
      const e2 = 2 * err
      if (e2 >= dy) {
        err += dy
        x0 += sx
      }
      if (e2 <= dx) {
        err += dx
        y0 += sy
      }
    }
  }

  const drawLimb = (
    ctx: CanvasRenderingContext2D,
    a: Vec2,
    b: Vec2,
    l1: number,
    l2: number,
    bend: number,
  ) => {
    let ox = b[0] - a[0]
    let oy = b[1] - a[1]
    let dist = Math.hypot(ox, oy) || 0.001
    const maxL = l1 + l2 - 0.01
    if (dist > maxL) {
      ox *= maxL / dist
      oy *= maxL / dist
      dist = maxL
    }
    const c = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist)
    const f = Math.sqrt(Math.max(0, l1 * l1 - c * c)) * bend
    const joint: Vec2 = [
      a[0] + (ox * c - oy * f) / dist,
      a[1] + (oy * c + ox * f) / dist,
    ]
    const end: Vec2 = [a[0] + ox, a[1] + oy]
    drawLinePx(ctx, a, joint)
    drawLinePx(ctx, joint, end)
  }

  const renderPose = (p: RunnerPose | null) => {
    if (!p) return
    curPose = p
    rctx.clearRect(0, 0, rW, rH)
    hctx.clearRect(0, 0, rW, rH)
    rctx.fillStyle = '#ffffff'
    drawLinePx(rctx, p.hip, p.neck)
    drawLimb(rctx, p.hip, p.foot1, 3.0, 3.0, p.knee ?? -p.dir)
    drawLimb(rctx, p.hip, p.foot2, 3.0, 3.0, p.knee ?? -p.dir)
    drawLimb(rctx, p.neck, p.hand1, 2.4, 2.4, p.elbow ?? p.dir)
    drawLimb(rctx, p.neck, p.hand2, 2.4, 2.4, p.elbow ?? p.dir)

    hctx.fillStyle = headHex
    const hx = Math.round(p.head[0] - 1.5)
    const hy = Math.round(p.head[1] - 1.5)
    hctx.fillRect(hx + 1, hy, 2, 4)
    hctx.fillRect(hx, hy + 1, 4, 2)
  }

  const bake = () => {
    const w = Math.max(40, textEl.clientWidth)
    const h = Math.max(24, textEl.clientHeight)
    bw = Math.max(8, Math.ceil(w / cell))
    bh = Math.max(8, Math.ceil(h / cell))
    tw = Math.ceil(bw / tile)
    th = Math.ceil(bh / tile)
    bitsCanvas.width = bw
    bitsCanvas.height = bh
    bitsCanvas.style.width = `${bw * cell}px`
    bitsCanvas.style.height = `${bh * cell}px`

    const scaleToRunner = cell / 2
    rW = Math.round(bw * scaleToRunner) + PAD_X * 2
    rH = Math.round(bh * scaleToRunner) + PAD_TOP
    for (const c of [runnerCanvas, headCanvas]) {
      c.width = rW
      c.height = rH
      c.style.width = `${rW * 2}px`
      c.style.height = `${rH * 2}px`
      c.style.left = `${-PAD_X * 2}px`
      c.style.top = `${-PAD_TOP * 2}px`
    }

    const off = document.createElement('canvas')
    off.width = bw
    off.height = bh
    const octx = off.getContext('2d', { willReadFrequently: true })
    if (!octx) return

    octx.fillStyle = '#ffffff'
    octx.fillRect(0, 0, bw, bh)
    const cs = getComputedStyle(textEl)
    const fs = parseFloat(cs.fontSize) / cell
    octx.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`
    if ('letterSpacing' in octx) {
      ;(
        octx as CanvasRenderingContext2D & { letterSpacing: string }
      ).letterSpacing = `${(parseFloat(cs.letterSpacing) || 0) / cell}px`
    }
    octx.fillStyle = '#000000'
    octx.textBaseline = 'alphabetic'
    octx.fillText(textEl.textContent?.trim() ?? '', 0, fs * 0.85)

    const img = octx.getImageData(0, 0, bw, bh)
    const d = img.data
    const fg = hexRgb(fgHex)
    const bg = hexRgb(bgHex)
    const solid = new Uint8Array(bw * bh)
    for (let y = 0, i = 0; y < bh; y++) {
      for (let x = 0; x < bw; x++, i++) {
        const lum =
          (0.299 * d[4 * i] + 0.587 * d[4 * i + 1] + 0.114 * d[4 * i + 2]) / 255
        const isSolid = lum <= 0.5
        solid[i] = isSolid ? 1 : 0
        const col = isSolid ? fg : bg
        d[4 * i] = col[0]
        d[4 * i + 1] = col[1]
        d[4 * i + 2] = col[2]
        d[4 * i + 3] = 255
      }
    }
    baked = img

    roof = new Float32Array(rW).fill(Infinity)
    for (let rx = PAD_X; rx < rW - PAD_X; rx++) {
      const bx = Math.min(bw - 1, Math.floor((rx - PAD_X) / scaleToRunner))
      for (let by = 0; by < bh; by++) {
        if (solid[by * bw + bx]) {
          roof[rx] = PAD_TOP + by * scaleToRunner
          break
        }
      }
    }
    const first = roof.findIndex((v) => Number.isFinite(v))
    let startX = first > 0 ? first : PAD_X + 2
    for (let k = startX; k < Math.min(rW - 1, startX + 8); k++) {
      if (roof[k] < roof[startX]) startX = k
    }
    pos = {
      x: startX,
      y: Number.isFinite(roof[startX]) ? roof[startX] : PAD_TOP + 2,
      dir: 1,
    }
    queue = []
    pausedLedge = null
    curPose = poseStand(pos.x, pos.y, 1, 0)
    pushHold(0.8)
    pushTween(poseStand(pos.x, pos.y, 1, 1), 0.35)
    pushHold(0.55)
    pushTween(poseStand(pos.x, pos.y, 1, 0), 0.3)
    holes.clear()
    bctx.putImageData(baked, 0, 0)
    renderPose(curPose)
  }

  const stampPointer = (now: number, px: number, py: number) => {
    const tx = Math.floor(px / tile)
    const ty = Math.floor(py / tile)
    const r = 6
    for (let y = Math.max(0, ty - r); y <= Math.min(th - 1, ty + r); y++) {
      for (let x = Math.max(0, tx - r); x <= Math.min(tw - 1, tx + r); x++) {
        const dist =
          Math.hypot((x + 0.5) * tile - px, (y + 0.5) * tile - py) / tile +
          (hash2(x, y) - 0.5) * 3
        if (dist >= 4.2) continue
        const exp = now + 220 + (1 - dist / 4.2) * 520 + 420 * hash2(y, x)
        const key = y * tw + x
        if ((holes.get(key) ?? 0) < exp) holes.set(key, exp)
      }
    }
  }

  let lastFrame = performance.now()

  const drawFrame = (now: number, dtSec: number) => {
    if (!baked) return
    if (ptr.active) stampPointer(now, ptr.x, ptr.y)
    for (const [k, exp] of holes) {
      if (exp <= now) holes.delete(k)
    }

    bctx.putImageData(baked, 0, 0)
    for (const k of holes.keys()) {
      bctx.clearRect((k % tw) * tile, Math.floor(k / tw) * tile, tile, tile)
    }

    if (!paused && dtSec > 0 && roof) {
      let rem = dtSec
      let nextPose = curPose
      for (let guard = 0; guard < 12; guard++) {
        if (!queue.length) decideNext()
        const act = queue[0]
        act.t = (act.t ?? 0) + rem
        if (act.t < act.dur) {
          nextPose = act.at(act.t / act.dur)
          break
        }
        rem = act.t - act.dur
        nextPose = act.at(1)
        if (act.done) act.done()
        queue.shift()
      }
      renderPose(nextPose)
    }
  }

  const tick = (now: number) => {
    const dtSec = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000))
    lastFrame = now
    drawFrame(now, dtSec)
    if (!paused || holes.size || ptr.active) {
      raf = requestAnimationFrame(tick)
    } else {
      raf = 0
    }
  }

  const ensureLoop = () => {
    if (!raf) {
      lastFrame = performance.now()
      raf = requestAnimationFrame(tick)
    }
  }

  const onMove = (e: PointerEvent) => {
    const rect = textEl.getBoundingClientRect()
    const scale = rect.width / Math.max(1, textEl.clientWidth)
    ptr.x = (e.clientX - rect.left) / (scale * cell)
    ptr.y = (e.clientY - rect.top) / (scale * cell)
    ptr.active = true
    ensureLoop()
  }

  const onLeave = () => {
    ptr.active = false
  }

  host.addEventListener('pointermove', onMove)
  host.addEventListener('pointerleave', onLeave)
  const ro = new ResizeObserver(bake)
  ro.observe(textEl)
  let disposed = false
  document.fonts?.ready.then(() => {
    if (!disposed) bake()
  })
  bake()
  if (!paused) ensureLoop()

  return {
    setPaused(nextPaused: boolean) {
      paused = nextPaused
      if (!paused) ensureLoop()
      else drawFrame(performance.now(), 0)
    },
    setPalette(fg: string, bg: string, head: string) {
      fgHex = fg
      bgHex = bg
      headHex = head
      bake()
    },
    destroy() {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    },
  }
}
