<template>
    <div class="wrapper">
        <div class="container">
            <h2>Список курсов</h2>

            <CardList :cards="cards"/>
        </div>

        <CardFormModal
            :is-open="cardModalIsOpen"
            @update:is-open="updateCardModal"
        />
    </div>
</template>

<script setup>
import {ref} from "vue";
import CardList from "@/components/CardList.vue";
import CardFormModal from "@/components/CardFormModal.vue";


const cardModalIsOpen = ref(false)

const updateCardModal = (value) => {
    cardModalIsOpen.value = value
}

const cards = ref([
    {
        id: 1,
        title: 'Профессия Python-разработчик',
        description: 'На Python пишут сайты, приложения, игры и чат-боты. Netflix, Spotify, Google, Dropbox и Youtube написаны на Python.',
    },
    {
        id: 2,
        title: 'Профессия Графический дизайнер',
        description: 'Научим делать бренды узнаваемыми через создание логотипов, графики для рекламы, упаковки и не только.',
    },
    {
        id: 3,
        title: 'Профессия Инженер по тестированию',
        description: 'Вы научитесь находить ошибки в работе сайтов и приложений с помощью Java, JavaScript или Python. С первого занятия погрузитесь в практику и сможете начать зарабатывать уже через 4 месяца.',
    },
    {
        id: 4,
        title: 'Профессия Веб-разработчик',
        description: 'Веб-разработчик создаёт сайты, сервисы и приложения, которыми мы ежедневно пользуемся. Он разрабатывает интернет-магазины, онлайн-банки, поисковики, карты и почтовые клиенты.',
    },
])

</script>

<style>
@import '@/assets/global.css';
</style>