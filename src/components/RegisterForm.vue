<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Cadastro</ion-card-title>
    </ion-card-header>
    <ion-card-content>
      <ion-item>
        <ion-label position="floating">Nome completo</ion-label>
        <ion-input v-model="name" required></ion-input>
      </ion-item>
      <ion-item>
        <ion-label position="floating">E-mail</ion-label>
        <ion-input v-model="email" type="email" required></ion-input>
      </ion-item>
      <ion-item>
        <ion-label position="floating">Senha</ion-label>
        <ion-input v-model="password" type="password" required></ion-input>
      </ion-item>
      <ion-text color="danger" v-if="password && password.length < 6">
        <small>A senha deve ter pelo menos 6 caracteres</small>
      </ion-text>
      <ion-button expand="full" @click="handleRegister" :disabled="!name || !email || !password || password.length < 6">
        Cadastrar
      </ion-button>
      <ion-button fill="clear" expand="full" @click="$emit('goToLogin')">
        Voltar ao login
      </ion-button>
      <ion-toast :is-open="!!error" :message="error" duration="3000" @didDismiss="error = ''" />
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonText, IonToast } from '@ionic/vue';

const emit = defineEmits(['register', 'goToLogin']);
const name = ref('');
const email = ref('');
const password = ref('');
const error = ref('');

const handleRegister = () => {
  if (!name.value || !email.value || !password.value) {
    error.value = 'Preencha todos os campos';
    return;
  }
  if (password.value.length < 6) {
    error.value = 'Senha muito fraca. Use pelo menos 6 caracteres';
    return;
  }
  emit('register', name.value, email.value, password.value);
};
</script>