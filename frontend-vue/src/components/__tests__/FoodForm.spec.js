import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import FoodForm from '../FoodForm.vue'

const emptyFood = { name: '', description: '', price: '', category: '', available: true }

describe('FoodForm', () => {
  it('fills the inputs from the food prop', () => {
    const food = {
      name: 'Daal',
      description: 'Lentils',
      price: '5.00',
      category: 'Main',
      available: false,
    }
    const wrapper = mount(FoodForm, { props: { food } })

    expect(wrapper.find('#name').element.value).toBe('Daal')
    expect(wrapper.find('#description').element.value).toBe('Lentils')
    expect(wrapper.find('#price').element.value).toBe('5.00')
    expect(wrapper.find('#category').element.value).toBe('Main')
    expect(wrapper.find('#available').element.checked).toBe(false)
  })

  it('emits save with the typed values', async () => {
    const wrapper = mount(FoodForm, { props: { food: emptyFood } })

    await wrapper.find('#name').setValue('Kheer')
    await wrapper.find('#description').setValue('Rice pudding')
    await wrapper.find('#price').setValue('4.5')
    await wrapper.find('#category').setValue('Dessert')
    await wrapper.find('#available').setValue(false)
    await wrapper.find('form').trigger('submit')

    expect(wrapper.emitted('save')).toEqual([
      [
        {
          name: 'Kheer',
          description: 'Rice pudding',
          price: 4.5,
          category: 'Dessert',
          available: false,
        },
      ],
    ])
  })

  it('does not change the food prop while typing', async () => {
    const food = { ...emptyFood, name: 'Daal' }
    const wrapper = mount(FoodForm, { props: { food } })

    await wrapper.find('#name').setValue('Something else')

    expect(food.name).toBe('Daal')
  })

  it('shows the errors from Rails', () => {
    const wrapper = mount(FoodForm, {
      props: {
        food: emptyFood,
        errors: {
          base: ['Could not reach the server'],
          name: ["can't be blank", 'is too short'],
          price: ['must be greater than 0'],
        },
      },
    })

    expect(wrapper.text()).toContain('Could not reach the server')
    expect(wrapper.text()).toContain("Name can't be blank, is too short")
    expect(wrapper.text()).toContain('Price must be greater than 0')
    expect(wrapper.find('#name').classes()).toContain('border-red-400')
    expect(wrapper.find('#category').classes()).not.toContain('border-red-400')
  })

  it('goes back without saving when Cancel is clicked', async () => {
    const back = vi.fn()
    const wrapper = mount(FoodForm, {
      props: { food: emptyFood },
      global: { mocks: { $router: { back } } },
    })

    await wrapper.find('button[type="button"]').trigger('click')

    expect(back).toHaveBeenCalledOnce()
    expect(wrapper.emitted('save')).toBeUndefined()
  })
})
