// 11. Um caixa precisa somar os valores de uma compra com os itens 29.90, 54.00, 15.50 e 80.00 armazenados em um 
// array. Percorra os valores com repetição, acumule o total e exiba o valor final formatado no terminal. 

const valoresCompra = [29.90, 54.00, 15.50, 80.00];

function fnSomarValores(lista) {
    let total = 0; 

    for (let i = 0; i < lista.length; i++) {
        total += lista[i];
    }
    console.log("Total da compra: R$ " + total.toFixed(2));
}

fnSomarValores(valoresCompra); 

// 12. A coordenação pedagógica quer saber a situação de um aluno a partir das quatro notas 6.5, 5.0, 7.5 e 6.0 guardadas 
// em um array. Calcule a média das notas e exiba no terminal se o aluno está aprovado (média a partir de 6.0) ou 
// reprovado.  

const notasAluno = [6.5, 5.0, 7.5, 6.0];

function fnCalcularMedia(notas) {
    let soma = 0; 

    for (let i = 0; i < notas.length; i++) {
        soma += notas[i];
    }

    let media = soma / notas.length;
    console.log("Média do aluno: " + media.toFixed(2));

    if (media >= 6.0) {
        console.log("Situação: APROVADO");
    } else {
        console.log("Situação: REPROVADO");
    }
}

fnCalcularMedia(notasAluno); 

// 13. Em um levantamento de faixa etária com as idades 14, 18, 25, 16, 32, 17 e 19 dentro de um array, é necessário 
// separar apenas quem já atingiu a maioridade. Gere um novo array contendo somente as idades maiores ou iguais a 
// 18 e exiba o resultado no terminal. 

let idades = [14, 18, 25, 16, 32, 17, 19];

function fnFiltroMaioridade(idades) {
    let idadesMaioridade = [];

    for (let i = 0; i < idades.length; i++) {
        if (idades[i] >= 18) {
            idadesMaioridade.push(idades[i]);
        }
    }

    console.log("Idades maiores ou iguais a 18:", idadesMaioridade);
}

fnFiltroMaioridade(idades); 


// 14. Um sistema de cadastro recebe novos logins e já possui "joao.silva", "maria.souza" e "pedro.lima" em um array. 
// Verifique se um novo login já existe antes de inserir: se não existir, adicione ao array e confirme; se já existir, informe 
// que o login está indisponível. 

let loginsExistentes = ["joao.silva", "maria.souza", "pedro.lima"];

function fnCadastrarLogin(novoLogin) {
    let loginExiste = false;

    for (let i = 0; i < loginsExistentes.length; i++) {
        if (loginsExistentes[i] === novoLogin) {
            loginExiste = true;
            break;
        }
    }

    if (!loginExiste) {
        loginsExistentes.push(novoLogin);
        console.log("Login cadastrado com sucesso!");
    } else {
        console.log("Login indisponível.");
    }
}

// Testando a função de cadastro de login
fnCadastrarLogin("ana.santos"); 


// 15. Uma loja decidiu aplicar 15% de desconto em todos os preços de um array com os valores 100, 200, 50 e 80. Calcule 
// o novo valor de cada item sem perder os valores originais e exiba o novo array com os preços promocionais. 

let precosOriginais = [100, 200, 50, 80];

function fnAplicarDesconto(precos, desconto) {
    let precosPromocionais = []; 

    for (let i = 0; i < precos.length; i++) {
        let novoPreco = precos[i] - (precos[i] * desconto);
        precosPromocionais.push(novoPreco);
    }

    return precosPromocionais;
}

let precosPromocionais = fnAplicarDesconto(precosOriginais, 0.15);
console.log("Preços promocionais:", precosPromocionais); 

// 16. A partir de um array contendo os números 12, 7, 5, 20, 33, 8, 11 e 4, você precisa gerar um resumo numérico para o 
// relatório. Percorra o array, conte quantos números são pares e quantos são ímpares e exiba ambas as quantidades 
// no terminal. 

