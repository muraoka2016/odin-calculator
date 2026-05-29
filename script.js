let valorAtual = "";
let firstValue = "";
let operadorSalvo = "";
let visorInput = document.querySelector(".valor-principal");
let historicoInput = document.querySelector(".historico");
let buttonNumber = document.querySelectorAll(".btn-numero");
let buttonOperate = document.querySelectorAll(".btn-operate");
let buttonClear = document.querySelector(".btn-c");
let buttonClearEntry = document.querySelector(".btn-ce");
let buttonBackspace = document.querySelector(".btn-backspace");
let buttonPercentage = document.querySelector(".btn-percentage");
let buttonEqual = document.querySelector(".btn-equal");
let contaConcluida = false;

const limparCalculadora = () => {
  valorAtual = "";
  firstValue = "";
  operadorSalvo = "";
  visorInput.textContent = "0";
  historicoInput.textContent = "";
};

const clearEntry = () => {
  valorAtual = "";
  visorInput.textContent = "0";
};

const backspace = () => {
  if (valorAtual === "" || valorAtual === "0") return;
  valorAtual = valorAtual.slice(0, -1);
  if (valorAtual === "") {
    valorAtual = "0";
    visorInput.textContent = "0";
  }
  visorInput.textContent = valorAtual;
};

const percentage = () => {
  if (valorAtual === "") return;

  if (operadorSalvo === "+" || operadorSalvo === "-") {
    valorAtual = ((firstValue * valorAtual) / 100).toString();
    visorInput.textContent = valorAtual;
  } else {
    valorAtual = (valorAtual / 100).toString();
    visorInput.textContent = valorAtual;
  }
};

const registrarNumero = (caractere) => {
  if (contaConcluida === true) {
    valorAtual = "";
    contaConcluida = false;
  }

  if (caractere === "." && valorAtual.includes(".")) {
    return;
  }

  if (caractere === ".") {
    if (valorAtual === "" || valorAtual === "0") {
      valorAtual = "0.";
    } else {
      valorAtual += ".";
    }
  } else if (valorAtual === "0" || valorAtual === "") {
    valorAtual = caractere;
  } else {
    valorAtual += caractere;
  }

  visorInput.textContent = valorAtual;
};

const registrarOperacao = (operador) => {
  if (valorAtual === "" && firstValue === "") return;

  if (firstValue !== "" && valorAtual !== "") {
    const res = calculoOperacao();

    firstValue = res.toString();
    valorAtual = "";
    visorInput.textContent = res;
  } else {
    firstValue = valorAtual;
    valorAtual = "";
  }

  operadorSalvo = operador;
  historicoInput.textContent = firstValue + " " + operadorSalvo;
};

const calculoOperacao = () => {
  let resultado = 0;

  const numeroUm = Number(firstValue);
  const numeroDois = Number(valorAtual);
  const operador = operadorSalvo.trim();
  if (operador === "+") {
    resultado = numeroUm + numeroDois;
  } else if (operador === "-") {
    resultado = numeroUm - numeroDois;
  } else if (operador === "X" || operador === "*") {
    resultado = numeroUm * numeroDois;
  } else if (operador === "÷" || operador === "/") {
    if (numeroDois === 0) {
      resultado = "Error";
    } else {
      resultado = numeroUm / numeroDois;
    }
  }
  return resultado;
};

const realizarCalculo = () => {
  if (!operadorSalvo || valorAtual === "") return;

  const res = calculoOperacao();

  visorInput.textContent = res;
  historicoInput.textContent =
    firstValue + " " + operadorSalvo + " " + valorAtual + " " + "=";
  valorAtual = res.toString();
  firstValue = "";
  operadorSalvo = "";
  contaConcluida = true;
};
buttonClear.addEventListener("click", limparCalculadora);
buttonClearEntry.addEventListener("click", clearEntry);
buttonBackspace.addEventListener("click", backspace);
buttonPercentage.addEventListener("click", percentage);
buttonNumber.forEach((button) => {
  button.addEventListener("click", () => registrarNumero(button.textContent));
});

buttonOperate.forEach((button) => {
  button.addEventListener("click", () => registrarOperacao(button.textContent));
});

buttonEqual.addEventListener("click", realizarCalculo);

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    realizarCalculo();
  }

  if (e.key === "Escape") {
    limparCalculadora();
  }

  if (e.key === "Backspace") {
    backspace();
  }

  if (e.key === "Delete") {
    clearEntry();
  }

  if (e.key === "%") {
    percentage();
  }
  if ((e.key >= "0" && e.key <= "9") || e.key === ".") {
    registrarNumero(e.key);
  }

  if (["+", "-", "*", "/"].includes(e.key)) {
    let mapearOperador = e.key;
    if (e.key === "*") mapearOperador = "X";
    if (e.key === "/") mapearOperador = "÷";

    registrarOperacao(mapearOperador);
  }
});
