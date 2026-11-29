<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Álbum de Figurinhas</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="resumo-card">
        <div class="resumo-linha">
          <span>Total: <strong>{{ resumo.total }}</strong></span>
          <span>Coletadas: <strong>{{ resumo.coletadas }}</strong></span>
          <span>Pendentes: <strong>{{ resumo.pendentes }}</strong></span>
        </div>
        <ion-progress-bar :value="progresso"></ion-progress-bar>
      </div>

      <ion-searchbar
        v-model="busca"
        placeholder="Buscar por jogador ou seleção"
        :debounce="300"
        @ionInput="carregar"
      />

      <ion-segment v-model="status" @ionChange="carregar">
        <ion-segment-button value="todas">
          <ion-label>Todas</ion-label>
        </ion-segment-button>
        <ion-segment-button value="coletadas">
          <ion-label>Coletadas</ion-label>
        </ion-segment-button>
        <ion-segment-button value="pendentes">
          <ion-label>Pendentes</ion-label>
        </ion-segment-button>
      </ion-segment>

      <ion-chip
        :color="apenasFavoritas ? 'warning' : 'medium'"
        :outline="!apenasFavoritas"
        @click="alternarFiltroFavoritas"
      >
        <ion-icon :icon="apenasFavoritas ? star : starOutline" />
        <ion-label>Somente favoritas</ion-label>
      </ion-chip>

      <ion-list class="figurinha-list">
        <template v-if="figurinhas.length">
          <ion-item v-for="f in figurinhas" :key="f.id" class="figurinha-item">
            <ion-checkbox
              slot="start"
              :checked="!!f.coletada"
              @ionChange="alternarColetada(f, $event.detail.checked)"
            />
            <ion-label>
              <h2>{{ f.jogador }}</h2>
              <p>{{ f.selecao }}<span v-if="f.grupo"> · Grupo {{ f.grupo }}</span></p>
            </ion-label>
            <ion-badge :color="corRaridade(f.raridade)" slot="end">{{ f.raridade }}</ion-badge>
            <ion-button fill="clear" slot="end" @click="alternarFavorito(f)">
              <ion-icon :icon="f.favorite ? heart : heartOutline" :color="f.favorite ? 'danger' : 'medium'" slot="icon-only" />
            </ion-button>
          </ion-item>
        </template>
        <ion-item v-else>
          <ion-label>Nenhuma figurinha encontrada.</ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonSearchbar, IonSegment, IonSegmentButton, IonList, IonCheckbox, IonBadge, IonProgressBar, IonChip, IonIcon, IonButton } from '@ionic/vue';
import { onMounted, reactive, ref, computed } from 'vue';
import { star, starOutline, heart, heartOutline } from 'ionicons/icons';
import { listFigurinhas, toggleColetada, toggleFavorito, resumoAlbum, recalcularConquistas } from '@/services/database';

const busca = ref('')
const status = ref<'todas' | 'coletadas' | 'pendentes'>('todas')
const apenasFavoritas = ref(false)
const figurinhas = ref<any[]>([])
const resumo = reactive({ total: 0, coletadas: 0, pendentes: 0 })

const progresso = computed(() => resumo.total ? resumo.coletadas / resumo.total : 0)

async function carregarResumo() {
  const r = await resumoAlbum()
  resumo.total = r.total
  resumo.coletadas = r.coletadas
  resumo.pendentes = r.pendentes
}

async function carregar() {
  figurinhas.value = await listFigurinhas(busca.value, status.value, apenasFavoritas.value)
  await carregarResumo()
}

function alternarFiltroFavoritas() {
  apenasFavoritas.value = !apenasFavoritas.value
  carregar()
}

async function alternarColetada(figurinha: any, coletada: boolean) {
  await toggleColetada(figurinha.id, coletada)
  await carregar()

  const dados = localStorage.getItem('currentUser')
  if (dados) {
    const usuario = JSON.parse(dados)
    await recalcularConquistas(usuario.id)
  }
}

async function alternarFavorito(figurinha: any) {
  await toggleFavorito(figurinha.id, !figurinha.favorite)
  await carregar()
}

function corRaridade(raridade: string) {
  if (raridade === 'brilhante') return 'secondary'
  if (raridade === 'rara') return 'tertiary'
  return 'medium'
}

onMounted(() => {
  carregar()
})
</script>

<style scoped>
.resumo-card {
  background: var(--ion-item-background);
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  margin-bottom: 16px;
}

ion-chip {
  margin: 10px 0 0;
}

.resumo-linha {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 10px;
  color: #4a4a4a;
}

.figurinha-list {
  margin-top: 12px;
  background: transparent;
}

.figurinha-item {
  margin-bottom: 8px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
</style>
