<template>
  <div>
    <ion-toolbar>
      <ion-searchbar 
        v-model="searchInput" 
        placeholder="🔍 Pesquisar jogador ou seleção" 
        @ionInput="updateSearch"
      ></ion-searchbar>
    </ion-toolbar>
    
    <ion-segment :value="currentFilter" @ionChange="updateFilter" class="ion-padding">
      <ion-segment-button value="all">
        <ion-label>Todas</ion-label>
      </ion-segment-button>
      <ion-segment-button value="collected">
        <ion-label>✓ Coletadas</ion-label>
      </ion-segment-button>
      <ion-segment-button value="pending">
        <ion-label>○ Pendentes</ion-label>
      </ion-segment-button>
    </ion-segment>
    
    <div v-if="stickers.length === 0" class="ion-padding ion-text-center">
      <ion-icon :icon="sadOutline" size="large" color="medium"></ion-icon>
      <ion-text color="medium">
        <h3>Nenhuma figurinha encontrada</h3>
        <p>Tente outra busca ou filtro</p>
      </ion-text>
    </div>
    
    <ion-grid>
      <ion-row>
        <ion-col size="12" size-md="6" size-lg="4" v-for="sticker in stickers" :key="sticker.id">
          <StickerCard :sticker="sticker" @toggle="$emit('toggle', sticker.id)" />
        </ion-col>
      </ion-row>
    </ion-grid>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { IonToolbar, IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonGrid, IonRow, IonCol, IonText, IonIcon } from '@ionic/vue';
import { sadOutline } from 'ionicons/icons';
import StickerCard from './StickerCard.vue';
import type { Sticker } from '@/types/sticker';

const props = defineProps<{ stickers: Sticker[]; filter: string }>();
const emit = defineEmits(['toggle', 'search', 'filter']);

const searchInput = ref('');
const currentFilter = ref(props.filter);

// CORREÇÃO: Implementar debounce manualmente
let debounceTimeout: ReturnType<typeof setTimeout>;

const updateSearch = () => {
  // Limpar timeout anterior
  if (debounceTimeout) {
    clearTimeout(debounceTimeout);
  }
  // Definir novo timeout
  debounceTimeout = setTimeout(() => {
    emit('search', searchInput.value);
  }, 500);
};

const updateFilter = (e: CustomEvent) => {
  currentFilter.value = e.detail.value;
  emit('filter', e.detail.value);
};

watch(() => props.filter, (newVal) => {
  currentFilter.value = newVal;
});
</script>