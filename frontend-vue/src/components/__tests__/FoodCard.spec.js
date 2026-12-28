import { describe, it, expect } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import FoodCard from '../FoodCard.vue'

const food = {
  id: 1,
  name: 'Chicken Biryani',
  description: 'Spiced rice with chicken',
  price: '12.50',
  category: 'Main',
  available: true,
}

// There is no router in the spec, so RouterLink is replaced with a stub
function mountCard(changes = {}) {
  return mount(FoodCard, {
    props: { food: { ...food, ...changes } },
    global: { stubs: { RouterLink: RouterLinkStub } },
  })
}

describe('FoodCard', () => {
  it('shows the name, description, price and category', () => {
    const wrapper = mountCard()

    expect(wrapper.text()).toContain('Chicken Biryani')
    expect(wrapper.text()).toContain('Spiced rice with chicken')
    expect(wrapper.text()).toContain('$12.50')
    expect(wrapper.text()).toContain('Main')
  })

  it('shows "No description" when there is none', () => {
    const wrapper = mountCard({ description: null })

    expect(wrapper.text()).toContain('No description')
  })

  it('shows "Sold out" only when the food is not available', () => {
    expect(mountCard({ available: true }).text()).not.toContain('Sold out')
    expect(mountCard({ available: false }).text()).toContain('Sold out')
  })

  it('links to the detail and edit pages', () => {
    const links = mountCard().findAllComponents(RouterLinkStub)

    expect(links.map((link) => link.props('to'))).toEqual(['/foods/1', '/foods/1/edit'])
  })

  it('emits delete-food with the id when Delete is clicked', async () => {
    const wrapper = mountCard()

    await wrapper.find('button').trigger('click')

    // One click, with one argument: the id
    expect(wrapper.emitted('delete-food')).toEqual([[1]])
  })
})
