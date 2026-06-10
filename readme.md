# 🏆 Álbum de Figurinhas da Copa do Mundo

## 📋 Informações do Aluno

| Campo | Informação |
|-------|-------------|
| **Sthella Miers Da Silva** |


---

## 📱 Sobre o Projeto

Este é um aplicativo mobile desenvolvido com **Ionic Framework + Vue 3 + TypeScript** que simula um álbum digital de figurinhas da Copa do Mundo. O aplicativo permite que os usuários colecione figurinhas dos jogadores, acompanhe seu progresso e gerencie sua coleção de forma interativa.

---

## 🎯 Funcionalidades

### 🔐 Autenticação
- Login com e-mail e senha
- Cadastro de novos usuários com validação de campos
- Validação de senha fraca (mínimo 6 caracteres)
- Recuperação de senha simulada por e-mail
- Feedback visual com toasts (mensagens de sucesso/erro)

### 📸 Álbum de Figurinhas
- Visualização de todas as figurinhas disponíveis
- Cada figurinha contém: foto, nome do jogador, seleção e grupo
- Status: coletada ou não coletada
- Tag de raridade: ⬜ Comum, 🔵 Rara, ✨ Brilhante
- Resumo do álbum mostrando progresso (total/coletadas/pendentes)
- Barra de progresso percentual

### 📚 Minha Coleção
- Visualização exclusiva das figurinhas já coletadas
- Design em grid para melhor visualização

### 📊 Estatísticas
- Progresso geral do álbum
- Estatísticas por seleção
- Sistema de conquistas (medalhas por progresso)

### 👤 Perfil do Usuário
- Informações do usuário logado
- Estatísticas pessoais do álbum

### 🔍 Pesquisa e Filtros
- Pesquisa por nome do jogador
- Pesquisa por nome da seleção
- Filtro: Todas / Coletadas / Pendentes

### ℹ️ Sobre o Aplicativo
- Versão do aplicativo
- Link para Termos de Uso (tela interna)
- Link para Política de Privacidade (tela interna)

### 🧭 Navegação
- Menu de abas (tabs) para navegação entre telas
- Navegação fluida e intuitiva

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Finalidade |
|------------|--------|-------------|
| **Ionic Framework** | v7 | Framework para apps mobile |
| **Vue 3** | v3 | Framework progressivo para UI |
| **TypeScript** | v5 | Tipagem estática |
| **Vue Router** | v4 | Gerenciamento de rotas |
| **Ionic Icons** | v7 | Ícones do aplicativo |

---

## 📁 Estrutura do Projeto
album-copa/
├── src/
│ ├── components/ # Componentes reutilizáveis
│ │ ├── LoginForm.vue
│ │ ├── RegisterForm.vue
│ │ ├── ResetPasswordForm.vue
│ │ ├── StickerCard.vue
│ │ └── StickerList.vue
│ ├── composables/ # Lógica de negócio
│ │ ├── useAuth.ts # Autenticação
│ │ └── useAlbum.ts # Gerenciamento do álbum
│ ├── views/ # Telas do aplicativo
│ │ ├── LoginView.vue
│ │ ├── HomeView.vue
│ │ ├── ProfileView.vue
│ │ ├── MyCollectionView.vue
│ │ ├── StatisticsView.vue
│ │ ├── AboutView.vue
│ │ ├── TermsOfUseView.vue
│ │ └── PrivacyPolicyView.vue
│ ├── types/ # Interfaces TypeScript
│ │ ├── user.ts
│ │ └── sticker.ts
│ ├── data/ # Dados mockados
│ │ └── mockData.ts
│ ├── router/ # Configuração de rotas
│ │ └── index.ts
│ ├── App.vue # Componente principal
│ └── main.ts # Ponto de entrada
├── public/ # Arquivos estáticos
├── index.html # HTML principal
├── package.json # Dependências
└── README.md # Documentação


---

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn
- Ionic CLI

### Passos para execução

```bash
# 1. Instalar o Ionic CLI globalmente
npm install -g @ionic/cli

# 2. Clonar o repositório
git clone [URL_DO_SEU_REPOSITORIO]
cd album-copa

# 3. Instalar as dependências
npm install

# 4. Executar o projeto
ionic serve