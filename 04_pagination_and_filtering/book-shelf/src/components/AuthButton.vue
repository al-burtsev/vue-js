<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useAuthStore } from '@/stores/auth';
const authStore = useAuthStore();
const { isAuthorized } = storeToRefs(useAuthStore());

const router = useRouter();

const toggleAuth = () => {

  authStore.isAuthorized = !authStore.isAuthorized;

  if (authStore.isAuthorized) {
    router.push('/list');
  } else {
    router.push('/');
  }
};

const authBtnContent = computed(() => (isAuthorized.value ? 'Выйти' : 'Войти'));
</script>

<template>
  <div class="authorzation">
    <button @click="toggleAuth">{{ authBtnContent }}</button>
  </div>
</template>

<style scoped>
.authorzation {
  margin-bottom: 3rem;
}
</style>
