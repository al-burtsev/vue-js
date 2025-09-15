import { describe, it, expect, beforeEach } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import TaskFooter from '../TaskFooter.vue';

describe('TaskFooter', () => {
    let wrapper: ReturnType<typeof shallowMount>;

    it('Если список задач пустой, то отображается сообщение, что все задачи выполнены', () => {
        wrapper = shallowMount(TaskFooter, {
            propsData: {
                taskCount: 0,
            }
        });

        const textSuccess = wrapper.find('span');

        expect(textSuccess.exists()).toBe(true);
        expect(textSuccess.text()).toContain('Все задачи выполнены!');
    });

    it('Если в списке есть 1 задача, то счетчик задач отображается на странице и показывает 1 задачу', () => {
        wrapper = shallowMount(TaskFooter, {
            propsData: {
                taskCount: 1,
            }
        });

        const textSuccess = wrapper.find('span');

        expect(textSuccess.exists()).toBe(true);
        expect(textSuccess.text()).toContain('Задач осталось: 1');
    });

    it('Если в списке есть 3 задачи, то счетчик задач отображается на странице и показывает 3 задачи', () => {
        wrapper = shallowMount(TaskFooter, {
            propsData: {
                taskCount: 3,
            }
        });

        const textSuccess = wrapper.find('span');

        expect(textSuccess.exists()).toBe(true);
        expect(textSuccess.text()).toContain('Задач осталось: 3');
    });

    it('Если в списке задачи, то на странице отображается кнопка очистки списка', () => {
        wrapper = shallowMount(TaskFooter, {
            propsData: {
                taskCount: 10,
            }
        });

        const clearButon = wrapper.find('button');

        expect(clearButon.exists()).toBe(true);
        expect(clearButon.text()).toContain('Очистить все');
    });

    it('При нажатии на кнопку очистки вызывается событие удаления задач из списка', async () => {
        wrapper = shallowMount(TaskFooter, {
            propsData: {
                taskCount: 10,
            }
        });

        const clearButon = wrapper.find('button');

        await clearButon.trigger('click');

         expect(wrapper.emitted('clear')).toBeTruthy();
    });
});