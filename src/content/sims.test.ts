import { describe, expect, it } from 'vitest'
import { TOPICS } from './index.ts'
import { PHET_CREDIT, SIMS, simUrl } from './sims.ts'

// The sim files load lazily here: each is 3–5 MB.
const FILES = import.meta.glob('/public/phet/*.html', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>
const POSTERS = new Set(Object.keys(import.meta.glob('/public/phet/*.jpg')))
// SHA-256 of each file as PhET published it (review-phet F4, 2026-12-31: the reviewer matched these
// with PhET's own downloads). A changed file, even one byte, fails here.
const SHA256: Record<string, string> = {
  'balancing-act-1.3.5': 'b3921e2e52be50cb4839064ce39232028ad4e48d392f23cc1ffdd04a2c785f7c',
  'balloons-and-static-electricity-1.5.21': 'cd998efeee13b2a35e9283a0c2f44972637ff43842295a0bd2ae05ac5a931b7f',
  'density-1.2.8': '32315d3ed29921f4c8c55874a34d652b8a5a4ee0e818918b3f346158c80d9644',
  'magnet-and-compass-1.0.5': 'a61b366c7f1bc8d36c927864ce16e5baa215825e4d026a15ed775a58d1a5478f',
  'waves-intro-1.1.21': '6db9d891b637b2b5c3e6dd376d910707442d14abd1d65f38c688eebdc009b3d7',
}
const sha256 = async (text: string) =>
  [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))].map((b) => b.toString(16).padStart(2, '0')).join('')
const HEADERS = Object.values(import.meta.glob('/public/_header*', { query: '?raw', import: 'default', eager: true }))[0] as string

describe('PhET sims (option C, Hank 2026-12-30)', () => {
  it('puts each sim on a physics topic, with its file and its poster', () => {
    for (const [id, sim] of Object.entries(SIMS)) {
      expect(TOPICS.find((t) => t.id === id)?.category, id).toBe('physics')
      expect(Object.keys(FILES), id).toContain(`/public/phet/${sim.file}.html`)
      expect(POSTERS.has(`/public/phet/${sim.file}.jpg`), id).toBe(true)
    }
    expect(Object.keys(FILES)).toHaveLength(Object.keys(SIMS).length)
  })

  it('uses only builds licensed under CC BY 4.0, not PhET\'s later CC BY-NC builds', async () => {
    for (const [path, load] of Object.entries(FILES)) {
      const head = (await load()).slice(0, 5000)
      expect(head, path).toContain('This file is licensed under Creative Commons Attribution 4.0')
      expect(head, path).not.toMatch(/NonCommercial|BY-NC/)
    }
  })

  it('keeps each file exactly as PhET published it', async () => {
    expect(Object.keys(SHA256).sort()).toEqual(Object.values(SIMS).map((s) => s.file).sort())
    for (const [file, hash] of Object.entries(SHA256)) {
      expect(await sha256(await FILES[`/public/phet/${file}.html`]()), file).toBe(hash)
    }
  })

  it('opens each sim in Chinese, with analytics, update checks and links out turned off', () => {
    for (const sim of Object.values(SIMS)) {
      const url = new URL(simUrl(sim), 'https://example.org')
      expect(url.pathname).toBe(`/phet/${sim.file}.html`)
      expect(url.searchParams.get('locale')).toBe('zh_TW')
      expect(url.searchParams.get('yotta')).toBe('false')
      expect(url.searchParams.get('allowLinks')).toBe('false')
    }
  })

  it('keeps PhET\'s credit line word for word', () => {
    expect(PHET_CREDIT).toBe('Simulation by PhET Interactive Simulations, University of Colorado Boulder, licensed under CC BY 4.0 (https://phet.colorado.edu).')
  })

  it('lets only our own pages frame the sims, and lets the sims connect to no other server', () => {
    const [site, phet] = HEADERS.split(/^\/phet\/\*$/m)
    expect(phet, 'a /phet/* rule').toBeDefined()
    expect(site).toMatch(/frame-src 'self' https:\/\/www\.youtube-nocookie\.com;/)
    expect(phet).toMatch(/frame-ancestors 'self'/)
    expect(phet).toMatch(/connect-src 'self' data: blob:;/)
    expect(phet).toMatch(/X-Frame-Options: SAMEORIGIN/)
    // Without these two lines Cloudflare would also send the site's DENY and strict policy, and the sims would not run.
    expect(phet).toMatch(/^ {2}! X-Frame-Options$/m)
    expect(phet).toMatch(/^ {2}! Content-Security-Policy$/m)
    // Each sim gets an origin of its own (review-phet F1).
    expect(phet).toMatch(/; sandbox allow-scripts$/m)
  })
})
