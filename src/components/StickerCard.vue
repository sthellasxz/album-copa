<template>
  <ion-card class="sticker-card">
    <div class="sticker-image">
      <ion-img :src="sticker.photo" :alt="sticker.name"></ion-img>
      <ion-badge :color="sticker.collected ? 'success' : 'danger'" class="status-badge">
        {{ sticker.collected ? '✓ Coletada' : '○ Pendente' }}
      </ion-badge>
    </div>
    <ion-card-header>
      <ion-card-title>{{ sticker.name }}</ion-card-title>
      <ion-card-subtitle>
        <ion-icon :icon="flagOutline"></ion-icon>
        {{ sticker.country }} | {{ sticker.group }}
      </ion-card-subtitle>
    </ion-card-header>
    <ion-card-content>
      <ion-button expand="block" @click="$emit('toggle')" :color="sticker.collected ? 'danger' : 'success'" size="small">
        <ion-icon :icon="sticker.collected ? 'trash-outline' : 'add-outline'" slot="start"></ion-icon>
        {{ sticker.collected ? 'Remover' : 'Marcar como coletada' }}
      </ion-button>
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg, IonBadge, IonButton, IonIcon } from '@ionic/vue';
import { flagOutline } from 'ionicons/icons';
import type { Sticker } from '@/types/sticker';

defineProps<{ sticker: Sticker }>();
defineEmits(['toggle']);
</script>

<style scoped>
.sticker-card {
  margin: 10px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
.sticker-image {
  position: relative;
  height: 160px;
}
.sticker-image ion-img {
  height: 100%;
  object-fit: cover;
}
.status-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 6px 12px;
  border-radius: 20px;
}
</style>