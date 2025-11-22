# 🇦🇴 Base de Conhecimento: Dialetos e Línguas de Angola

Este é um projeto de estudo desenvolvido para listar e apresentar informações sobre os diversos dialetos e línguas nacionais falados em Angola. O objetivo é criar uma interface simples e intuitiva para consultar regiões e descrições dessas línguas.

## 📋 Sobre o Projeto

A aplicação web carrega dados de um arquivo JSON externo e os apresenta em uma interface amigável. O projeto conta com uma funcionalidade de busca em tempo real, permitindo que o usuário filtre os dialetos pelo nome ou região.

**Funcionalidades principais:**
- Listagem dinâmica de dialetos baseada em arquivo JSON.
- Exibição de nome, região de origem e breve descrição.
- **Barra de pesquisa:** Filtra o conteúdo instantaneamente à medida que o usuário digita.

## 🚀 Tecnologias Utilizadas

O projeto foi desenvolvido utilizando tecnologias nativas da web, sem o uso de frameworks externos, para focar no aprendizado de lógica de programação e manipulação do DOM.

- **HTML5:** Estrutura semântica da página.
- **CSS3:** Estilização e layout responsivo.
- **JavaScript (ES6+):** Lógica de busca (filter) e consumo de dados (fetch API).
- **JSON:** Estrutura de dados para armazenar as informações dos dialetos.

## 📂 Estrutura dos Arquivos

- `index.html`: Página principal.
- `style.css`: Folha de estilos.
- `script.js`: Lógica para ler o `data.json` e criar a funcionalidade de busca.
- `data.json`: "Banco de dados" local contendo a lista de dialetos.

## 🔧 Como rodar o projeto localmente

1. Clone este repositório:
     ```bash
     git clone https://github.com/adasilio/projecto-imersao-dev-10
