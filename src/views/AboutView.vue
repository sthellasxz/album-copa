<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Sobre</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="about-hero">
        <ion-icon :icon="footballOutline" class="app-icon" />
        <h1 class="app-name">Álbum Copa</h1>
        <p class="app-version">Versão {{ version }}</p>
      </div>

      <ion-card>
        <ion-card-content>
          <p class="app-description">
            Colecione, organize e acompanhe suas figurinhas da Copa do Mundo.
            Marque as que você já tem e descubra quais ainda faltam!
          </p>
        </ion-card-content>
      </ion-card>

      <ion-list lines="full" class="ion-margin-top">
        <ion-item button router-link="/terms-of-use" detail>
          <ion-icon :icon="documentTextOutline" slot="start" color="primary" />
          <ion-label>Termos de Uso</ion-label>
        </ion-item>
        <ion-item button router-link="/privacy-policy" detail>
          <ion-icon :icon="shieldCheckmarkOutline" slot="start" color="primary" />
          <ion-label>Política de Privacidade</ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardContent, IonList, IonItem, IonLabel, IonIcon
} from '@ionic/vue';
import { footballOutline, documentTextOutline, shieldCheckmarkOutline } from 'ionicons/icons';

const version = '0.0.1';
</script>

<style scoped>
.about-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px 0 16px;
  gap: 8px;
}
.app-icon {
  font-size: 72px;
  color: var(--ion-color-primary);
}
.app-name {
  font-size: 24px;
  font-weight: 700;
  margin: 0;
  color: var(--ion-color-dark);
}
.app-version {
  font-size: 14px;
  color: var(--ion-color-medium);
  margin: 0;
}
.app-description {
  text-align: center;
  color: var(--ion-color-medium);
  line-height: 1.6;
}
</style>
