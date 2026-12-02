// 21. Você precisa criar uma tela HTML simples com um campo de texto e um botão para cadastrar nomes em um array. 
// Crie uma função fnSalvarNome() que pegue o valor digitado, insira no array de nomes e exiba na tela o conteúdo 
// atual do array junto com a quantidade de itens.

function fnSalvarNome(novoNome) {
  let nome = novoNome.trim();
  if (nome === "") return nomes;

  let nomes = [];

  nomes.push(nome);
  console.log("Nomes:", nomes, "| Quantidade:", nomes.length);
  return nomes;
}

fnSalvarNome("Ana");
fnSalvarNome("Carlos");

// 22. Para acompanhar tarefas do dia, crie uma tela HTML simples com um campo de entrada e um botão de adicionar 
// ligado a um array de tarefas. Crie uma função fnAtualizarListaTarefas() que adicione a tarefa no array e redesenhe na 
// tela uma lista com todos os elementos armazenados no array. 

let tarefas = [];

function fnAtualizarListaTarefas(novaTarefa) {
  let texto = novaTarefa.trim();
  if (texto === "") return tarefas;

  tarefas.push(texto);
  for (let i = 0; i < tarefas.length; i++) {
    console.log(`${i + 1}. ${tarefas[i]}`);
  }
  return tarefas;
}

fnAtualizarListaTarefas("Revisar logs do servidor");
fnAtualizarListaTarefas("Atualizar banco de dados");

// 23. Em um balcão de atendimento, crie uma tela HTML simples com um campo para o nome do cliente e dois botões: 
// um para entrar na fila e outro para chamar o próximo. Crie funções iniciadas com fn (fnEntrarFila e fnChamarFila) 
// que manipulem o array da fila e mostrem na tela quem está esperando e quem foi atendido. 

let fila = [];
let atendidoAtual = "";

function fnEntrarFila(nome) {
  let cliente = nome.trim();
  if (cliente === "") return fila;

  fila.push(cliente);
  console.log("Aguardando:", fila);
  return fila;
}

function fnChamarFila() {
  if (fila.length === 0) {
    console.log("Fila vazia.");
    return null;
  }

  atendidoAtual = fila.shift();
  console.log("Atendido:", atendidoAtual, "| Aguardando:", fila);
  return atendidoAtual;
}

fnEntrarFila("Lucas");
fnEntrarFila("Mariana");
fnChamarFila();

// 27. Com um array pré-definido de cidades na memória, crie uma tela HTML simples com um campo de texto e um 
// botão para localizar a posição. Crie uma função fnBuscarIndiceCidade que verifique o índice do item no array e 
// exiba na tela a posição encontrada ou uma mensagem informando que não foi localizado. 

let cidades = ["São Paulo", "Campinas", "Americana", "Piracicaba", "Sorocaba"];

function fnBuscarIndiceCidade(nomeCidade) {
  let indice = cidades.indexOf(nomeCidade.trim());

  if (indice !== -1) {
    console.log(`Posição ${indice}: ${nomeCidade}`);
  } else {
    console.log(`Não localizado: ${nomeCidade}`);
  }
  return indice;
}

fnBuscarIndiceCidade("Americana");
fnBuscarIndiceCidade("Santos"); 

// 29. Exibindo na tela os itens de um array de frutas, crie uma tela HTML simples com um campo de texto e um botão 
// para remover uma fruta específica. Crie uma função fnRemoverFrutaArray que encontre o item no array, remova-o e 
// atualize a exibição dos elementos restantes na página.  

let frutas = ["Maçã", "Banana", "Laranja", "Uva", "Manga"];

function fnRemoverFrutaArray(nomeFruta) {
  let indice = frutas.indexOf(nomeFruta.trim());

  if (indice !== -1) {
    frutas.splice(indice, 1);
    console.log("Removida. Restantes:", frutas);
  } else {
    console.log("Fruta não encontrada.");
  }
  return frutas;
}

fnRemoverFrutaArray("Laranja");
fnRemoverFrutaArray("Kiwi");

// 30 Para realizar sorteios em sala, crie uma tela HTML simples com um campo para adicionar nomes a um array de 
// participantes, um botão para inserir e um botão para sortear. Crie funções fnAdicionarParticipante e fnSortearParticipante que alimentem o array, escolham um índice válido aleatório e exibam na tela o sorteado e a 
// lista completa do array. 


function fnAdicionarParticipante(nome) {
  let participante = nome.trim();
  if (participante === "") return participantes;


  participantes.push(participante);
  console.log("Participantes:", participantes);
  return participantes;
}

let participantes = [];

function fnSortearParticipante() {
  if (participantes.length === 0) {
    console.log("Nenhum participante cadastrado.");
    return null;
  }

  let indice = Math.floor(Math.random() * participantes.length);
  let sorteado = participantes[indice];

  console.log("Sorteado:", sorteado, "| Lista:", participantes);
  return sorteado;
}

fnAdicionarParticipante("Ana");
fnAdicionarParticipante("Bruno");
fnAdicionarParticipante("Carla");
fnSortearParticipante();
