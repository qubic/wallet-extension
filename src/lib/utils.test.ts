import { describe, expect, it } from 'vitest'
import { hasIdnHostname } from './utils'

describe('hasIdnHostname', () => {
  it('flags punycode and Unicode hostnames', () => {
    expect(hasIdnHostname('https://xn--pple-43d.com')).toBe(true)
    expect(hasIdnHostname('https://аpple.com')).toBe(true)
    expect(hasIdnHostname('https://app.xn--mnchen-3ya.de')).toBe(true)
  })

  it('does not flag plain ASCII, localhost, IP or malformed origins', () => {
    expect(hasIdnHostname('https://wallet.qubic.org')).toBe(false)
    expect(hasIdnHostname('http://localhost:3000')).toBe(false)
    expect(hasIdnHostname('http://127.0.0.1:3000')).toBe(false)
    expect(hasIdnHostname('http://[::1]:3000')).toBe(false)
    expect(hasIdnHostname('https://my-xn--shop.com')).toBe(false)
    expect(hasIdnHostname('not a url')).toBe(false)
  })
})
