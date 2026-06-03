<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Meu Perfil</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content class="ion-padding">
      <div class="profile-header ion-text-center">
        <ion-avatar class="profile-avatar">
          <div class="avatar-initials">
            {{ auth.currentUser?.value?.name?.charAt(0) || 'U' }}
          </div>
        </ion-avatar>
        <h2>{{ auth.currentUser?.value?.name }}</h2>
        <p>{{ auth.currentUser?.value?.email }}</p>
      </div>
      
      <ion-card>
        <ion-card-header>
          <ion-card-title>Estatísticas do Álbum</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-item>
            <ion-label>Figurinhas coletadas</ion-label>
            <ion-badge slot="end" color="success">{{ album.collectedCount.value }}</ion-badge>
          </ion-item>
          <ion-item>
            <ion-label>Figurinhas pendentes</ion-label>
            <ion-badge slot="end" color="danger">{{ album.pendingCount.value }}</ion-badge>
          </ion-item>
          <ion-item>
            <ion-label>Total de figurinhas</ion-label>
            <ion-badge slot="end" color="primary">{{ album.totalStickers.value }}</ion-badge>
          </ion-item>
          <ion-item>
            <ion-label>Progresso</ion-label>
            <ion-badge slot="end" color="warning">{{ album.progress.value.toFixed(1) }}%</ion-badge>
          </ion-item>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonBadge, IonAvatar } from '@ionic/vue';
import { useAuth } from '@/composables/useAuth';
import { useAlbum } from '@/composables/useAlbum';

const auth = useAuth();
const album = useAlbum();
</script>