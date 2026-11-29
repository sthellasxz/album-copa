<template>
    <ion-page>
  <ion-header>
    <ion-toolbar>
      <ion-title>Contatos</ion-title>
    </ion-toolbar>
  </ion-header>

  <ion-content class="ion-padding">
      <ContatoList />
  </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import ContatoList from '@/components/ContatoList.vue';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonPage} from '@ionic/vue';
</script>

<style scoped>
</style>