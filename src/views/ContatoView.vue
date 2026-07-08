<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Cadastrar Contato</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="form-card">
        <ion-item fill="outline" class="form-item">
          <ion-label position="stacked">Nome</ion-label>
          <ion-input v-model="form.nome" required/>
        </ion-item>
        <ion-note color="danger" v-if="errors.nome">{{ errors.nome }}</ion-note>

        <ion-item fill="outline" class="form-item">
          <ion-label position="stacked">Email</ion-label>
          <ion-input type="email" v-model="form.email" required />
        </ion-item>
        <ion-note color="danger" v-if="errors.email">{{ errors.email }}</ion-note>

        <ion-item fill="outline" class="form-item">
          <ion-label position="stacked">Telefone</ion-label>
          <ion-input type="tel" v-model="form.telefone" required />
        </ion-item>

        <ion-button expand="block" shape="round" class="form-button" type="button" @click="salvarContato">Salvar</ion-button>
      </div>

      <ion-toast :is-open="toast.show" :message="toast.message" duration="2000" @ionDismiss="toast.show = false" />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonButton, IonToast, IonNote } from '@ionic/vue';
import { reactive } from 'vue';
import { addContato } from '@/services/database';


const form = reactive({nome: '', email: '', telefone: ''}
)
const toast = reactive({show: false, message: ''})
const errors = reactive({nome: '', email: ''})




function clearErrors() {
    errors.nome = ''
    errors.email = ''


}

async function salvarContato() {
    clearErrors()

    if (!form.nome || !form.email) {
        if (!form.nome) {
            errors.nome = "nome é obrigatorio "
        }

    if (!form.email) {
        errors.email = 'Email e obrigatorio'
    }
        toast.show = true
        toast.message = 'preencha os campos obrigatorios '
    return
    }

    await addContato(form.nome, form.email, form.telefone)

    form.nome = ''
    form.email = ''
    form.telefone = ''
    toast.show = true
    toast.message = 'contato salvo com sucesso'
    window.dispatchEvent( new CustomEvent('contato-salvo'))
}
</script>

<style scoped>
.form-card {
  background: var(--ion-item-background);
  border-radius: 16px;
  padding: 20px 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}

.form-item {
  margin-bottom: 16px;
  --border-radius: 10px;
  --border-color: #cfd8d3;
  --border-width: 1.5px;
  --padding-start: 14px;
  --padding-end: 14px;
  --highlight-color-focused: var(--ion-color-primary);
}

.form-item ion-label {
  font-size: 12px;
  letter-spacing: 0.2px;
  color: #6b7a72;
}

.form-item ion-input {
  font-size: 15px;
  --padding-top: 10px;
  --padding-bottom: 10px;
}

.form-card ion-note {
  display: block;
  margin: -10px 4px 10px;
  font-size: 12px;
}

.form-button {
  margin-top: 16px;
}
</style>
