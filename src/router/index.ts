// src/router/index.ts
import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import LoginView from '../views/LoginView.vue';
import HomeView from '../views/HomeView.vue';  // ← Nome correto
import ProfileView from '../views/ProfileView.vue';
import MyCollectionView from '../views/MyCollectionView.vue';
import StatisticsView from '../views/StatisticsView.vue';
import AboutView from '../views/AboutView.vue';
import TermsOfUseView from '../views/TermsOfUseView.vue';
import PrivacyPolicyView from '../views/PrivacyPolicyView.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView
  },
  {
    path: '/home',
    name: 'Home',
    component: HomeView  // ← Usando HomeView
  },
  {
    path: '/profile',
    name: 'Profile',
    component: ProfileView
  },
  {
    path: '/my-collection',
    name: 'MyCollection',
    component: MyCollectionView
  },
  {
    path: '/statistics',
    name: 'Statistics',
    component: StatisticsView
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView
  },
  {
    path: '/terms-of-use',
    name: 'TermsOfUse',
    component: TermsOfUseView
  },
  {
    path: '/privacy-policy',
    name: 'PrivacyPolicy',
    component: PrivacyPolicyView
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

// Guarda de rota
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('currentUser');
  
  if (to.path !== '/login' && !isAuthenticated) {
    next('/login');
  } else {
    next();
  }
});

export default router;