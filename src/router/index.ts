// src/router/index.ts
import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
// ← Nome correto
import ContatoView from '@/views/ContatoView.vue';
import ContatoListView from '@/views/ContatoListView.vue';
import LoginView from '@/views/LoginView.vue';
import RegisterView from '@/views/RegisterView.vue';
import ResetPasswordView from '@/views/ResetPasswordView.vue';
import TabsView from '@/views/TabsView.vue';
import AlbumView from '@/views/AlbumView.vue';
import ColecaoView from '@/views/ColecaoView.vue';
import ProfileView from '@/views/ProfileView.vue';
import AboutView from '@/views/AboutView.vue';
import TermsOfUseView from '@/views/TermsOfUseView.vue';
import PrivacyPolicyView from '@/views/PrivacyPolicyView.vue';
import AchievementsView from '@/views/AchievementsView.vue';
import EstatisticasView from '@/views/EstatisticasView.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView
  },
  {
    path: '/cadastro',
    name: 'cadastro',
    component: RegisterView
  },
  {
    path: '/recuperar-senha',
    name: 'recuperar-senha',
    component: ResetPasswordView
  },
  {
    path: '/sobre',
    name: 'sobre',
    component: AboutView
  },
  {
    path: '/termos',
    name: 'termos',
    component: TermsOfUseView
  },
  {
    path: '/privacidade',
    name: 'privacidade',
    component: PrivacyPolicyView
  },
  {
    path: '/tabs/',
    component: TabsView,
    children: [
      {
        path: '',
        redirect: '/tabs/album'
      },
      {
        path: 'album',
        name: 'album',
        component: AlbumView
      },
      {
        path: 'colecao',
        name: 'colecao',
        component: ColecaoView
      },
      {
        path: 'conquistas',
        name: 'conquistas',
        component: AchievementsView
      },
      {
        path: 'estatisticas',
        name: 'estatisticas',
        component: EstatisticasView
      },
      {
        path: 'conta',
        name: 'conta',
        component: ProfileView
      },
      {
        path: 'contato',
        name: 'contato',
        component: ContatoView
      },
      {
        path: 'contatolist',
        name: 'contatolist',
        component: ContatoListView
      }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

const rotasPublicas = ['/login', '/cadastro', '/recuperar-senha'];

// Guarda de rota
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('currentUser');

  if (!rotasPublicas.includes(to.path) && !isAuthenticated) {
    next('/login');
  } else {
    next();
  }
});

export default router;