import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
    meta: { title: '今天吃啥', showTabBar: true }
  },
  {
    path: '/search',
    name: 'Search',
    component: () => import('../views/Search.vue'),
    meta: { title: '搜索菜谱', showTabBar: true }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../views/Settings.vue'),
    meta: { title: '设置', showTabBar: true }
  },
  {
    path: '/recipe/:id',
    name: 'RecipeDetail',
    component: () => import('../views/RecipeDetail.vue'),
    meta: { title: '菜谱详情', showTabBar: false }
  },
  {
    path: '/family',
    name: 'Family',
    component: () => import('../views/Family.vue'),
    meta: { title: '家庭成员', showTabBar: false }
  },
  {
    path: '/cycle',
    name: 'Cycle',
    component: () => import('../views/Cycle.vue'),
    meta: { title: '周期管理', showTabBar: false }
  },
  {
    path: '/favorites',
    name: 'Favorites',
    component: () => import('../views/Favorites.vue'),
    meta: { title: '我的收藏', showTabBar: true }
  },
  {
    path: '/nutrition',
    name: 'Nutrition',
    component: () => import('../views/Nutrition.vue'),
    meta: { title: '营养分析', showTabBar: false }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 设置页面标题
router.beforeEach((to, _from, next) => {
  document.title = `${to.meta.title || '今天吃啥'} - Dear炮哥&宇哥`
  next()
})

export default router
