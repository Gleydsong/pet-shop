# 🐾 Mundo Pet - Sistema de Agendamento

> Projeto desenvolvido como parte do **Curso JavaScript** da **RocketSeat**, representando a finalização e consolidação dos conhecimentos adquiridos sobre JavaScript moderno e desenvolvimento web.

Sistema completo de agendamento para petshop desenvolvido com **JavaScript Vanilla (ES6+)**, demonstrando conceitos avançados de programação, modularização, consumo de APIs e manipulação de dados.

---

## 📚 Sobre o Projeto

Este projeto foi desenvolvido com o objetivo de **estudar e aprimorar** os conhecimentos em JavaScript, aplicando conceitos fundamentais e avançados da linguagem em um contexto real de aplicação. É um projeto educacional que faz parte do curso da RocketSeat, servindo como projeto final do módulo de JavaScript.

### 🎯 Objetivos de Aprendizado

- **JavaScript Moderno (ES6+)**: Uso de recursos modernos da linguagem
- **Modularização**: Organização de código em módulos ES6
- **Async/Await**: Trabalho com operações assíncronas
- **API REST**: Consumo de APIs usando Fetch API
- **Manipulação de DOM**: Interação dinâmica com elementos HTML
- **Validação e Formulários**: Validação de dados e máscaras de input
- **Build Tools**: Configuração e uso de Webpack e Babel
- **Tratamento de Erros**: Gerenciamento de erros e feedback ao usuário

---

## ✨ Funcionalidades

- ✅ **CRUD Completo**: Criar, visualizar e remover agendamentos
- ✅ **Filtro por Data**: Visualizar agendamentos de datas específicas
- ✅ **Organização por Períodos**: Agendamentos agrupados por Manhã, Tarde e Noite
- ✅ **Validação Completa**: Validação de todos os campos do formulário
- ✅ **Máscara de Telefone**: Formatação automática (00) 0 0000-0000
- ✅ **Prevenção de Duplicatas**: Impede agendamentos no mesmo horário
- ✅ **Notificações Toast**: Feedback visual para ações do usuário
- ✅ **Design Responsivo**: Interface adaptável para mobile e desktop
- ✅ **Persistência de Dados**: Armazenamento via JSON Server (API REST)

---

## 🛠️ Tecnologias Utilizadas

### Core
- **HTML5**: Estrutura semântica
- **CSS3**: Estilização com variáveis CSS, Flexbox e Media Queries
- **JavaScript ES6+**: Linguagem principal com recursos modernos

### Bibliotecas e Ferramentas
- **Day.js**: Manipulação e formatação de datas
- **JSON Server**: API REST simulada para persistência de dados
- **Webpack**: Bundler e build tool
- **Babel**: Transpilador para compatibilidade de navegadores
- **Webpack Dev Server**: Servidor de desenvolvimento com hot reload

### Conceitos JavaScript Aplicados
- ✅ ES6 Modules (import/export)
- ✅ Async/Await e Promises
- ✅ Arrow Functions
- ✅ Template Literals
- ✅ Destructuring Assignment
- ✅ Spread Operator
- ✅ Event Handling
- ✅ Fetch API
- ✅ Custom Events
- ✅ Manipulação de DOM
- ✅ Validação de Formulários
- ✅ Tratamento de Erros

---

## 📁 Estrutura do Projeto

```
pet-shop/
├── src/                          # Código fonte principal
│   ├── index.js                  # Entry point da aplicação
│   ├── js/
│   │   ├── app.js               # Módulo principal (renderização e lógica)
│   │   ├── modal.js             # Controle do modal e validação
│   │   └── api.js               # Serviço de comunicação com API
│   └── utils/
│       └── dateHelper.js        # Utilitários de manipulação de datas
├── public/
│   └── index.html               # Template HTML
├── css/
│   ├── styles.css               # Estilos globais
│   └── components.css           # Componentes reutilizáveis
├── assets/
│   └── icons/                   # Ícones SVG
├── dist/                        # Build de produção (gerado automaticamente)
├── db.json                      # Banco de dados JSON Server
├── webpack.config.js            # Configuração do Webpack
├── babel.config.js              # Configuração do Babel
└── package.json                 # Dependências e scripts
```

---

## 🚀 Como Executar

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório ou baixe os arquivos do projeto
2. Instale as dependências:

```bash
npm install
```

### Executando o Projeto

O projeto utiliza dois servidores simultaneamente:
- **Webpack Dev Server** (porta 3333): Servidor de desenvolvimento
- **JSON Server** (porta 3000): API REST para dados

