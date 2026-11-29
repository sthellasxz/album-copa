<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/tabs/conta" />
        </ion-buttons>
        <ion-title>Sobre</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="sobre-card">
        <ion-icon :icon="footballOutline" class="sobre-icon" />
        <h1>Álbum da Copa</h1>
        <p>Versão {{ versao }}</p>
      </div>

      <ion-list>
        <ion-item button router-link="/termos">
          <ion-label>Termos de Uso</ion-label>
        </ion-item>
        <ion-item button router-link="/privacidade">
          <ion-label>Política de Privacidade</ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent, IonIcon, IonList, IonItem, IonLabel } from '@ionic/vue';
import { footballOutline } from 'ionicons/icons';
import { version } from '../../package.json';

const versao = version
</script>

<style scoped>
.sobre-card {
  text-align: center;
  background: var(--ion-item-background);
  border-radius: 16px;
  padding: 28px 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  margin-bottom: 20px;
}

.sobre-icon {
  font-size: 46px;
  color: var(--ion-color-primary);
}

.sobre-card h1 {
  font-size: 20px;
  margin: 8px 0 4px;
  color: var(--ion-color-primary);
}

.sobre-card p {
  font-size: 13px;
  color: #666;
  margin: 0;
}
</style>
