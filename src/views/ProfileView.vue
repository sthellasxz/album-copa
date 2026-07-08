<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Minha Conta</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="perfil-card">
        <ion-icon :icon="personCircleOutline" class="perfil-icon" />
        <h2>{{ usuario.nome || 'Usuário' }}</h2>
        <p>{{ usuario.email }}</p>
      </div>

      <ion-button expand="block" fill="outline" shape="round" router-link="/sobre">Sobre o aplicativo</ion-button>
      <ion-button expand="block" shape="round" color="danger" class="sair-button" @click="sair">Sair</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButton, onIonViewWillEnter } from '@ionic/vue';
import { personCircleOutline } from 'ionicons/icons';
import { reactive } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()
const usuario = reactive({ nome: '', email: '' })

function carregarUsuario() {
  const dados = localStorage.getItem('currentUser')
  if (dados) {
    const atual = JSON.parse(dados)
    usuario.nome = atual.nome
    usuario.email = atual.email
  }
}

function sair() {
  localStorage.removeItem('currentUser')
  router.replace('/login')
}

onIonViewWillEnter(carregarUsuario)
</script>

<style scoped>
.perfil-card {
  text-align: center;
  background: var(--ion-item-background);
  border-radius: 16px;
  padding: 28px 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  margin-bottom: 20px;
}

.perfil-icon {
  font-size: 56px;
  color: var(--ion-color-primary);
}

.perfil-card h2 {
  margin: 10px 0 2px;
}

.perfil-card p {
  color: #666;
  font-size: 13px;
  margin: 0;
}

.sair-button {
  margin-top: 12px;
}
</style>
