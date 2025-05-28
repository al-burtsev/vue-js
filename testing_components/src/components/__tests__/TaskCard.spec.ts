import { describe, it, expect, beforeEach } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import TaskCard from '../TaskCard.vue';

describe('TaskICard.vue', () => {
    let wrapper: ReturnType<typeof shallowMount>;

    beforeEach(() => {
        wrapper = shallowMount(TaskCard, {
            propsData: {
                task: {
                    title: 'Вынести мусор',
                    id: '1',
                }
            }
        });
    });

    it('Задача отображается на странице', () => {
        const taskItem = wrapper.find('span');

        expect(taskItem.exists()).toBe(true);
        expect(taskItem.text()).toContain('Вынести мусор');
    });

    it('Кнопка удаления изначально не отображается', () => {
        const taskItem = wrapper.find('span');

        expect(taskItem.find('button').exists()).toBe(false);
    });

    it('Кнопка удаления отображается при наведении на дело', async () => {
        const taskItem = wrapper.find('span');

        await taskItem.trigger('mouseover');

        expect(taskItem.find('button').exists()).toBe(true);
    });

    it('Кнопка удаления не отображается при смещении курсора с дела', async () => {
        const taskItem = wrapper.find('span');

        await taskItem.trigger('mouseleave');

        expect(taskItem.find('button').exists()).toBe(false);
    });

    it('При клике на кнопку удаления вызывается событие удаления дела', async () => {
        const taskItem = wrapper.find('span');

        await taskItem.trigger('mouseover');
        await taskItem.find('button').trigger('click');

        expect(wrapper.emitted('remove')).toEqual([['1']]);
    })
});