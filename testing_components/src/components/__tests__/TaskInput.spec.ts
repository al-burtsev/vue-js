import { describe, it, expect, beforeEach } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import TaskInput from '../TaskInput.vue';

describe('TaskInput.vue', () => {
    let wrapper: ReturnType<typeof shallowMount>;

    beforeEach(() => {
        wrapper = shallowMount(TaskInput);
    });

    it('Инпут и кнопка отображаются на странице', () => {
        const input = wrapper.find('input');
        const button = wrapper.find('button');

        expect(input.exists()).toBe(true);
        expect(button.exists()).toBe(true);
        expect(input.attributes('placeholder')).toBeDefined()
        expect(input.attributes('placeholder')).toBe('Новая задача');
        expect(button.find('.bi.bi-plus').exists()).toBe(true);
    });

    it('Начальное значение инпута - пустая строка', () => {
        expect(wrapper.find('input').element.value).toMatch('');
    });

    it('При нажатии на кнопку, если инпут пустой, то событие не вызывается', async () => {
        expect(wrapper.find('input').element.value).toMatch('');
        await wrapper.find('button').trigger('click');
        expect(wrapper.emitted('create')).toBeUndefined();
    });

    it('При нажатии на кнопку, если инпут заполнен, то событие вызывается', async () => {
        await wrapper.find('input').setValue('Купить хлеб');
        await wrapper.find('button').trigger('click');
        expect(wrapper.emitted('create')).toEqual([['Купить хлеб']]);
    });
});