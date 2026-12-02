// let nomePokemon1 = "Infernape"
// let nomePokemon2 = "Staraptor"
// let nomePokemon3 = "Luxray"
// let nomePokemon4 = "Croagunk"
// let nomePokemon5 = "Buizel"
// let nomePokemon6 = "Gliscor" 

// let tipoPokemon1 = "Fogo"
// let tipoPokemon2 = "Ar"
// let tipoPokemon3 = "Relanpago"
// let tipoPokemon4 = "Agua"
// let tipoPokemon5 = "Lutador-agua"
// let tipoPokemon6 = "Voador-noturno" 

// let pokemon1 = {
// //chave: valor
// nome: "Infernape",
// tipo: "Fogo",
// habilidade: "Bola de Fogo",
// ataque: 250,
// defesa: 210,
// apresentacao: function () {
//     return `Dados Pokemon \nNome: ${this.nome} \nTipo: ${this.tipo} \nHabilidade: ${this.habilidade}` 
// }
// }
// console.log(pokemon1.apresentacao())


// let cartas = {
//     nome: "Neos",
//     tipo: "luz - Alien",
//     ataque: 2500,
//     defesa: 2000,
//     apresentacao: function () {
//         return `Dados Carta \nNome: ${this.nome} \nTipo: ${this.tipo} \nAtaque: ${this.ataque} \nDefesa: ${this.defesa}`;
//     }   
// } 

// console.log(cartas.apresentacao())


// criando classes 

// camelCase
// snake_case
// PascalCase
// kebab-case 

//nome 
//idade
//profissao

// class Pessoa {
//     constructor(nomePessoa, idadePessoa, profissaoPessoa) {
//         this.nome = nomePessoa
//         this.idade = idadePessoa
//         this.profissao = profissaoPessoa

//     }
// }



// atualizarProfissao(novaProfissao) {
//     if (novaProfissao != "") {
//         this.profissao = novaProfissao          
//     } else {
//         console.log("Por favor informe uma profissão valida!")
//     }   


// atualizarEndereco(lougradouro, nCasa) {

//     if (lougradouro != "" && nCasa >= 0) {
//         this.lougradouro = lougradouro
//         this.nCasa = nCasa
//     } else {
//         console.log("Por favor informe um endereço valido!")
//     }
// }

// agora vamos criar um metodo para imprir um endereço completo da pessoa
class Pessoa {
    constructor(nome, idade, profissao, logradouro, nCasa) {
        this.nome = nome;
        this.idade = idade;
        this.profissao = profissao;
        this.logradouro = logradouro;
        this.nCasa = nCasa;
    }

    quemSouEu() {
        let enderecoFormatado =
            this.logradouro && this.nCasa
                ? `Endereço: ${this.logradouro}, ${this.nCasa}`
                : "Endereço não informado";

        return `Nome: ${this.nome}\nIdade: ${this.idade}\nProfissão: ${this.profissao}\n${enderecoFormatado}`;
    }
}

const pessoa1 = new Pessoa("Samuel", 23, "Desenvolvedor", "Rua das bosques", 466);
console.log(pessoa1.quemSouEu());


// let pessoa1 = new Pessoa("Samuel", 23, "Analista de Sistemas")
// let pessoa2 = new Pessoa("Guto", 40, "Programador")

// pessoa1. profissao = "Programador"
// console.log(pessoa1.quemSouEu())

// pessoa1. atualizarEndereco("Rua Padre Manoel", 10)

// console.log(pessoa2.quemSouEu())
// pessoa2.atualizarEndereco("Rua Angelino", -5)       
