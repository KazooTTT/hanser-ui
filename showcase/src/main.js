import Vue from 'vue';
import { Confirm, Message } from '../../index.js';
import { Alert } from '../../components/h-alert';
import '../../theme/var.css';
import './showcase.css';
import App from './App.vue';

Vue.use(Confirm);
Vue.use(Message);
Vue.use(Alert);

new Vue({
    render: (createElement) => createElement(App)
}).$mount('#app');
