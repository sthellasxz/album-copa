<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Conquistas</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="resumo-card">
        <div class="resumo-linha">
          <span>Desbloqueadas: <strong>{{ desbloqueadasCount }}</strong> / {{ conquistas.length }}</span>
        </div>
        <ion-progress-bar :value="progresso"></ion-progress-bar>
      </div>

      <ion-card v-for="c in conquistas" :key="c.id" :class="{ bloqueada: !c.desbloqueada }">
        <ion-card-header>
          <div class="card-header-linha">
            <ion-icon :icon="icone(c.icone)" class="conquista-icon" />
            <div>
              <ion-card-title>{{ c.nome }}</ion-card-title>
              <ion-card-subtitle>{{ c.descricao }}</ion-card-subtitle>
            </div>
          </div>
        </ion-card-header>
        <ion-card-content>
          <ion-badge :color="c.desbloqueada ? 'success' : 'medium'">
            {{ c.desbloqueada ? 'Desbloqueada' : 'Bloqueada' }}
          </ion-badge>
          <p v-if="c.desbloqueada" class="data-desbloqueio">
            Desbloqueada em {{ formatarData(c.data_desbloqueio) }}
          </p>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonBadge, IonIcon, IonProgressBar, onIonViewWillEnter } from '@ionic/vue';
import { ref, computed } from 'vue';
import { starOutline, ribbonOutline, trophyOutline, constructOutline, diamondOutline, diamond, sparklesOutline, sparkles, flagOutline, trophy, shieldCheckmarkOutline } from 'ionicons/icons';
import { recalcularConquistas, listConquistasComStatus } from '@/services/database';

const icones: Record<string, string> = {
  starOutline, ribbonOutline, trophyOutline, constructOutline, diamondOutline, diamond,
  sparklesOutline, sparkles, flagOutline, trophy, shieldCheckmarkOutline
}

function icone(nome: string) {
  return icones[nome] || trophyOutline
}

const conquistas = ref<any[]>([])

const desbloqueadasCount = computed(() => conquistas.value.filter(c => c.desbloqueada).length)
const progresso = computed(() => conquistas.value.length ? desbloqueadasCount.value / conquistas.value.length : 0)

function formatarData(data: string) {
  if (!data) return ''
  return new Date(data).toLocaleDateString('pt-BR')
}

async function carregar() {
  const dados = localStorage.getItem('currentUser')
  if (!dados) return

  const usuario = JSON.parse(dados)
  await recalcularConquistas(usuario.id)
  conquistas.value = await listConquistasComStatus(usuario.id)
}

onIonViewWillEnter(carregar)
</script>

<style scoped>
.resumo-card {
  background: var(--ion-item-background);
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  margin-bottom: 16px;
}

.resumo-linha {
  font-size: 13px;
  margin-bottom: 10px;
  color: #4a4a4a;
}

.card-header-linha {
  display: flex;
  align-items: center;
  gap: 12px;
}

.conquista-icon {
  font-size: 32px;
  color: var(--ion-color-primary);
  flex-shrink: 0;
}

ion-card.bloqueada .conquista-icon {
  color: var(--ion-color-medium);
}

ion-card.bloqueada {
  opacity: 0.7;
}

.data-desbloqueio {
  font-size: 12px;
  color: #666;
  margin: 8px 0 0;
}
</style>
