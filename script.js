//todo 3) Crie um programa que colete os dados de 5 produtos alimentícios de supermercado, e depois some o preço de todos os produtos.
//! (A branch deste exercício deve conter APENAS este algoritmo).
//* 💡Dica: você vai precisar de uma variável para acumular valores.

//todo 4) Da mesma base do exercício anterior, identifique qual é o produto mais caro e o mais barato.
//! (A branch deste exercício deve conter APENAS este algoritmo).
//* 💡Dica: comece assumindo que o primeiro produto já é o mais caro e o mais barato.

let carrinho = {
  produto: [],
  valor: 0,
};
let produto;
let preco;
let menorPreco = {
  valor: 0,
  produto: 0,
};
let maiorPreco = {
  valor: 0,
  produto: 0,
};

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
    } else if (preco <= 0) {
      alert("Um produto não pode ter esse valor");
    } else {
      break;
    }
  }
  if (preco < menorPreco.valor || menorPreco.valor === 0) {
    menorPreco.valor = preco;
    menorPreco.produto = i;
  }
  if (preco > maiorPreco.valor) {
    maiorPreco.valor = preco;
    maiorPreco.produto = i;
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
    "\n Preço: R$" +
    carrinho.produto[i].precoProduto.toFixed(2) +
    "\n -------------- \n";
}
message += `Valor total: R$${carrinho.valor}.`;
alert(message);

alert(`O produto mais caro foi ${carrinho.produto[maiorPreco.produto].nome} com o valor de R$${maiorPreco.valor.toFixed(2)}
O produto mais barato foi ${carrinho.produto[menorPreco.produto].nome} com o valor de R$${menorPreco.valor.toFixed(2)}`);
