<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Minha Coleção</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div v-if="figurinhas.length" class="colecao-grid">
        <div v-for="f in figurinhas" :key="f.id" class="colecao-card">
          <ion-badge :color="corRaridade(f.raridade)">{{ f.raridade }}</ion-badge>
          <h2>{{ f.jogador }}</h2>
          <p>{{ f.selecao }}<span v-if="f.grupo"> · Grupo {{ f.grupo }}</span></p>
        </div>
      </div>

      <ion-item v-else lines="none">
        <ion-label>Você ainda não coletou nenhuma figurinha.</ion-label>
      </ion-item>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonBadge, onIonViewWillEnter } from '@ionic/vue';
import { ref, onMounted } from 'vue';
import { listFigurinhas } from '@/services/database';

const figurinhas = ref<any[]>([])

async function carregar() {
  figurinhas.value = await listFigurinhas('', 'coletadas')
}

onMounted(carregar)
onIonViewWillEnter(carregar)

function corRaridade(raridade: string) {
  if (raridade === 'brilhante') return 'secondary'
  if (raridade === 'rara') return 'tertiary'
  return 'medium'
}
</script>

<style scoped>
.colecao-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.colecao-card {
  background: var(--ion-item-background);
  border-radius: 14px;
  padding: 14px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
}

.colecao-card h2 {
  font-size: 15px;
  margin: 8px 0 2px;
}

.colecao-card p {
  font-size: 12px;
  color: #666;
  margin: 0;
}
</style>
