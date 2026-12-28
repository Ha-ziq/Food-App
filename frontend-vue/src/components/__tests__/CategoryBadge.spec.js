import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import CategoryBadge from '../CategoryBadge.vue'

describe('CategoryBadge', () => {
  it('shows the category name', () => {
    const wrapper = mount(CategoryBadge, { props: { category: 'Main' } })

    expect(wrapper.text()).toBe('Main')
  })

  it('uses a different color for each category', () => {
    const main = mount(CategoryBadge, { props: { category: 'Main' } })
    const drink = mount(CategoryBadge, { props: { category: 'Drink' } })

    expect(main.classes()).toContain('bg-orange-100')
    expect(drink.classes()).toContain('bg-sky-100')
  })

  it('falls back to grey for an unknown category', () => {
    const wrapper = mount(CategoryBadge, { props: { category: 'Snack' } })

    expect(wrapper.classes()).toContain('bg-stone-100')
  })
})
