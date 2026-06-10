<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button default-href="/about" text="Voltar" />
        </ion-buttons>
        <ion-title>Política de Privacidade</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <p class="updated-at">Última atualização: 10 de junho de 2026</p>

      <section>
        <h2>1. Introdução</h2>
        <p>
          O <strong>Álbum Copa</strong> respeita sua privacidade. Esta Política descreve quais dados
          coletamos, como os utilizamos e quais são seus direitos em relação a essas informações.
        </p>
      </section>

      <section>
        <h2>2. Dados Coletados</h2>
        <p>Coletamos apenas os dados necessários para o funcionamento do aplicativo:</p>
        <ul>
          <li><strong>Dados de conta:</strong> nome de usuário e e-mail fornecidos no cadastro.</li>
          <li><strong>Dados de coleção:</strong> figurinhas marcadas como coletadas ou pendentes.</li>
          <li><strong>Dados de uso:</strong> informações sobre como você utiliza o aplicativo, de forma anônima.</li>
        </ul>
      </section>

      <section>
        <h2>3. Como Usamos os Dados</h2>
        <p>Os dados coletados são utilizados para:</p>
        <ul>
          <li>Manter sua conta e salvar sua coleção entre sessões.</li>
          <li>Melhorar a experiência de uso do aplicativo.</li>
          <li>Enviar comunicações relevantes, caso você opte por recebê-las.</li>
        </ul>
      </section>

      <section>
        <h2>4. Armazenamento dos Dados</h2>
        <p>
          Seus dados são armazenados localmente no seu dispositivo. Não compartilhamos suas
          informações pessoais com terceiros sem o seu consentimento, exceto quando exigido por lei.
        </p>
      </section>

      <section>
        <h2>5. Cookies e Tecnologias Similares</h2>
        <p>
          Utilizamos o armazenamento local (<em>localStorage</em>) do dispositivo para manter sua
          sessão ativa e salvar as preferências do aplicativo. Nenhum cookie de rastreamento externo
          é utilizado.
        </p>
      </section>

      <section>
        <h2>6. Seus Direitos</h2>
        <p>Você tem o direito de:</p>
        <ul>
          <li>Acessar os dados que temos sobre você.</li>
          <li>Solicitar a correção de dados incorretos.</li>
          <li>Solicitar a exclusão da sua conta e de todos os seus dados.</li>
          <li>Revogar consentimentos dados anteriormente.</li>
        </ul>
        <p>Para exercer qualquer um desses direitos, entre em contato conosco.</p>
      </section>

      <section>
        <h2>7. Segurança</h2>
        <p>
          Adotamos medidas técnicas adequadas para proteger seus dados contra acesso não autorizado,
          alteração, divulgação ou destruição. Apesar disso, nenhum sistema é 100% seguro.
        </p>
      </section>

      <section>
        <h2>8. Menores de Idade</h2>
        <p>
          O aplicativo não é direcionado a menores de 13 anos. Não coletamos intencionalmente
          dados de crianças. Se você identificar que uma criança nos forneceu dados, entre em contato
          para que possamos removê-los.
        </p>
      </section>

      <section>
        <h2>9. Alterações nesta Política</h2>
        <p>
          Podemos atualizar esta Política de Privacidade periodicamente. Informaremos sobre mudanças
          relevantes por meio do aplicativo. O uso continuado após as alterações indica sua aceitação.
        </p>
      </section>

      <section>
        <h2>10. Contato</h2>
        <p>
          Para dúvidas ou solicitações relacionadas à sua privacidade, entre em contato pelo e-mail:
          <strong>privacidade@albumcopa.com.br</strong>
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
