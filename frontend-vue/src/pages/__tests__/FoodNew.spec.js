import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount, flushPromises, RouterLinkStub } from '@vue/test-utils'
import FoodNew from '../FoodNew.vue'
import { createFood } from '../../api/foods.js'
import { createPinia } from 'pinia'

vi.mock('../../api/foods.js')

const push = vi.fn()
vi.mock('vue-router', () => ({
  useRouter: () => ({ push }),
}))

// Opens the page, types a name and saves
async function fillAndSave() {
  const wrapper = mount(FoodNew, {
    global: {
      plugins: [createPinia()],
      stubs: { RouterLink: RouterLinkStub },
    },
  })
  await wrapper.find('#name').setValue('Kheer')
  await wrapper.find('form').trigger('submit')
  await flushPromises()
  return wrapper
}

describe('FoodNew', () => {
  afterEach(() => {
    vi.resetAllMocks()
  })

  it('creates the food and goes to its page', async () => {
    createFood.mockResolvedValue({ data: { id: 8, name: 'Kheer' } })
    await fillAndSave()

    expect(createFood).toHaveBeenCalledWith({
      name: 'Kheer',
      description: '',
      price: '',
      category: '',
      available: true,
    })
    expect(push).toHaveBeenCalledWith('/foods/8')
  })

  it('stays on the form and shows validation errors', async () => {
    createFood.mockResolvedValue({ errors: { price: ["can't be blank"] } })
    const wrapper = await fillAndSave()

    expect(wrapper.text()).toContain("Price can't be blank")
    expect(wrapper.find('#name').element.value).toBe('Kheer') // the typed value is kept
    expect(push).not.toHaveBeenCalled()
  })

  it('shows a message when the server cannot be reached', async () => {
    createFood.mockRejectedValue(new Error('Failed to fetch'))
    const wrapper = await fillAndSave()

    expect(wrapper.text()).toContain('Could not reach the server')
  })
})
