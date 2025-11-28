import { createRouter, createWebHistory } from 'vue-router'
import Foo from '../views/Foo.vue'
import Bar from '../views/Bar.vue'

const routes = [
  { path: '/foo', component: Foo },
  { path: '/bar', component: Bar }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})