let numeros = [12, 7, 5, 20, 33, 8, 11, 4];

function fnContarParesImpares(numeros) {
    let pares = 0;
    let impares = 0;

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    }

    console.log("Quantidade de números pares:", pares);
    console.log("Quantidade de números ímpares:", impares);
}

fnContarParesImpares(numeros);


// 17. Durante o monitoramento de um dia, foram registradas as temperaturas 22, 29, 18, 31, 24 e 19 em um array. 
// Percorra os elementos com estrutura condicional para descobrir qual foi a maior e qual foi a menor temperatura 
// registrada e exiba no terminal.
let temperaturas = [22, 29, 18, 31, 24, 19];

function fnEncontrarTemperaturasExtremas(temperaturas) {
    let maiorTemperatura = temperaturas[0];
    let menorTemperatura = temperaturas[0];

    for (let i = 1; i < temperaturas.length; i++) {
        if (temperaturas[i] > maiorTemperatura) {
            maiorTemperatura = temperaturas[i];
        }
        if (temperaturas[i] < menorTemperatura) {
            menorTemperatura = temperaturas[i];
        }
    }

    console.log("Maior temperatura registrada:", maiorTemperatura);
    console.log("Menor temperatura registrada:", menorTemperatura);
}

fnEncontrarTemperaturasExtremas(temperaturas);

// 18. Um cliente pediu para cancelar "Batata Frita" de um pedido que já tinha "Hambúrguer", "Batata Frita", "Refrigerante" 
// e "Sobremesa" em um array. Localize a posição desse item no array, remova-o da lista e exiba o pedido atualizado 
// no terminal. 

let pedido = ["Hambúrguer", "Batata Frita", "Refrigerante", "Sobremesa"];

function fnCancelarItem(pedido, itemCancelar) {
    let index = pedido.indexOf(itemCancelar);
    if (index !== -1) {
        pedido.splice(index, 1);
    }
    console.log("Pedido atualizado:", pedido);
}

fnCancelarItem(pedido, "Batata Frita"); 

// 19. A partir de um array com os nomes "Amanda", "Carlos", "Arthur", "Bruna", "Alice" e "Diego", a secretaria quer listar 
// apenas quem começa com uma letra específica, como "A". Filtre os nomes pela inicial informada e exiba o resultado 
// no terminal. 

function fnFiltrarNomesPorInicial(nomes, inicial) {
    let nomesFiltrados = [];

    for (let i = 0; i < nomes.length; i++) {
        if (nomes[i].startsWith(inicial)) {
            nomesFiltrados.push(nomes[i]);
        }
    }

    console.log("Nomes filtrados:", nomesFiltrados);
}

let nomes = ["Amanda", "Carlos", "Arthur", "Bruna", "Alice", "Diego"];
fnFiltrarNomesPorInicial(nomes, "A"); 

// 20. Um controle de estoque guarda produtos com seus respectivos nomes e quantidades em estoque (Notebook com 
// 4, Webcam com 0, Mousepad com 12 e Cabo HDMI com 0). Percorra a coleção e exiba no terminal apenas os itens 
// que ainda possuem unidades disponíveis (quantidade maior que zero).

let estoque = [
    { nome: "Notebook", quantidade: 4 },
    { nome: "Webcam", quantidade: 0 },
    { nome: "Mousepad", quantidade: 12 },
    { nome: "Cabo HDMI", quantidade: 0 }
]; 

function fnExibirItensDisponiveis(estoque) {
    let itensDisponiveis = [];
    for (let i = 0; i < estoque.length; i++) {
        if (estoque[i].quantidade > 0) {
            itensDisponiveis.push(estoque[i]);
        }
    }
    console.log("Itens disponíveis:", itensDisponiveis);
}

fnExibirItensDisponiveis(estoque); 

