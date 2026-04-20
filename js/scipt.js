//Comando para selecionar todos os botões
const botoesNumeros = document.querySelectorAll(".btn-number");
const botoesOperadores = document.querySelectorAll(".btn-operator");
const currentOperator = document.querySelector(".current-operand");
const previousOperator = document.querySelector(".previous-operand");

console.log(botoesOperadores);
//Declaracao de variaveis
let primeiroNumero = "";
let segundoNumero = "";
let operador = null;
let resultado;
let resetarDisplay = false;

//Metodo para atualizar display
function actualizarDisplay() {
  resetarDisplay = false;
  currentOperator.textContent = "0";
  previousOperator.textContent = "";
}

//Metodo para limpar o Display
function limparDisplay() {
  currentOperator.textContent = "0";
  previousOperator.textContent = "";
}

//Metodo para Digitar os numeros no display
function inserirDados(num) {
  currentOperator.textContent = primeiroNumero += num;

  console.log(currentOperator.textContent);
}
botoesNumeros.forEach(selecionarBotao);

function selecionarBotao(item) {
  item.addEventListener("click", botaoSelecionado);
}

function botaoSelecionado(item) {
  let btnSelecionado = item.target.textContent;

  if (btnSelecionado === "AC") {
    limparDisplay();
  }
  inserirDados(btnSelecionado);
  console.log(btnSelecionado);
}


//metod
//Metodo para selecionar os Operadores

function operadorSelecionado(item) {
  operador = item.target.textContent;


  if (
    operador === "+" ||
    operador === "-" ||
    operador === "÷" ||
    operador === "×"
  ) {
    previousOperator.textContent=
    primeiroNumero=parseFloat(currentOperator.textContent);
    console.log(primeiroNumero);

    switch(operador){
      case '+':resultado
    }
    segundoNumero

    

  }
  console.log(operador);
}
function selecionarOperador(item) {
  item.addEventListener("click", operadorSelecionado);
}

botoesOperadores.forEach(selecionarOperador);