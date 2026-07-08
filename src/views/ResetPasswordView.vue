<template>
  <ion-page>
    <ion-content class="ion-padding auth-content" :fullscreen="true">
      <div class="auth-wrapper">
        <div class="auth-card">
          <div class="auth-header">
            <ion-icon :icon="lockOpenOutline" class="auth-icon" />
            <h1>Recuperar senha</h1>
            <p>Informe seu email para receber o link de redefinição</p>
          </div>

          <ResetPasswordForm />

          <ion-button router-link="/login" fill="clear" expand="block">Voltar para o login</ion-button>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonButton, IonIcon } from '@ionic/vue';
import { lockOpenOutline } from 'ionicons/icons';
import ResetPasswordForm from '@/components/ResetPasswordForm.vue';
</script>

<style scoped>
.auth-wrapper {
  min-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 0;
}

.auth-card {
  width: 100%;
  max-width: 360px;
  background: var(--ion-item-background);
  border-radius: 16px;
  padding: 28px 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.auth-header {
  text-align: center;
  margin-bottom: 20px;
}

.auth-icon {
  font-size: 42px;
  color: var(--ion-color-primary);
}

.auth-header h1 {
  font-size: 20px;
  margin: 8px 0 4px;
  color: var(--ion-color-primary);
}

.auth-header p {
  font-size: 13px;
  color: #666;
  margin: 0;
}
</style>
