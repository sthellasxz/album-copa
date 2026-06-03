<!-- src/views/HomeView.vue -->
<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Meu Álbum</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content>
      <ion-card class="progress-card">
        <ion-card-content>
          <div class="progress-stats">
            <div class="stat">
              <div class="stat-value">{{ album.collectedCount.value }}</div>
              <div class="stat-label">Coletadas</div>
            </div>
            <div class="stat">
              <div class="stat-value">{{ album.pendingCount.value }}</div>
              <div class="stat-label">Pendentes</div>
            </div>
            <div class="stat">
              <div class="stat-value">{{ album.totalStickers.value }}</div>
              <div class="stat-label">Total</div>
            </div>
          </div>
          
          <ion-progress-bar :value="album.progress.value / 100" color="primary" class="progress-bar"></ion-progress-bar>
          
          <div class="progress-info">
            <ion-badge color="primary" class="progress-badge">
              🎯 {{ album.progress.value.toFixed(1) }}% completo
            </ion-badge>
          </div>
        </ion-card-content>
      </ion-card>
      
      <StickerList 
        :stickers="album.filteredStickers.value"
        :filter="album.filterType.value"
        @toggle="album.markCollected"
        @search="album.setSearchQuery"
        @filter="album.setFilterType"
      />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonProgressBar, IonBadge } from '@ionic/vue';
import StickerList from '@/components/StickerList.vue';
import { useAlbum } from '@/composables/useAlbum';

const album = useAlbum();
</script>

<style scoped>
.progress-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  margin: 16px;
}

.progress-card ion-card-content {
  padding: 20px;
}

.progress-stats {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
}

.stat {
  text-align: center;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: white;
}

.stat-label {
  font-size: 12px;
  color: rgba(255,255,255,0.8);
  margin-top: 4px;
}

.progress-bar {
  --progress-background: rgba(255,255,255,0.3);
  --buffer-background: rgba(255,255,255,0.1);
  height: 10px;
  border-radius: 5px;
}

.progress-info {
  text-align: center;
  margin-top: 12px;
}

.progress-badge {
  background: rgba(255,255,255,0.2);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
}
</style>