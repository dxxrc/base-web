import Vue from 'vue';
import Router from 'vue-router';
import SampleItemPage from '../views/SampleItemPage.vue';
import RedisHealthPage from '../views/RedisHealthPage.vue';

Vue.use(Router);

export default new Router({
  mode: 'hash',
  routes: [
    { path: '/', redirect: '/sample-items' },
    { path: '/sample-items', component: SampleItemPage },
    { path: '/redis-health', component: RedisHealthPage }
  ]
});
