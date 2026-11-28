console.log("=== Projeto Sol ===");

/* ============================================================
   VARIÁVEIS E TIPOS
   const = valor que não muda | let = valor que pode mudar
   ============================================================ */
const nomeProjeto = "Sol";      // string
let cliques = 0;                // number
const limiteRaios = 20;         // number
let modoNoite = false;          // boolean

console.log(`Projeto: ${nomeProjeto}`);
console.log(typeof nomeProjeto);   // "string"
console.log(typeof cliques);       // "number"

/* ============================================================
   SELECIONANDO ELEMENTOS DO DOM
   ============================================================ */
const sol = document.querySelector("#sol");
const mensagemSol = document.querySelector("#mensagem-sol");
const botaoZerar = document.querySelector("#botao-zerar");
const botaoModo = document.querySelector("#botao-modo");

const campoHora = document.getElementById("campo-hora");
const botaoHora = document.getElementById("botao-hora");
const resultadoHora = document.getElementById("resultado-hora");

const fatoAtual = document.getElementById("fato-atual");
const botaoFato = document.getElementById("botao-fato");
const listaFatos = document.getElementById("lista-fatos");

const botaoTodas = document.getElementById("botao-todas");
const botaoAltas = document.getElementById("botao-altas");
const listaCidades = document.getElementById("lista-cidades");

const campoRaios = document.getElementById("campo-raios");
const botaoRaios = document.getElementById("botao-raios");
const areaRaios = document.getElementById("raios");

/* ============================================================
   1. SOL CLICÁVEL: evento, if / else if / else e ternário
   ============================================================ */
sol.addEventListener("click", () => {
  cliques++;                                   // aumenta 1

  // operador ternário: escolhe "vez" ou "vezes"
  const palavra = cliques === 1 ? "vez" : "vezes";

  let situacao;
  if (cliques < 5) {
    situacao = "Está amanhecendo...";
  } else if (cliques < 10) {
    situacao = "O dia está esquentando!";
  } else {
    situacao = "Sol a pino! Que calor!";
  }

  mensagemSol.textContent = `Você clicou ${cliques} ${palavra}. ${situacao}`;
});

// confirm() pergunta ao usuário antes de zerar
botaoZerar.addEventListener("click", () => {
  const certeza = confirm("Quer mesmo zerar os cliques?");
  if (certeza) {
    cliques = 0;
    mensagemSol.textContent = "Clique no Sol para começar.";
  }
});

/* ============================================================
   2. FASE DO DIA: função com parâmetro, return e operadores
   ============================================================ */
function descobrirFase(hora) {
  if (hora >= 5 && hora < 12) {          // && = E
    return "🌅 Manhã: o Sol está subindo.";
  } else if (hora >= 12 && hora < 18) {
    return "☀️ Tarde: o Sol brilha forte.";
  } else if (hora >= 18 && hora < 20) {
    return "🌇 Entardecer: o Sol está se pondo.";
  } else {
    return "🌙 Noite: o Sol está do outro lado da Terra.";
  }
}

botaoHora.addEventListener("click", () => {
  const texto = campoHora.value;          // value: valor do campo
  const hora = Number(texto);             // converte texto em número

  // || = OU: basta uma condição ser verdadeira
  if (texto === "" || hora < 0 || hora > 23) {
    resultadoHora.textContent = "Digite uma hora entre 0 e 23.";
  } else {
    resultadoHora.textContent = descobrirFase(hora);
  }
});

/* ============================================================
   3. FATOS SOBRE O SOL: array, forEach e index
   ============================================================ */
const fatos = [
  "O Sol é uma estrela.",
  "A luz do Sol leva cerca de 8 minutos para chegar à Terra.",
  "O Sol tem mais de 4 bilhões de anos.",
  "A superfície do Sol passa de 5 mil °C.",
  "Sem o Sol não haveria vida na Terra."
];

let indiceFato = 0;

// arrow function que mostra o fato atual
const mostrarFato = () => {
  fatoAtual.textContent = fatos[indiceFato];
  indiceFato++;
  if (indiceFato === fatos.length) {
    indiceFato = 0;                       // volta ao começo
  }
};

botaoFato.addEventListener("click", mostrarFato);

// forEach: cria um <li> para cada fato do array
fatos.forEach((fato, indice) => {
  const item = document.createElement("li");   // cria elemento
  item.textContent = `${indice + 1}. ${fato}`;
  listaFatos.appendChild(item);                // adiciona na página
});

/* ============================================================
   4. CIDADES E UV: array de objetos, métodos, this e filter
   ============================================================ */
const cidades = [
  { nome: "Sorocaba", uv: 9,  descrever() { return `${this.nome}: UV ${this.uv}`; } },
  { nome: "Curitiba", uv: 6,  descrever() { return `${this.nome}: UV ${this.uv}`; } },
  { nome: "Fortaleza", uv: 12, descrever() { return `${this.nome}: UV ${this.uv}`; } },
  { nome: "Porto Alegre", uv: 5, descrever() { return `${this.nome}: UV ${this.uv}`; } },
  { nome: "Manaus", uv: 11, descrever() { return `${this.nome}: UV ${this.uv}`; } }
];

function mostrarCidades(lista) {
  listaCidades.innerHTML = "";            // limpa a lista antes
  lista.forEach((cidade) => {
    const item = document.createElement("li");
    item.textContent = cidade.descrever();   // usa o método do objeto
    listaCidades.appendChild(item);
  });
}

botaoTodas.addEventListener("click", () => {
  mostrarCidades(cidades);
});

botaoAltas.addEventListener("click", () => {
  // filter: cria um novo array só com as cidades que passam no teste
  const altas = cidades.filter(cidade => cidade.uv >= 8);
  mostrarCidades(altas);
});

/* ============================================================
   5. RAIOS DE SOL: estrutura de repetição for
   ============================================================ */
botaoRaios.addEventListener("click", () => {
  const quantidade = Number(campoRaios.value);

  if (quantidade > limiteRaios) {
    alert(`O máximo é ${limiteRaios} raios!`);
  } else {
    areaRaios.innerHTML = "";             // limpa os raios antigos
    for (let i = 1; i <= quantidade; i++) {
      const raio = document.createElement("span");
      raio.textContent = "☀️";
      areaRaios.appendChild(raio);
    }
  }
});

/* ============================================================
   MODO DIA / NOITE: classList.toggle
   ============================================================ */
botaoModo.addEventListener("click", () => {
  document.body.classList.toggle("noite");   // liga/desliga a classe
  modoNoite = !modoNoite;                    // ! inverte o valor

  botaoModo.textContent = modoNoite ? "Ativar modo dia" : "Ativar modo noite";
});