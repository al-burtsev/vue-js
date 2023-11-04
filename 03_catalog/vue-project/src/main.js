import Vue from 'vue';
import App from './App.vue';
import { firstText, secondText } from './constants';
import showText from './utils';

Vue.config.productionTip = false;

new Vue({
  render: (h) => h(App),
}).$mount('#app');

showText(firstText);
showText(secondText);
