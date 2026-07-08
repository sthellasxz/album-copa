<template>
  <ion-app>
    <ion-router-outlet />
    <ion-alert
      :is-open="erroInit.show"
      header="Erro ao iniciar o banco de dados"
      :message="erroInit.mensagem"
      :buttons="['OK']"
      @didDismiss="erroInit.show = false"
    />
  </ion-app>
</template>

<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { initDatabase } from '@/services/database'
import { IonApp, IonRouterOutlet, IonAlert } from '@ionic/vue';

const erroInit = reactive({ show: false, mensagem: '' })

onMounted(async () => {
  try {
    await initDatabase()
  } catch (erro: any) {
    console.error('Erro ao iniciar banco de dados', erro)
    erroInit.show = true
    erroInit.mensagem = erro?.message || String(erro)
  }
})
</script>