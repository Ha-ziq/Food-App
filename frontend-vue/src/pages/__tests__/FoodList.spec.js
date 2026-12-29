import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount, flushPromises, RouterLinkStub } from '@vue/test-utils'
import FoodList from '../FoodList.vue'
import { getFoods, deleteFood } from '../../api/foods.js'
import { createPinia } from 'pinia'

// Every function in api/foods.js becomes a fake one, so Rails is not needed
vi.mock('../../api/foods.js')

function makeFood(id, name, price, category) {
  return { id, name, price, category, description: '', available: true }
}

// 7 foods and 6 per page = 2 pages
const foods = [
  makeFood(1, 'Biryani', '12.50', 'Main'),
  makeFood(2, 'Chai', '2.00', 'Drink'),
  makeFood(3, 'Daal', '9.50', 'Main'),
  makeFood(4, 'Kheer', '4.00', 'Dessert'),
  makeFood(5, 'Lassi', '3.00', 'Drink'),
  makeFood(6, 'Pakora', '10.00', 'Starter'),
  makeFood(7, 'Samosa', '1.50', 'Starter'),
]

async function mountList() {
  const wrapper = mount(FoodList, {
    global: {
      plugins: [createPinia()],
      stubs: { RouterLink: RouterLinkStub },
    },
  })
  await flushPromises() // wait until getFoods has finished
  return wrapper
}

// The names on the cards, in the order the user sees them
function names(wrapper) {
  return wrapper.findAll('article h2').map((h2) => h2.text())
}

function button(wrapper, text) {
  return wrapper.findAll('button').find((b) => b.text() === text)
}

describe('FoodList', () => {
  beforeEach(() => {
    getFoods.mockResolvedValue(foods)
    deleteFood.mockResolvedValue()
    vi.stubGlobal('confirm', vi.fn(() => true)) // the user always clicks OK
  })
  afterEach(() => {
    vi.resetAllMocks()
    vi.unstubAllGlobals()
  })

  describe('loading', () => {
    it('shows the foods and the count', async () => {
      const wrapper = await mountList()

      expect(names(wrapper)).toEqual(['Biryani', 'Chai', 'Daal', 'Kheer', 'Lassi', 'Pakora'])
      expect(wrapper.text()).toContain('7 dishes')
    })

    it('shows an error when the foods cannot be loaded', async () => {
      getFoods.mockRejectedValue(new Error('Failed to fetch'))
      const wrapper = await mountList()

      expect(wrapper.text()).toContain('Could not load the menu: Failed to fetch')
    })

    it('shows a message when there are no foods', async () => {
      getFoods.mockResolvedValue([])
      const wrapper = await mountList()

      expect(wrapper.text()).toContain('No dishes yet.')
    })
  })

  describe('search, filter and sort', () => {
    it('searches by name and ignores upper and lower case', async () => {
      const wrapper = await mountList()

      await wrapper.find('input').setValue('BIR')

      expect(names(wrapper)).toEqual(['Biryani'])
      expect(wrapper.text()).toContain('1 dish')
    })

    it('shows a message when nothing matches', async () => {
      const wrapper = await mountList()

      await wrapper.find('input').setValue('zzz')

      expect(wrapper.text()).toContain('No dishes match your search.')
    })

    it('filters by category together with the search', async () => {
      const wrapper = await mountList()
      const categorySelect = wrapper.findAll('select')[0]

      await categorySelect.setValue('Drink')
      expect(names(wrapper)).toEqual(['Chai', 'Lassi'])

      await wrapper.find('input').setValue('las')
      expect(names(wrapper)).toEqual(['Lassi'])
    })

    it('sorts by price, as numbers and not as text', async () => {
      const wrapper = await mountList()
      const sortSelect = wrapper.findAll('select')[1]

      await sortSelect.setValue('price high to low')
      // As text, '9.50' would come before '12.50' and '10.00'
      expect(names(wrapper).slice(0, 3)).toEqual(['Biryani', 'Pakora', 'Daal'])

      await sortSelect.setValue('price low to high')
      expect(names(wrapper).slice(0, 3)).toEqual(['Samosa', 'Chai', 'Lassi'])
    })
  })

  describe('pagination', () => {
    it('moves between pages', async () => {
      const wrapper = await mountList()
      expect(wrapper.text()).toContain('Page 1 of 2')
      expect(button(wrapper, 'Previous').element.disabled).toBe(true)

      await button(wrapper, 'Next').trigger('click')
      expect(names(wrapper)).toEqual(['Samosa'])
      expect(button(wrapper, 'Next').element.disabled).toBe(true)

      await button(wrapper, 'Previous').trigger('click')
      expect(wrapper.text()).toContain('Page 1 of 2')
    })

    it('hides the buttons when there is only one page', async () => {
      getFoods.mockResolvedValue(foods.slice(0, 6))
      const wrapper = await mountList()

      expect(wrapper.find('nav').exists()).toBe(false)
    })

    it('goes back to page 1 when the sort changes', async () => {
      const wrapper = await mountList()
      await button(wrapper, 'Next').trigger('click')

      await wrapper.findAll('select')[1].setValue('price low to high')

      expect(wrapper.text()).toContain('Page 1 of 2')
    })
  })

  describe('delete', () => {
    it('removes the food from the list', async () => {
      const wrapper = await mountList()

      await button(wrapper, 'Delete').trigger('click') // the first card
      await flushPromises()

      expect(deleteFood).toHaveBeenCalledWith(1)
      expect(names(wrapper)).not.toContain('Biryani')
    })

    it('does nothing when the user cancels', async () => {
      confirm.mockReturnValue(false)
      const wrapper = await mountList()

      await button(wrapper, 'Delete').trigger('click')
      await flushPromises()

      expect(deleteFood).not.toHaveBeenCalled()
      expect(names(wrapper)).toContain('Biryani')
    })

    it('keeps the food and shows an error when the delete fails', async () => {
      deleteFood.mockRejectedValue(new Error('HTTP status 500'))
      const wrapper = await mountList()

      await button(wrapper, 'Delete').trigger('click')
      await flushPromises()

      expect(wrapper.text()).toContain('Could not delete: HTTP status 500')
      expect(names(wrapper)).toContain('Biryani')
    })

    it('goes back one page after deleting the only food on the last page', async () => {
      const wrapper = await mountList()
      await button(wrapper, 'Next').trigger('click')

      await button(wrapper, 'Delete').trigger('click') // Samosa
      await flushPromises()

      expect(names(wrapper)).toHaveLength(6)
      expect(names(wrapper)).not.toContain('Samosa')
    })
  })
})
