<template>
  <div v-if="!enviado">
    <ion-item fill="outline" class="reset-item">
      <ion-label position="stacked">Email cadastrado</ion-label>
      <ion-input type="email" v-model="email" required />
    </ion-item>
    <ion-note color="danger" v-if="erro">{{ erro }}</ion-note>

    <ion-button expand="block" shape="round" class="reset-button" @click="enviar">Enviar link de redefinição</ion-button>
  </div>

  <div v-else class="confirmacao">
    <ion-icon :icon="checkmarkCircleOutline" class="confirmacao-icon" />
    <h2>Email enviado</h2>
    <p>Se <strong>{{ email }}</strong> estiver cadastrado, enviamos um link de redefinição de senha (simulado).</p>
  </div>
</template>

<script setup lang="ts">
import { IonItem, IonLabel, IonInput, IonButton, IonIcon, IonNote } from '@ionic/vue';
import { checkmarkCircleOutline } from 'ionicons/icons';
import { ref } from 'vue';
import { findusuarioByEmail } from '@/services/database';

const email = ref('')
const erro = ref('')
const enviado = ref(false)

async function enviar() {
  erro.value = ''

  if (!email.value) {
    erro.value = 'Informe o email cadastrado'
    return
  }

  const usuario = await findusuarioByEmail(email.value)
  if (usuario.length === 0) {
    erro.value = 'Nenhuma conta encontrada com esse email'
    return
  }

  enviado.value = true
}
</script>

<style scoped>
.reset-item {
  margin-bottom: 12px;
  --border-radius: 10px;
  --border-color: #cfd8d3;
}

.reset-button {
  margin-top: 4px;
}

.confirmacao {
  text-align: center;
  padding: 24px 8px;
}

.confirmacao-icon {
  font-size: 46px;
  color: var(--ion-color-primary);
}

.confirmacao h2 {
  margin: 10px 0 6px;
}

.confirmacao p {
  font-size: 13px;
  color: #666;
}
</style>
