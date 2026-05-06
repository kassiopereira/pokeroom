# 🎮 Pokeroom - Portfólio Interativo

![Versão](https://img.shields.io/badge/versão-0.1-blue) ![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)

Bem-vindo ao **Pokeroom**, um aplicativo web interativo que combina tecnologias modernas como Angular, Express.js e Socket.io para criar uma experiência imersiva com Pokémon.

> ⚠️ **Versão Inicial (0.1)** - Este projeto está em fase inicial de desenvolvimento. Novas funcionalidades e melhorias serão adicionadas continuamente. Fique atento às atualizações!

## 📋 Sobre o Projeto

O Pokeroom é um portfólio interativo que demonstra habilidades em desenvolvimento full-stack, utilizando uma arquitetura moderna com comunicação em tempo real. O projeto apresenta um mapa interativo com personagens, integração com a API de Pokémon e recursos de multiplayer via WebSockets.

## ✨ Funcionalidades

- 🗺️ **Mapa Interativo** - Navegação em um mapa dinâmico
- 👥 **Multiplayer em Tempo Real** - Comunicação via Socket.io
- 🐉 **Sistema de Pokémon** - Integração com dados de Pokémon
- 👤 **Sistema de Jogadores** - Gerenciamento de perfil do usuário
- 🎨 **UI Responsiva** - Design moderno com Tailwind CSS
- ⚡ **Gerenciamento de Estado** - NgRx Signals para estado previsível

## 🛠️ Tecnologias Utilizadas

### Frontend
- **Angular 21** - Framework principal
- **TypeScript** - Linguagem de programação
- **Tailwind CSS** - Estilização
- **NgRx Signals** - Gerenciamento de estado
- **RxJS** - Programação reativa

### Backend
- **Express.js** - Framework web
- **Socket.io** - Comunicação em tempo real
- **Node.js** - Runtime JavaScript

### Ferramentas
- **Angular CLI** - CLI do Angular
- **npm** - Gerenciador de pacotes
- **Concurrently** - Execução de múltiplos scripts

## 📦 Pré-requisitos

Antes de começar, certifique-se de que você possui:

- **Node.js** v18+ instalado ([Download](https://nodejs.org/))
- **npm** v11+ (geralmente incluído com Node.js)
- Um editor de código (VS Code recomendado)

## 🚀 Como Rodar o Projeto

### 1. Clonar o Repositório

```bash
git clone https://github.com/kassiopereira/pokeroom.git
cd pokeroom
```

### 2. Instalar Dependências

```bash
npm install
```

### 3. Rodar em Desenvolvimento

Para rodar tanto o servidor backend quanto o frontend Angular simultaneamente:

```bash
npm run dev
```

Isso executará:
- **Backend**: Express server na porta `3000` (ou outra configurada)
- **Frontend**: Angular Dev Server na porta `4200`

Abra seu navegador e acesse: **http://localhost:4200**

### 4. Alternativas de Execução

Se preferir rodar backend e frontend separadamente:

**Terminal 1 - Backend (Socket.io + Express):**
```bash
npm run server
```

**Terminal 2 - Frontend (Angular):**
```bash
npm start
```

## 📁 Estrutura do Projeto

```
pokeroom/
├── server/                          # Backend (Express + Socket.io)
│   ├── server.ts                   # Arquivo principal do servidor
│   └── sockets/
│       └── socket.ts               # Configuração de WebSockets
│
├── src/                             # Frontend (Angular)
│   ├── app/
│   │   ├── features/
│   │   │   └── map/               # Feature de mapa
│   │   ├── services/              # Serviços compartilhados
│   │   ├── models/                # Modelos de dados
│   │   └── app.routes.ts          # Configuração de rotas
│   │
│   ├── main.ts                    # Ponto de entrada
│   └── styles.scss                # Estilos globais
│
├── public/                          # Arquivos estáticos
├── angular.json                    # Configuração do Angular
├── tsconfig.json                   # Configuração do TypeScript
└── package.json                    # Dependências do projeto
```

## 🔧 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Executa backend e frontend simultaneamente |
| `npm start` | Inicia o Angular Dev Server |
| `npm run server` | Inicia o servidor Express |
| `npm run build` | Build para produção |
| `npm run watch` | Build em modo watch |
| `npm test` | Executa testes unitários |

## 💻 Desenvolvimento

### Estrutura de Componentes Angular

O projeto utiliza a nova arquitetura standalone do Angular com componentes baseados em sinais:

- **Components**: Componentes standalone reutilizáveis
- **Services**: Lógica de negócio compartilhada
- **Store**: Gerenciamento de estado com NgRx Signals
- **Models**: Interfaces e tipos TypeScript

### Estilos

O projeto utiliza **Tailwind CSS** para estilização. Cada componente pode ter seu arquivo `.scss` para estilos específicos, mas o Tailwind é a base para utility classes.

## 📱 Funcionalidades Principais

### Map Feature
- Navegação interativa no mapa
- Sincronização em tempo real entre usuários
- Detecção de localização de pokémons

### Pokemon Service
- Gerenciamento de dados de pokémons
- Busca e filtragem
- Armazenamento local

### Modal Service
- Sistema de modais reutilizáveis
- Suporte a diferentes tipos de conteúdo

## 🚧 Roadmap e Melhorias Futuras

O projeto está em constante evolução. Aqui estão as melhorias planejadas para as próximas versões:

### v0.2 (Em Breve)
- [ ] Autenticação e sistema de usuários
- [ ] Persistência de dados com banco de dados
- [ ] Melhorias na interface do mapa
- [ ] Sistema de chat em tempo real

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Melhorar a documentação
- Enviar pull requests

## 📝 Licença

Este projeto é parte de um portfólio pessoal. Todos os direitos reservados.

## 📧 Contato

Para dúvidas ou sugestões sobre o projeto, entre em contato através dos canais disponíveis no portfólio.

---

