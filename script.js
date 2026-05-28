
const nomeCliente = window.prompt("Seja muito bem-vindo à nossa Hamburgueria! Como você se chama?");


const escolhaLanche = window.prompt(`Olá, ${nomeCliente}! Aqui estão nossos lanches:
- X-Burguer
- X-Salada
- X-Bacon

Por favor, digite o nome do lanche que você deseja:`);


const escolhaBebida = window.prompt(`Ótima escolha! Agora, veja nossas bebidas:
- Coca-Cola
- Guaraná
- Suco de Laranja

Digite a bebida que você quer acompanhar com seu ${escolhaLanche}:`);

// Resumo do Pedido
window.alert(` Resumo do seu Pedido 
Cliente: ${nomeCliente}
Lanche: ${escolhaLanche}
Bebida: ${escolhaBebida}

Por favor, confirme se está tudo certo!`);

//   Agradecimento
window.alert(`Muito obrigado pela preferência, ${nomeCliente}! Seu pedido já está sendo preparado. Volte sempre!`);

