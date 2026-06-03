<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Estatísticas</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content>
      <ion-card>
        <ion-card-header>
          <ion-card-title>📊 Progresso Geral</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-item>
            <ion-label>Total de figurinhas</ion-label>
            <!-- CORRIGIDO: adicionado .value -->
            <ion-badge slot="end">{{ album.totalStickers.value }}</ion-badge>
          </ion-item>
          <ion-item>
            <ion-label>✅ Figurinhas coletadas</ion-label>
            <!-- CORRIGIDO: adicionado .value -->
            <ion-badge slot="end" color="success">{{ album.collectedCount.value }}</ion-badge>
          </ion-item>
          <ion-item>
            <ion-label>⏳ Figurinhas pendentes</ion-label>
            <!-- CORRIGIDO: adicionado .value -->
            <ion-badge slot="end" color="danger">{{ album.pendingCount.value }}</ion-badge>
          </ion-item>
          <ion-item>
            <ion-label>📈 Porcentagem</ion-label>
            <!-- CORRIGIDO: album.progress.value e toFixed -->
            <ion-badge slot="end" color="primary">{{ album.progress.value.toFixed(1) }}%</ion-badge>
          </ion-item>
        </ion-card-content>
      </ion-card>
      
      <ion-card>
        <ion-card-header>
          <ion-card-title>🌍 Por Seleção</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-list>
            <ion-item v-for="stat in album.stickersByCountry.value" :key="stat.country">
              <ion-thumbnail slot="start">
                <ion-icon :icon="flagOutline" size="large"></ion-icon>
              </ion-thumbnail>
              <ion-label>
                <h2>{{ stat.country }}</h2>
                <p>{{ stat.collected }} / {{ stat.total }} coletadas</p>
              </ion-label>
              <ion-progress-bar :value="stat.collected / stat.total" slot="end" style="width: 80px;"></ion-progress-bar>
              <ion-badge slot="end" color="primary">{{ ((stat.collected / stat.total) * 100).toFixed(0) }}%</ion-badge>
            </ion-item>
          </ion-list>
        </ion-card-content>
      </ion-card>
      
      <ion-card>
        <ion-card-header>
          <ion-card-title>🏆 Conquistas</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <!-- CORRIGIDO: album.progress.value === 100 -->
          <ion-item v-if="album.progress.value === 100">
            <ion-icon :icon="trophyOutline" slot="start" color="warning"></ion-icon>
            <ion-label>Álbum Completo!</ion-label>
            <ion-badge slot="end" color="warning">🏆</ion-badge>
          </ion-item>
          <!-- CORRIGIDO: album.progress.value >= 50 -->
          <ion-item v-else-if="album.progress.value >= 50">
            <ion-icon :icon="ribbonOutline" slot="start" color="primary"></ion-icon>
            <ion-label>Meio caminho andado!</ion-label>
            <!-- CORRIGIDO: album.progress.value.toFixed(0) -->
            <ion-badge slot="end" color="primary">{{ album.progress.value.toFixed(0) }}%</ion-badge>
          </ion-item>
          <!-- CORRIGIDO: v-else sem condição -->
          <ion-item v-else>
            <ion-icon :icon="medalOutline" slot="start" color="medium"></ion-icon>
            <ion-label>Comece sua coleção!</ion-label>
            <!-- CORRIGIDO: album.collectedCount.value -->
            <ion-badge slot="end" color="medium">{{ album.collectedCount.value }} coletadas</ion-badge>
          </ion-item>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonBadge, IonList, IonProgressBar, IonThumbnail, IonIcon } from '@ionic/vue';
import { flagOutline, trophyOutline, ribbonOutline, medalOutline } from 'ionicons/icons';
import { useAlbum } from '@/composables/useAlbum';

const album = useAlbum();
</script>