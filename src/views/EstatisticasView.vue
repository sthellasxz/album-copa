<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Estatísticas</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-card>
        <ion-card-header>
          <ion-card-title>Resumo do Álbum</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <div class="linha-stat">
            <ion-label>Cadastradas</ion-label>
            <ion-badge color="medium">{{ estatisticas.totalCadastradas }}</ion-badge>
          </div>
          <div class="linha-stat">
            <ion-label>Coletadas</ion-label>
            <ion-badge color="success">{{ estatisticas.totalColetadas }}</ion-badge>
          </div>
          <div class="linha-stat">
            <ion-label>Faltantes</ion-label>
            <ion-badge color="warning">{{ estatisticas.totalFaltantes }}</ion-badge>
          </div>
          <div class="linha-stat">
            <ion-label>Raras coletadas</ion-label>
            <ion-badge color="tertiary">{{ estatisticas.totalRaras }}</ion-badge>
          </div>
          <div class="linha-stat">
            <ion-label>Brilhantes coletadas</ion-label>
            <ion-badge color="secondary">{{ estatisticas.totalBrilhantes }}</ion-badge>
          </div>

          <p class="percentual-texto">{{ estatisticas.percentual.toFixed(1) }}% do álbum completo</p>
          <ion-progress-bar :value="estatisticas.percentual / 100"></ion-progress-bar>
        </ion-card-content>
      </ion-card>

      <ion-card>
        <ion-card-header>
          <ion-card-title>Ranking de Colecionador</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <div class="linha-stat">
            <ion-label>Pontuação total</ion-label>
            <ion-badge color="medium">{{ ranking.pontos }}</ion-badge>
          </div>
          <div class="linha-stat">
            <ion-label>Nível atual</ion-label>
            <ion-badge :color="corNivel(ranking.nivel)">{{ ranking.nivel }}</ion-badge>
          </div>

          <p class="percentual-texto" v-if="ranking.proximoNivel">
            Faltam {{ pontosParaProximoNivel }} pontos para o nível {{ ranking.proximoNivel }}
          </p>
          <p class="percentual-texto" v-else>Nível máximo atingido!</p>
          <ion-progress-bar :value="ranking.progresso"></ion-progress-bar>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonBadge, IonLabel, IonProgressBar, onIonViewWillEnter } from '@ionic/vue';
import { reactive, computed } from 'vue';
import { obterEstatisticas, obterRanking } from '@/services/database';

const estatisticas = reactive({
  totalCadastradas: 0,
  totalColetadas: 0,
  totalFaltantes: 0,
  totalRaras: 0,
  totalBrilhantes: 0,
  percentual: 0
})

const ranking = reactive({
  pontos: 0,
  nivel: 'Bronze',
  proximoNivel: null as string | null,
  progresso: 0
})

const NIVEIS_MIN: Record<string, number> = { Bronze: 0, Prata: 101, Ouro: 251, Diamante: 501 }

const pontosParaProximoNivel = computed(() => {
  if (!ranking.proximoNivel) return 0
  return Math.max(NIVEIS_MIN[ranking.proximoNivel] - ranking.pontos, 0)
})

function corNivel(nivel: string) {
  if (nivel === 'Diamante') return 'tertiary'
  if (nivel === 'Ouro') return 'warning'
  if (nivel === 'Prata') return 'medium'
  return 'dark'
}

async function carregar() {
  const dadosEstatisticas = await obterEstatisticas()
  Object.assign(estatisticas, dadosEstatisticas)

  const dadosRanking = await obterRanking()
  Object.assign(ranking, dadosRanking)
}

onIonViewWillEnter(carregar)
</script>

<style scoped>
ion-card {
  margin-bottom: 16px;
}

.linha-stat {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 0;
}

.percentual-texto {
  font-size: 13px;
  color: #666;
  margin: 12px 0 8px;
}
</style>
