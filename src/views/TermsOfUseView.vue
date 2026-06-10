<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button default-href="/about" text="Voltar" />
        </ion-buttons>
        <ion-title>Termos de Uso</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <p class="updated-at">Última atualização: 10 de junho de 2026</p>

      <section>
        <h2>1. Aceitação dos Termos</h2>
        <p>
          Ao utilizar o aplicativo <strong>Álbum Copa</strong>, você concorda com estes Termos de Uso.
          Caso não concorde com alguma das condições aqui descritas, pedimos que não utilize o aplicativo.
        </p>
      </section>

      <section>
        <h2>2. Descrição do Serviço</h2>
        <p>
          O Álbum Copa é um aplicativo gratuito para colecionadores de figurinhas digitais da Copa do Mundo.
          Permite registrar, organizar e acompanhar sua coleção de figurinhas de jogadores.
        </p>
      </section>

      <section>
        <h2>3. Uso Permitido</h2>
        <p>Você pode utilizar o aplicativo para:</p>
        <ul>
          <li>Registrar e gerenciar sua coleção pessoal de figurinhas.</li>
          <li>Acompanhar seu progresso de coleção.</li>
          <li>Visualizar estatísticas da sua coleção.</li>
        </ul>
      </section>

      <section>
        <h2>4. Uso Proibido</h2>
        <p>É proibido:</p>
        <ul>
          <li>Utilizar o aplicativo para fins ilegais ou prejudiciais a terceiros.</li>
          <li>Tentar acessar dados de outros usuários sem autorização.</li>
          <li>Reproduzir, distribuir ou modificar o aplicativo sem permissão expressa.</li>
        </ul>
      </section>

      <section>
        <h2>5. Conta do Usuário</h2>
        <p>
          Você é responsável pela confidencialidade de suas credenciais de acesso e por todas as atividades
          realizadas com a sua conta. Em caso de uso não autorizado, entre em contato conosco imediatamente.
        </p>
      </section>

      <section>
        <h2>6. Propriedade Intelectual</h2>
        <p>
          Todo o conteúdo do aplicativo, incluindo layout, ícones e código, é de propriedade dos
          desenvolvedores do Álbum Copa e está protegido pelas leis de direitos autorais.
        </p>
      </section>

      <section>
        <h2>7. Isenção de Responsabilidade</h2>
        <p>
          O aplicativo é fornecido "como está". Não nos responsabilizamos por eventuais perdas de dados,
          interrupções no serviço ou danos decorrentes do uso do aplicativo.
        </p>
      </section>

      <section>
        <h2>8. Alterações nos Termos</h2>
        <p>
          Podemos atualizar estes Termos de Uso a qualquer momento. Notificaremos os usuários sobre
          mudanças significativas por meio do próprio aplicativo. O uso continuado após as alterações
          implica na aceitação dos novos termos.
        </p>
      </section>

      <section>
        <h2>9. Contato</h2>
        <p>
          Em caso de dúvidas sobre estes termos, entre em contato pelo e-mail:
          <strong>contato@albumcopa.com.br</strong>
        </p>
      </section>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton } from '@ionic/vue';
</script>

<style scoped>
.updated-at {
  font-size: 13px;
  color: var(--ion-color-medium);
  margin-bottom: 24px;
}
section {
  margin-bottom: 24px;
}
h2 {
  font-size: 16px;
  font-weight: 700;
  color: var(--ion-color-dark);
  margin-bottom: 8px;
}
p, li {
  font-size: 14px;
  color: var(--ion-color-medium-shade);
  line-height: 1.7;
}
ul {
  padding-left: 20px;
}
li {
  margin-bottom: 4px;
}
</style>