#### Opção 1: Executar tudo de uma vez (Recomendado)

```bash
npm run dev:all
```

Este comando inicia ambos os servidores simultaneamente.

#### Opção 2: Executar separadamente

Terminal 1 - Build e servidor de desenvolvimento:
```bash
npm run dev
```

Terminal 2 - JSON Server (API):
```bash
npm run server
```

Depois, acesse: `http://localhost:3333`

### Scripts Disponíveis

- `npm run dev` - Compila o código em modo desenvolvimento com watch
- `npm run build` - Compila o código para produção
- `npm run start` - Inicia o Webpack Dev Server
- `npm run server` - Inicia o JSON Server na porta 3000
- `npm run dev:all` - Executa build e servidor simultaneamente

---

## 📖 Como Usar

1. **Criar Agendamento**:
   - Clique em "NOVO AGENDAMENTO"
   - Preencha todos os campos:
     - Nome do tutor
     - Nome do pet
     - Telefone (formatação automática)
     - Descrição do serviço
     - Data
     - Hora (entre 09:00 e 21:00)
   - Clique em "AGENDAR"

2. **Visualizar Agendamentos**:
   - Use o seletor de data para filtrar agendamentos
   - Os agendamentos são organizados por período:
     - **Manhã**: 09:00 - 12:59
     - **Tarde**: 13:00 - 17:59
     - **Noite**: 18:00 - 20:59

3. **Remover Agendamento**:
   - Clique em "Remover agendamento" no card do agendamento
   - Confirme a exclusão

---

## 🎓 Conceitos Aprendidos e Aplicados

### JavaScript Moderno
- Uso de **ES6 Modules** para organização modular do código
- **Async/Await** para operações assíncronas com API
- **Arrow Functions** e **Template Literals** para código mais limpo
- **Destructuring** e **Spread Operator** para manipulação de dados

### Arquitetura e Organização
- **Separação de Responsabilidades**: Cada módulo tem uma função específica
- **Modularização**: Código organizado em módulos reutilizáveis
- **Padrão de Projeto**: Uso de objetos para encapsular funcionalidades

### APIs e Dados
- **Fetch API**: Consumo de endpoints REST
- **JSON Server**: Simulação de backend para desenvolvimento
- **Tratamento de Erros**: Gerenciamento adequado de erros de requisição

### DOM e Interatividade
- **Manipulação Dinâmica**: Criação e atualização de elementos HTML
- **Event Listeners**: Gerenciamento de eventos do usuário
- **Custom Events**: Comunicação entre módulos via eventos customizados

### Validação e UX
- **Validação de Formulários**: Validação client-side completa
- **Máscaras de Input**: Formatação automática de telefone
- **Feedback Visual**: Notificações toast para ações do usuário

### Build e Ferramentas
- **Webpack**: Configuração de bundler e build process
- **Babel**: Transpilação para compatibilidade de navegadores
- **Dev Server**: Ambiente de desenvolvimento com hot reload

---

## 🌐 Compatibilidade

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

---

## 📝 Notas Importantes

- Este é um **projeto educacional** desenvolvido para fins de estudo
- Os dados são armazenados no `db.json` através do JSON Server
- Para limpar os dados, edite ou reinicie o `db.json`
- O projeto utiliza **JavaScript Vanilla**, sem frameworks ou bibliotecas de UI

---

## 🎨 Design

O design foi baseado em um projeto do Figma e inclui:
- Design system completo com variáveis CSS
- Componentes reutilizáveis
- Paleta de cores moderna
- Ícones SVG do Streamline
- Animações suaves
- Layout totalmente responsivo

---

## 📚 Recursos de Estudo

Este projeto demonstra a aplicação prática dos seguintes tópicos do curso:

- Fundamentos de JavaScript
- ES6+ e JavaScript Moderno
- Manipulação de DOM
- Eventos e Interatividade
- Async/Await e Promises
- Consumo de APIs
- Modularização de Código
- Validação de Formulários
- Build Tools e Webpack
- Boas Práticas de Desenvolvimento

---

## 🤝 Contribuindo

Este é um projeto educacional do curso da RocketSeat. Sinta-se livre para estudar o código, fazer fork e experimentar melhorias como forma de aprendizado!

---

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais como parte do curso da RocketSeat.

---

**Desenvolvido com ❤️ durante o Curso JavaScript da RocketSeat**

*Projeto final do módulo de JavaScript - Foco em aprendizado e aprimoramento técnico*
