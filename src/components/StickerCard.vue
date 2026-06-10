<template>
  <ion-card class="sticker-card">
    <div class="sticker-image">
      <ion-img :src="sticker.photo" :alt="sticker.name"></ion-img>
      <ion-badge :color="sticker.collected ? 'success' : 'danger'" class="status-badge">
        {{ sticker.collected ? '✓ Coletada' : '○ Pendente' }}
      </ion-badge>
      <ion-badge :class="['rarity-badge', `rarity-${sticker.rarity}`]">
        {{ rarityLabel }}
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
import { computed } from 'vue';
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg, IonBadge, IonButton, IonIcon } from '@ionic/vue';
import { flagOutline } from 'ionicons/icons';
import type { Sticker } from '@/types/sticker';

const props = defineProps<{ sticker: Sticker }>();
defineEmits(['toggle']);

const rarityLabel = computed(() => {
  const labels = { comum: '⬜ Comum', rara: '🔵 Rara', brilhante: '✨ Brilhante' };
  return labels[props.sticker.rarity];
});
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
.rarity-badge {
  position: absolute;
  bottom: 8px;
  left: 8px;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
}
.rarity-comum {
  background: #9e9e9e;
  color: #fff;
}
.rarity-rara {
  background: #1565c0;
  color: #fff;
}
.rarity-brilhante {
  background: linear-gradient(135deg, #f9a825, #ff6f00);
  color: #fff;
}
</style>