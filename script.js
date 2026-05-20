//todo 3) Crie um programa que colete os dados de 5 produtos alimentícios de supermercado, e depois some o preço de todos os produtos.
//! (A branch deste exercício deve conter APENAS este algoritmo).
//* 💡Dica: você vai precisar de uma variável para acumular valores.

let carrinho = {
  produto: [],
  valor: 0,
};
let produto;
let preco;

for (let i = 0; i < 5; i++) {
  while (true) {
    produto = prompt(`Insíra o nome do ${i + 1}º produto`);
    if (produto.trim() == "") {
      alert("Você não digitou algo!");
    } else {
      break;
    }
  }
  while (true) {
    preco = Number(prompt(`Insíra o preço do ${i + 1}º produto`));
    if (isNaN(preco)) {
      alert("Número inválido inserido!");
    } else {
      break;
    }
  }
  carrinho.valor += preco;
  carrinho.produto[i] = {
    nome: produto,
    precoProduto: preco,
  };
}
let message = "==== Carrinho ==== \n\n";
for (let i = 0; i < carrinho.produto.length; i++) {
  message +=
    `produto ${i + 1}: ` +
    carrinho.produto[i].nome +
    "\n Preço: " +
    carrinho.produto[i].precoProduto +
    "\n -------------- \n";
}
message += `Valor total: ${carrinho.valor}.`;
alert(message);
