<template>
  <ion-page>
    <ion-content class="ion-padding auth-content" :fullscreen="true">
      <div class="auth-wrapper">
        <div class="auth-card">
          <div class="auth-header">
            <ion-icon :icon="personAddOutline" class="auth-icon" />
            <h1>Criar conta</h1>
            <p>Comece a colecionar suas figurinhas</p>
          </div>

          <ion-item fill="outline" class="auth-item">
            <ion-label position="stacked">Nome</ion-label>
            <ion-input v-model="form.nome" required />
          </ion-item>
          <ion-note color="danger" v-if="errors.nome">{{ errors.nome }}</ion-note>

          <ion-item fill="outline" class="auth-item">
            <ion-label position="stacked">Email</ion-label>
            <ion-input type="email" v-model="form.email" required />
          </ion-item>
          <ion-note color="danger" v-if="errors.email">{{ errors.email }}</ion-note>

          <ion-item fill="outline" class="auth-item">
            <ion-label position="stacked">Senha</ion-label>
            <ion-input type="password" v-model="form.senha" required />
          </ion-item>
          <ion-note color="danger" v-if="errors.senha">{{ errors.senha }}</ion-note>

          <ion-item fill="outline" class="auth-item">
            <ion-label position="stacked">Confirmar senha</ion-label>
            <ion-input type="password" v-model="form.confirmarSenha" required />
          </ion-item>
          <ion-note color="danger" v-if="errors.confirmarSenha">{{ errors.confirmarSenha }}</ion-note>

          <ion-button expand="block" shape="round" class="auth-button" @click="cadastrar">Cadastrar</ion-button>
          <ion-button router-link="/login" fill="clear" expand="block">Já tem conta? Entrar</ion-button>
        </div>
      </div>

      <ion-toast :is-open="toast.show" :message="toast.message" duration="2000" @ionDismiss="toast.show = false" />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonItem, IonLabel, IonInput, IonButton, IonIcon, IonToast, IonNote } from '@ionic/vue';
import { personAddOutline } from 'ionicons/icons';
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import { addUsuario, findusuarioByEmail } from '@/services/database';

const router = useRouter()

const form = reactive({ nome: '', email: '', senha: '', confirmarSenha: '' })
const toast = reactive({ show: false, message: '' })
const errors = reactive({ nome: '', email: '', senha: '', confirmarSenha: '' })

function clearErrors() {
    errors.nome = ''
    errors.email = ''
    errors.senha = ''
    errors.confirmarSenha = ''
}

async function cadastrar() {
    clearErrors()
    let valido = true

    if (!form.nome) {
        errors.nome = 'Nome é obrigatorio'
        valido = false
    }
    if (!form.email) {
        errors.email = 'Email é obrigatorio'
        valido = false
    }
    if (form.senha.length < 6) {
        errors.senha = 'A senha deve ter no minimo 6 caracteres'
        valido = false
    }
    if (form.confirmarSenha !== form.senha) {
        errors.confirmarSenha = 'As senhas nao conferem'
        valido = false
    }

    if (!valido) {
        toast.show = true
        toast.message = 'verifique os campos do formulario'
        return
    }

    try {
        const existente = await findusuarioByEmail(form.email)
        if (existente.length > 0) {
            errors.email = 'Este email ja esta cadastrado'
            toast.show = true
            toast.message = 'este email ja esta cadastrado'
            return
        }

        await addUsuario(form.nome, form.email, form.senha)

        toast.show = true
        toast.message = 'cadastro realizado com sucesso'
        router.push('/login')
    } catch (erro: any) {
        console.error('Erro ao cadastrar usuario', erro)
        toast.show = true
        toast.message = 'Erro no banco: ' + (erro?.message || erro)
    }
}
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

.auth-item {
  margin-bottom: 16px;
  --border-radius: 10px;
  --border-color: #cfd8d3;
  --border-width: 1.5px;
  --padding-start: 14px;
  --padding-end: 14px;
  --highlight-color-focused: var(--ion-color-primary);
}

.auth-item ion-label {
  font-size: 12px;
  letter-spacing: 0.2px;
  color: #6b7a72;
}

.auth-item ion-input {
  font-size: 15px;
  --padding-top: 10px;
  --padding-bottom: 10px;
}

.auth-card ion-note {
  display: block;
  margin: -10px 4px 10px;
  font-size: 12px;
}

.auth-button {
  margin-top: 8px;
}
</style>
