const leia = require("readline-sync");

class Herois {
  constructor(nome, idade, poder, armaSecreta, elemento, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.poder = poder;
    this.armaSecreta = armaSecreta;
    this.elemento = elemento;
    this.tipo = tipo;
  }

  atacar() {
    let ataque;

    switch (this.tipo.toLowerCase()) {
      case 'mago':
        ataque = 'usou magia';
        break;
      case 'guerreiro':
        ataque = 'usou espada';
        break;
      case 'monge':
        ataque = 'usou artes marciais';
        break;
      case 'ninja':
        ataque = 'usou shuriken';
        break;
      default:
        ataque = 'usou um ataque desconhecido';
    }

    console.log(`O ${this.tipo} ${this.nome} atacou usando ${ataque}`);
    console.log(`Detalhes: Poder - ${this.poder}, Arma Secreta - ${this.armaSecreta}, Elemento - ${this.elemento}`);
  }
}

// Interação com o usuário
console.log("=== Criação de Herói ===");
const nome = leia.question("Digite o nome do herói: ");
const idade = leia.questionInt("Digite a idade do herói: ");
const poder = leia.question("Digite o poder especial do herói: ");
const armaSecreta = leia.question("Digite a arma secreta do herói: ");
const elemento = leia.question("Digite o elemento (fogo, água, terra, ar): ");
const tipo = leia.question("Escolha o tipo (mago, guerreiro, monge, ninja): ");

const heroi = new Herois(nome, idade, poder, armaSecreta, elemento, tipo);
console.log("\n=== Ataque do Herói ===");
heroi.atacar();
