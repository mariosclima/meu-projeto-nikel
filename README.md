O Nikel é um projeto de controle financeiro pessoal desenvolvido para auxiliar o usuário a registrar entradas e saídas de dinheiro, visualizar lançamentos e gerenciar sua própria carteira com simplicidade e eficiência.
O sistema funciona exclusivamente no navegador, utilizando HTML, CSS, JavaScript e LocalStorage para persistência dos dados.

Tecnologias utilizadas

HTML5 – Estrutura das páginas

CSS3 – Estilização e layout

Bootstrap 5 – Componentes UI e modais

JavaScript – Lógica da aplicação

LocalStorage / SessionStorage – Persistência dos dados no navegador


/public
│── assets/
│   ├── images/
│   └── preview/
│── css/
│   └── styles.css
│── js/
│   ├── index.js        # Login e criação de conta
│   ├── home.js         # Página principal e saudação do usuário
│   ├── transactions.js # Controle de lançamentos financeiros
│   └── exemplo.js
│── index.html          # Tela de login
│── home.html           # Tela do usuário logado
│── transactions.html   # Tela de lançamentos


Funcionalidades
Autenticação

Criar conta com e-mail e senha

Login com validação

Opção “manter-me conectado” utilizando LocalStorage

Gerenciamento financeiro

Registrar entradas e saídas

Cada lançamento inclui:

valor

tipo (entrada/saída)

descrição

data

Salvamento automático no LocalStorage

Listagem atualizada em tabela dinâmica

Dashboard

Exibe o nome do usuário logado

Exibe seus lançamentos

Somatório de saldo

Licença

Este projeto é de uso pessoal/estudantil (Growdev – Codai).
