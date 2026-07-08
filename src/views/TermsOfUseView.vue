<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sobre" />
        </ion-buttons>
        <ion-title>Termos de Uso</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <p>Este aplicativo é um projeto acadêmico que simula um álbum digital de figurinhas da Copa do Mundo.</p>
      <p>Ao utilizar o app, você concorda que os dados cadastrados (usuário e progresso do álbum) ficam armazenados localmente no seu dispositivo, e que este é um ambiente de estudo, sem fins comerciais.</p>
      <p>É proibido utilizar o aplicativo para fins ilícitos ou que violem direitos de terceiros.</p>
      <p>Estes termos podem ser atualizados a qualquer momento conforme a evolução do projeto.</p>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent } from '@ionic/vue';
</script>
