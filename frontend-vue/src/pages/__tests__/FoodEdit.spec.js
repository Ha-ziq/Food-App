import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount, flushPromises, RouterLinkStub } from '@vue/test-utils'
import FoodEdit from '../FoodEdit.vue'
import { getFood, updateFood } from '../../api/foods.js'
import { createPinia } from 'pinia'

vi.mock('../../api/foods.js')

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
  const wrapper = mount(FoodEdit, {
    global: {
      plugins: [createPinia()],
      stubs: { RouterLink: RouterLinkStub },
    },
  })
  await flushPromises()
  return wrapper
}

describe('FoodEdit', () => {
  beforeEach(() => {
    getFood.mockResolvedValue(food)
  })
  afterEach(() => {
    vi.resetAllMocks()
  })

  it('loads the food into the form', async () => {
    const wrapper = await mountPage()

    expect(getFood).toHaveBeenCalledWith('1')
    expect(wrapper.find('h1').text()).toBe('Edit Daal')
    expect(wrapper.find('#name').element.value).toBe('Daal')
  })

  it('saves the changes and goes to the food page', async () => {
    updateFood.mockResolvedValue({ data: { ...food, name: 'Daal Fry' } })
    const wrapper = await mountPage()

    await wrapper.find('#name').setValue('Daal Fry')
    await wrapper.find('form').trigger('submit')
    await flushPromises()

    const [id, values] = updateFood.mock.calls[0]
    expect(id).toBe('1')
    expect(values.name).toBe('Daal Fry')
    expect(push).toHaveBeenCalledWith('/foods/1')
  })

  it('keeps the form on the page when there are validation errors', async () => {
    updateFood.mockResolvedValue({ errors: { name: ["can't be blank"] } })
    const wrapper = await mountPage()

    await wrapper.find('#name').setValue('')
    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(wrapper.text()).toContain("Name can't be blank")
    expect(wrapper.find('form').exists()).toBe(true)
    expect(push).not.toHaveBeenCalled()
  })

  it('shows "Food not found" and no form when the food does not exist', async () => {
    getFood.mockResolvedValue(undefined)
    const wrapper = await mountPage()

    expect(wrapper.text()).toContain('Food not found.')
    expect(wrapper.find('form').exists()).toBe(false)
  })
})
