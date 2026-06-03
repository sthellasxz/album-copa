<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary" class="header-gradient">
        <ion-title class="ion-text-center">🏆 Álbum da Copa</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content class="ion-padding">
      <!-- Logo -->
      <div class="logo-container ion-text-center">
        <div class="trophy-icon">
          <ion-icon :icon="trophyOutline" size="large"></ion-icon>
        </div>
        <h1>Álbum da Copa</h1>
        <p class="subtitle">Colecione todas as figurinhas da Copa do Mundo!</p>
      </div>
      
      <!-- FORMULÁRIO DE LOGIN -->
      <div v-if="mode === 'login'" class="form-container">
        <div class="form-header">
          <h2>Entrar</h2>
          <p>Digite suas credenciais</p>
        </div>
        
        <ion-list lines="none" class="form-list">
          <ion-item class="input-item">
            <ion-icon :icon="mailOutline" slot="start" color="primary"></ion-icon>
            <ion-input v-model="loginEmail" type="email" placeholder="E-mail"></ion-input>
          </ion-item>
          
          <ion-item class="input-item">
            <ion-icon :icon="lockClosedOutline" slot="start" color="primary"></ion-icon>
            <ion-input v-model="loginPassword" type="password" placeholder="Senha"></ion-input>
          </ion-item>
        </ion-list>
        
        <ion-button expand="block" @click="doLogin" :disabled="!loginEmail || !loginPassword" class="login-btn">
          Entrar
        </ion-button>
        
        <div class="divider"><span>ou</span></div>
        
        <ion-button fill="clear" expand="block" @click="mode = 'register'" class="link-btn">
          Criar nova conta
        </ion-button>
        
        <ion-button fill="clear" size="small" expand="block" @click="mode = 'reset'" class="forgot-btn">
          Esqueci minha senha
        </ion-button>
      </div>
      
      <!-- FORMULÁRIO DE CADASTRO -->
      <div v-if="mode === 'register'" class="form-container">
        <div class="form-header">
          <h2>Criar Conta</h2>
          <p>Preencha seus dados para começar</p>
        </div>
        
        <ion-list lines="none" class="form-list">
          <ion-item class="input-item">
            <ion-icon :icon="personOutline" slot="start" color="primary"></ion-icon>
            <ion-input v-model="registerName" placeholder="Nome completo"></ion-input>
          </ion-item>
          
          <ion-item class="input-item">
            <ion-icon :icon="mailOutline" slot="start" color="primary"></ion-icon>
            <ion-input v-model="registerEmail" type="email" placeholder="E-mail"></ion-input>
          </ion-item>
          
          <ion-item class="input-item">
            <ion-icon :icon="lockClosedOutline" slot="start" color="primary"></ion-icon>
            <ion-input v-model="registerPassword" type="password" placeholder="Senha (mínimo 6 caracteres)"></ion-input>
          </ion-item>
        </ion-list>
        
        <div v-if="registerPassword && registerPassword.length < 6" class="password-hint">
          <ion-icon :icon="warningOutline" color="danger"></ion-icon>
          <span class="text-danger">A senha deve ter pelo menos 6 caracteres</span>
        </div>
        
        <ion-button expand="block" @click="doRegister" :disabled="!registerName || !registerEmail || !registerPassword || registerPassword.length < 6" class="register-btn">
          Cadastrar
        </ion-button>
        
        <ion-button fill="clear" expand="block" @click="mode = 'login'" class="back-btn">
          ← Voltar ao login
        </ion-button>
      </div>
      
      <!-- FORMULÁRIO DE RECUPERAÇÃO -->
      <div v-if="mode === 'reset'" class="form-container">
        <div class="form-header">
          <h2>Recuperar Senha</h2>
          <p>Digite seu e-mail para receber um link</p>
        </div>
        
        <ion-list lines="none" class="form-list">
          <ion-item class="input-item">
            <ion-icon :icon="mailOutline" slot="start" color="primary"></ion-icon>
            <ion-input v-model="resetEmail" type="email" placeholder="E-mail cadastrado"></ion-input>
          </ion-item>
        </ion-list>
        
        <ion-button expand="block" @click="doReset" :disabled="!resetEmail" class="reset-btn">
          Enviar e-mail de recuperação
        </ion-button>
        
        <ion-button fill="clear" expand="block" @click="mode = 'login'" class="back-btn">
          ← Voltar ao login
        </ion-button>
      </div>
      
      <!-- TOASTS - VERSÃO QUE FUNCIONA -->
      <ion-toast
        :is-open="showErrorToast"
        :message="errorMessage"
        duration="3000"
        @didDismiss="closeErrorToast"
      />
      
      <ion-toast
        :is-open="showSuccessToast"
        :message="successMessage"
        duration="3000"
        @didDismiss="closeSuccessToast"
      />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonInput, IonButton, IonIcon, IonToast
} from '@ionic/vue';
import { 
  trophyOutline, mailOutline, lockClosedOutline, 
  personOutline, warningOutline 
} from 'ionicons/icons';
import { useAuth } from '@/composables/useAuth';

