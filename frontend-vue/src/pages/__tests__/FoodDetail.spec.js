import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount, flushPromises, RouterLinkStub } from '@vue/test-utils'
import FoodDetail from '../FoodDetail.vue'
import { getFood, deleteFood } from '../../api/foods.js'
import { createPinia } from 'pinia'

vi.mock('../../api/foods.js')

// A fake router: the page thinks it is on /foods/1, and we can check push
const push = vi.fn()
vi.mock('vue-router', () => ({
  useRoute: () => ({ params: { id: '1' } }),
  useRouter: () => ({ push }),
}))

const food = {
  id: 1,
  name: 'Daal',
  description: 'Lentils',
  price: '5.00',
  category: 'Main',
  available: true,
}

async function mountPage() {
  const wrapper = mount(FoodDetail, {
    global: {
      plugins: [createPinia()],
      stubs: { RouterLink: RouterLinkStub },
    },
  })
  await flushPromises()
  return wrapper
}

describe('FoodDetail', () => {
  beforeEach(() => {
    getFood.mockResolvedValue(food)
    deleteFood.mockResolvedValue()
    vi.stubGlobal('confirm', vi.fn(() => true))
  })
  afterEach(() => {
    vi.resetAllMocks()
    vi.unstubAllGlobals()
  })

  it('loads the food from the id in the URL and shows it', async () => {
    const wrapper = await mountPage()

    expect(getFood).toHaveBeenCalledWith('1')
    expect(wrapper.find('h1').text()).toBe('Daal')
    expect(wrapper.text()).toContain('$5.00')
    expect(wrapper.text()).toContain('Lentils')
  })

  it('shows "Food not found" when the food does not exist', async () => {
    getFood.mockResolvedValue(undefined)
    const wrapper = await mountPage()

    expect(wrapper.text()).toContain('Food not found.')
  })

  it('shows an error when the food cannot be loaded', async () => {
    getFood.mockRejectedValue(new Error('Failed to fetch'))
    const wrapper = await mountPage()

    expect(wrapper.text()).toContain('Could not load this food: Failed to fetch')
  })

  it('deletes the food and goes to the menu', async () => {
    const wrapper = await mountPage()

    await wrapper.find('button').trigger('click')
    await flushPromises()

    expect(deleteFood).toHaveBeenCalledWith('1')
    expect(push).toHaveBeenCalledWith('/')
  })

  it('stays on the page, with the food, when the delete fails', async () => {
    deleteFood.mockRejectedValue(new Error('HTTP status 500'))
    const wrapper = await mountPage()

    await wrapper.find('button').trigger('click')
    await flushPromises()

    expect(wrapper.text()).toContain('Could not delete: HTTP status 500')
    expect(wrapper.find('h1').text()).toBe('Daal')
    expect(push).not.toHaveBeenCalled()
  })
})
