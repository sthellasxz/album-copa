<template>
  <ion-app>
    <!-- O Tabs deve envolver o RouterOutlet -->
    <ion-tabs v-if="auth.isAuthenticated.value">
      <ion-router-outlet />
      
      <ion-tab-bar slot="bottom" class="custom-tab-bar">
        <ion-tab-button tab="home" href="/home">
          <ion-icon :icon="albumsOutline" />
          <ion-label>Álbum</ion-label>
        </ion-tab-button>
        
        <ion-tab-button tab="my-collection" href="/my-collection">
          <ion-icon :icon="archiveOutline" />
          <ion-label>Coleção</ion-label>
          <ion-badge v-if="album.collectedCount.value > 0" class="tab-badge">
            {{ album.collectedCount.value }}
          </ion-badge>
        </ion-tab-button>
        
        <ion-tab-button tab="statistics" href="/statistics">
          <ion-icon :icon="statsChartOutline" />
          <ion-label>Stats</ion-label>
        </ion-tab-button>
        
        <ion-tab-button tab="profile" href="/profile">
          <ion-icon :icon="personOutline" />
          <ion-label>Perfil</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="about" href="/about">
          <ion-icon :icon="informationCircleOutline" />
          <ion-label>Sobre</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
    
    <!-- Sem tabs para página de login -->
    <ion-router-outlet v-if="!auth.isAuthenticated.value" />
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonBadge } from '@ionic/vue';
import { albumsOutline, archiveOutline, statsChartOutline, personOutline, informationCircleOutline } from 'ionicons/icons';
import { useAuth } from './composables/useAuth';
import { useAlbum } from './composables/useAlbum';
import { watch } from 'vue';

const auth = useAuth();
const album = useAlbum();

watch(() => auth.isAuthenticated.value, (isAuth) => {
  localStorage.setItem('isAuthenticated', String(isAuth));
});
</script>

<style>
.custom-tab-bar {
  --background: #ffffff;
  --border: none;
  box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.05);
  padding: 8px 0 12px;
}

.tab-badge {
  position: absolute;
  top: 0;
  right: 20px;
  background: var(--ion-color-danger);
  border-radius: 12px;
  font-size: 11px;
  padding: 2px 6px;
}

ion-tab-button {
  --color-selected: var(--ion-color-primary);
  transition: all 0.3s ease;
}
</style>