const auth = useAuth();
const router = useRouter();
const mode = ref<'login' | 'register' | 'reset'>('login');

// Login
const loginEmail = ref('');
const loginPassword = ref('');

// Register
const registerName = ref('');
const registerEmail = ref('');
const registerPassword = ref('');

// Reset
const resetEmail = ref('');

// Toast control - CORREÇÃO PRINCIPAL
const showErrorToast = ref(false);
const showSuccessToast = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

// Observar mudanças no auth.error
watch(() => auth.error.value, (newError) => {
  if (newError) {
    errorMessage.value = newError;
    showErrorToast.value = true;
  }
});

// Observar mudanças no auth.success
watch(() => auth.success.value, (newSuccess) => {
  if (newSuccess) {
    successMessage.value = newSuccess;
    showSuccessToast.value = true;
  }
});

const closeErrorToast = () => {
  showErrorToast.value = false;
  auth.error.value = '';
};

const closeSuccessToast = () => {
  showSuccessToast.value = false;
  auth.success.value = '';
};

const doLogin = async () => {
  const success = auth.login(loginEmail.value, loginPassword.value);
  if (success) {
    await router.push('/home');
  }
};

const doRegister = async () => {
  const success = auth.register(registerName.value, registerEmail.value, registerPassword.value);
  if (success) {
    setTimeout(async () => {
      await router.push('/home');
    }, 1000);
  }
};

const doReset = () => {
  auth.resetPassword(resetEmail.value);
  setTimeout(() => {
    mode.value = 'login';
    resetEmail.value = '';
  }, 2000);
};
</script>

<style scoped>
.header-gradient {
  --background: linear-gradient(135deg, #2d5a2c, #1a3a19);
  --color: white;
}

.logo-container {
  margin: 30px 0 20px;
}

.trophy-icon {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #FFD700, #FFA500);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}

.trophy-icon ion-icon {
  font-size: 60px;
  color: white;
}

.logo-container h1 {
  font-size: 28px;
  font-weight: bold;
  margin: 0;
  background: linear-gradient(135deg, #2d5a2c, #1a3a19);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  color: #666;
  margin-top: 8px;
  font-size: 14px;
}

.form-container {
  max-width: 400px;
  margin: 0 auto;
}

.form-header {
  text-align: center;
  margin-bottom: 30px;
}

.form-header h2 {
  font-size: 24px;
  font-weight: bold;
  margin: 0;
  color: #333;
}

.form-header p {
  color: #999;
  margin-top: 5px;
  font-size: 14px;
}

.form-list {
  margin-bottom: 20px;
}

.input-item {
  --border-radius: 12px;
  --background: #f5f5f5;
  margin-bottom: 15px;
  --padding-start: 15px;
  --inner-padding-end: 15px;
  border-radius: 12px;
}

.login-btn, .register-btn, .reset-btn {
  --border-radius: 12px;
  --background: linear-gradient(135deg, #2d5a2c, #1a3a19);
  height: 50px;
  font-size: 16px;
  font-weight: bold;
  margin-top: 10px;
  margin-bottom: 20px;
}

.divider {
  text-align: center;
  margin: 25px 0;
  position: relative;
}

.divider::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 100%;
  height: 1px;
  background: #e0e0e0;
}

.divider span {
  background: white;
  padding: 0 15px;
  position: relative;
  z-index: 1;
  color: #999;
  font-size: 14px;
}

.link-btn, .back-btn {
  --color: #2d5a2c;
  font-size: 15px;
  font-weight: 500;
  margin: 5px 0;
}

.forgot-btn {
  --color: #999;
  font-size: 13px;
  margin-top: 15px;
}

.password-hint {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  background: #ffebee;
  border-radius: 10px;
  margin-bottom: 15px;
}

.text-danger {
  color: #e53935;
  font-size: 12px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.form-container {
  animation: fadeIn 0.5s ease-out;
}
</style>