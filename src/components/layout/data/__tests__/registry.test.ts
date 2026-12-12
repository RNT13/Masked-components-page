import { REGISTRY, getRegistryItem, CATEGORY_LABELS } from '../registry'

describe('registry data', () => {
  it('has unique ids', () => {
    const ids = REGISTRY.map(i => i.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('every requires points to an existing entry', () => {
    for (const item of REGISTRY) {
      for (const dep of item.requires ?? []) {
        expect(getRegistryItem(dep)).toBeDefined()
      }
    }
  })

  it('every category has a label', () => {
    for (const item of REGISTRY) {
      expect(CATEGORY_LABELS[item.category]).toBeTruthy()
    }
  })

  it('presets are flagged and have requires', () => {
    for (const item of REGISTRY.filter(i => i.category === 'preset')) {
      expect(item.preset).toBe(true)
      expect(item.requires?.length).toBeGreaterThan(0)
    }
  })
})
