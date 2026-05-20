//todo 1) Crie um vetor que armazene 5 números digitados pelo usuário. Após o preenchimento de todas as posições, exiba todos os números na tela.
//* 💡Dica: Lembre-se de que a cada iteração (volta) do laço de repetição, você estará preenchendo apenas uma posição específica do vetor por vez.
let numeros = [];

for (let i = 0; i < 5; i++) {
  let valor;
  while (true) {
    valor = Number(prompt(`Insira o ${i + 1}º número`));
    if (isNaN(valor)) {
      alert("Valor inválido inserido");
    } else {
      break;
    }
  }
  numeros[i] = {
    numero: valor,
  };
}
let mensagem = "==== Lista de números ====\n\n";
for (let i = 0; i < 5; i++) {
  mensagem += `${i + 1}º número - ` + numeros[i].numero + "\n";
}
alert(mensagem);
