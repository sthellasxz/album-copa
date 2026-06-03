<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Recuperar Senha</ion-card-title>
    </ion-card-header>
    <ion-card-content>
      <ion-text color="medium" class="ion-text-center">
        <p>Digite seu e-mail para receber um link de redefinição</p>
          <ion-input v-model="email" type="email" required></ion-input>
      </ion-text>
      <ion-button expand="full" @click="handleReset" :disabled="!email">
        Enviar e-mail de recuperação
      </ion-button>
      <ion-button fill="clear" expand="full" @click="$emit('goToLogin')">
        Voltar ao login
      </ion-button>
      <ion-toast :is-open="!!success" :message="success" duration="3000" @didDismiss="success = ''" />
      <ion-toast :is-open="!!error" :message="error" duration="3000" @didDismiss="error = ''" />
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonInput, IonButton, IonText, IonToast } from '@ionic/vue';

const emit = defineEmits(['reset', 'goToLogin']);
const email = ref('')
const success = ref('');
const error = ref('');

const handleReset = () => {
  if (!email.value) {
    error.value = 'Preencha o e-mail';
    return;
  }
  success.value = `✅ E-mail de recuperação enviado para ${email.value}`;
  emit('reset', email.value);
  setTimeout(() => {
    emit('goToLogin');
  }, 2000);
};
</script>