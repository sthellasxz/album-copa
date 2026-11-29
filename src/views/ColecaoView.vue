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
          <div class="colecao-card-topo">
            <ion-badge :color="corRaridade(f.raridade)">{{ f.raridade }}</ion-badge>
            <ion-icon v-if="f.favorite" :icon="heart" color="danger" />
          </div>
          <h2>{{ f.jogador }}</h2>
          <p>{{ f.selecao }}<span v-if="f.grupo"> · Grupo {{ f.grupo }}</span></p>
          <p v-if="f.collected_at" class="colecao-card-data">Coletada em {{ formatarData(f.collected_at) }}</p>
        </div>
      </div>

      <ion-item v-else lines="none">
        <ion-label>Você ainda não coletou nenhuma figurinha.</ion-label>
      </ion-item>

      <div class="historico-header">
        <h3>Últimas coletadas</h3>
        <ion-segment v-model="ordem" @ionChange="carregarHistorico">
          <ion-segment-button value="recentes">
            <ion-label>Recentes</ion-label>
          </ion-segment-button>
          <ion-segment-button value="antigas">
            <ion-label>Antigas</ion-label>
          </ion-segment-button>
        </ion-segment>
      </div>

      <ion-list v-if="historico.length">
        <ion-item v-for="f in historico" :key="f.id">
          <ion-label>
            <h2>{{ f.jogador }}</h2>
            <p>{{ formatarData(f.collected_at) }}</p>
          </ion-label>
          <ion-badge :color="corRaridade(f.raridade)" slot="end">{{ f.raridade }}</ion-badge>
        </ion-item>
      </ion-list>
      <ion-item v-else lines="none">
        <ion-label>Nenhum histórico de coleta ainda.</ion-label>
      </ion-item>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonBadge, IonIcon, IonList, IonSegment, IonSegmentButton, onIonViewWillEnter } from '@ionic/vue';
import { ref, onMounted } from 'vue';
import { heart } from 'ionicons/icons';
import { listFigurinhas, listUltimasColetas } from '@/services/database';

const figurinhas = ref<any[]>([])
const historico = ref<any[]>([])
const ordem = ref<'recentes' | 'antigas'>('recentes')

async function carregar() {
  figurinhas.value = await listFigurinhas('', 'coletadas')
  await carregarHistorico()
}

async function carregarHistorico() {
  historico.value = await listUltimasColetas(ordem.value)
}

onMounted(carregar)
onIonViewWillEnter(carregar)

function corRaridade(raridade: string) {
  if (raridade === 'brilhante') return 'secondary'
  if (raridade === 'rara') return 'tertiary'
  return 'medium'
}

function formatarData(data: string) {
  if (!data) return ''
  return new Date(data).toLocaleString('pt-BR')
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

.colecao-card-topo {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.colecao-card-data {
  margin-top: 6px !important;
  font-style: italic;
}

.historico-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 24px 0 12px;
}

.historico-header h3 {
  margin: 0;
  font-size: 16px;
  white-space: nowrap;
}
</style>
