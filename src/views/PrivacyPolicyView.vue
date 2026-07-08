<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sobre" />
        </ion-buttons>
        <ion-title>Política de Privacidade</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <p>Os dados informados no cadastro (nome, email e senha) são armazenados apenas no banco de dados local do seu dispositivo.</p>
      <p>Não compartilhamos, vendemos ou transmitimos essas informações para terceiros.</p>
      <p>O progresso do seu álbum (figurinhas coletadas) também é salvo localmente e pode ser apagado a qualquer momento limpando os dados do aplicativo.</p>
      <p>Este é um projeto acadêmico, sem coleta de dados para fins comerciais.</p>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent } from '@ionic/vue';
</script>
