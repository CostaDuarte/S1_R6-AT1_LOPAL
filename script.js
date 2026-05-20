//todo 2) Crie um programa que colete os seguintes dados de personagens:
//* nome
//* obra (nome do filme/série/jogo)
//* tipo (filme, série ou jogo)
//! armazene em um único objeto e apresente uma descrição personalizada em formato de texto.

let personagem = { nome: "", obra: "", tipo: "" };

while (true) {
  personagem.nome = prompt("Qual o nome do personagem?");
  if (personagem.nome.trim() == "") {
    alert("Você não digitou nada");
  } else {
    break;
  }
}
while (true) {
  personagem.obra = prompt("De qual obra ele é? (filme/série/jogo/ETC)");

  if (personagem.obra.trim() == "") {
    alert("Você não digitou nada");
  } else {
    break;
  }
}
while (true) {
  personagem.tipo = prompt(
    "Qual o tipo da obra? (se é filme, série jogo ou Outro)",
  );
  if (personagem.tipo.trim() == "") {
    alert("Você não digitou nada");
  } else {
    break;
  }
}

alert(
  `${personagem.nome} é um personagem do/da ${personagem.tipo} conhecida como ${personagem.obra}`,
);
