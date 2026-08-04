<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet />

      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="album" href="/tabs/album">
          <ion-icon :icon="albumsOutline" />
          <ion-label>Álbum</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="colecao" href="/tabs/colecao">
          <ion-icon :icon="checkmarkDoneOutline" />
          <ion-label>Coleção</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="conquistas" href="/tabs/conquistas">
          <ion-icon :icon="trophyOutline" />
          <ion-label>Conquistas</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="estatisticas" href="/tabs/estatisticas">
          <ion-icon :icon="statsChartOutline" />
          <ion-label>Estatísticas</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="conta" href="/tabs/conta">
          <ion-icon :icon="personCircleOutline" />
          <ion-label>Conta</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonRouterOutlet } from '@ionic/vue';
import { albumsOutline, checkmarkDoneOutline, personCircleOutline, trophyOutline, statsChartOutline } from 'ionicons/icons';
</script>
