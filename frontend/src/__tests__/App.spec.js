import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import App from '../App.vue'

describe('App', () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      json: () => Promise.resolve({ status: 'ok' }),
    })
  })

  it('starts empty, adds a recipe, then deletes it', async () => {
    const wrapper = mount(App)
    await flushPromises()

    expect(wrapper.text()).toContain('No recipes yet')
    expect(wrapper.text()).toContain('API: ok')

    await wrapper.find('input[name="title"]').setValue('Pancakes')
    await wrapper.find('textarea[name="ingredients"]').setValue('Flour\n\nMilk\nEggs')
    await wrapper.find('textarea[name="instructions"]').setValue('Mix and fry.')
    await wrapper.find('form').trigger('submit')

    const recipes = wrapper.findAll('.recipe')
    expect(recipes).toHaveLength(1)
    expect(recipes[0].text()).toContain('Pancakes')
    expect(recipes[0].findAll('li').map((li) => li.text())).toEqual(['Flour', 'Milk', 'Eggs'])
    expect(wrapper.find('input[name="title"]').element.value).toBe('')

    await recipes[0].find('button').trigger('click')
    expect(wrapper.findAll('.recipe')).toHaveLength(0)
    expect(wrapper.text()).toContain('No recipes yet')
  })

  it('shows the API as offline when the backend is unreachable', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('down'))
    const wrapper = mount(App)
    await flushPromises()
    expect(wrapper.text()).toContain('API: offline')
  })
})
