<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Minha Coleção</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content>
      <ion-card class="info-card">
        <ion-card-content>
          <ion-text color="primary">
            <h3 class="ion-text-center">🎉 Você já colecionou {{ album.collectedCount }} figurinhas!</h3>
          </ion-text>
        </ion-card-content>
      </ion-card>
      
      <div v-if="album.collectedStickers.value.length === 0" class="ion-text-center ion-padding empty-state">
        <ion-icon :icon="sadOutline" size="large" color="medium"></ion-icon>
        <h3>Nenhuma figurinha coletada ainda</h3>
        <p>Comece a colecionar suas figurinhas favoritas!</p>
      </div>
      
      <ion-grid v-else>
        <ion-row>
          <ion-col size="6" size-md="4" size-lg="3" v-for="sticker in album.collectedStickers.value" :key="sticker.id">
            <ion-card class="collection-card">
              <ion-img :src="sticker.photo" :alt="sticker.name"></ion-img>
              <ion-card-header>
                <ion-card-title>{{ sticker.name }}</ion-card-title>
                <ion-card-subtitle>{{ sticker.country }}</ion-card-subtitle>
              </ion-card-header>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonGrid, IonRow, IonCol, IonImg, IonText, IonIcon } from '@ionic/vue';
import { sadOutline } from 'ionicons/icons';
import { useAlbum } from '@/composables/useAlbum';

const album = useAlbum();
</script>

<style scoped>
.info-card {
  margin: 16px;
  border-radius: 12px;
  text-align: center;
}
.collection-card {
  margin: 8px;
  border-radius: 8px;
  overflow: hidden;
}
.collection-card ion-img {
  height: 120px;
  object-fit: cover;
}
.empty-state {
  margin-top: 50px;
}
</style>