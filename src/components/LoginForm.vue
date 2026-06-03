<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Login</ion-card-title>
    </ion-card-header>
    <ion-card-content>
      <ion-item>
        <ion-label position="floating">E-mail</ion-label>
        <ion-input v-model="email" type="email" required></ion-input>
      </ion-item>
      <ion-item>
        <ion-label position="floating">Senha</ion-label>
        <ion-input v-model="password" type="password" required></ion-input>
      </ion-item>
      <ion-button expand="full" @click="handleLogin" :disabled="!email || !password">
        Entrar
      </ion-button>
      <ion-button fill="clear" expand="full" @click="$emit('goToRegister')">
        Criar conta
      </ion-button>
      <ion-button fill="clear" expand="full" @click="$emit('goToReset')">
        Esqueci minha senha
      </ion-button>
      <ion-toast :is-open="!!error" :message="error" duration="3000" @didDismiss="error = ''" />
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonToast } from '@ionic/vue';

const emit = defineEmits(['login', 'goToRegister', 'goToReset']);
const email = ref('');
const password = ref('');
const error = ref('');

const handleLogin = () => {
  if (!email.value || !password.value) {
    error.value = 'Preencha todos os campos';
    return;
  }
  emit('login', email.value, password.value);
};
</script>