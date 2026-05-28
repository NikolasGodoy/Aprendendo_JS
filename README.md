# 🍔 Exercícios Básicos de JavaScript: Hamburgueria e Calculadora

Este repositório contém dois scripts básicos em JavaScript que demonstram como capturar dados do usuário e exibir informações diretamente no navegador utilizando as funções nativas `window.prompt` e `window.alert`.

---

## 📝 Sobre o Código

O código está dividido em duas funcionalidades principais, ideais para quem está dando os primeiros passos na programação e entendendo conceitos como variáveis, tipos de dados e operadores matemáticos.

### 1. Sistema de Pedidos (Hamburgueria)
Um fluxo interativo que simula o atendimento de uma lanchonete.
* **Coleta de Dados:** Utiliza o `window.prompt` para perguntar o nome do cliente, o lanche desejado e a bebida.
* **Concatenação e Interpolação:** Usa *Template Literals* (as crases `` ` `` e `${}` ) para personalizar as mensagens com o nome do cliente e suas escolhas.
* **Exibição do Resumo:** Mostra um alerta final (`window.alert`) com o resumo do pedido e uma mensagem de agradecimento.

### 2. Calculadora Básica (Três Números)
Um script matemático que realiza as quatro operações fundamentais com três números fornecidos pelo usuário.
* **Conversão de Tipos:** Como o `window.prompt` sempre retorna um texto (*string*), o código utiliza a função `Number()` para converter as entradas do usuário em números reais, permitindo a realização de cálculos.
* **Operadores Matemáticos:** Realiza as operações de Soma (`+`), Subtração (`-`), Multiplicação (`*`) e Divisão (`/`) sequencialmente com os três números informados.
* **Resultado:** Exibe um painel formatado no `window.alert` com os resultados de todas as operações de uma só vez.

---

## 🚀 Como Executar

Como este é um código JavaScript projetado para o navegador, você não precisa instalar nenhum software complexo. Siga um dos passos abaixo:

**Opção 1: Console do Navegador (Mais rápido)**
1. Abra uma nova aba no seu navegador (Google Chrome, Firefox, Edge, etc).
2. Pressione `F12` ou clique com o botão direito e selecione **Inspecionar**.
3. Vá até a aba **Console**.
4. Copie todo o código, cole no Console e aperte `Enter`.

**Opção 2: Arquivo HTML**
1. Crie um arquivo chamado `index.html`.
2. Adicione a estrutura básica de HTML e coloque o seu código dentro de uma tag `<script>`:
   ```html
   <!DOCTYPE html>
   <html lang="pt-BR">
   <head>
       <meta charset="UTF-8">
       <title>Testando JavaScript</title>
   </head>
   <body>
       <script>
           // Cole o código JavaScript aqui
       </script>
   </body>
   </html>
