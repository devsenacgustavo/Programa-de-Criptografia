const mensagemInput = document.getElementById("mensagem");
const resultadoOutput = document.getElementById("resultado");
const contadorSpan = document.getElementById("contador");
const statusSpan = document.getElementById("status");
const botaoCriptografar = document.getElementById("criptografar");
const botaoDescriptografar = document.getElementById("descriptografar");
const botaoCopiar = document.getElementById("copiar");
const botaoLimpar = document.getElementById("limpar");

function criptografar(mensagem) {
  let pares = "";
  let impares = "";

  for (let i = 0; i < mensagem.length; i++) {
    if (i % 2 === 0) {
      pares += mensagem.charAt(i);
    } else {
      impares += mensagem.charAt(i);
    }
  }

  return pares + impares;
}

function descriptografar(texto) {
  const meio = Math.ceil(texto.length / 2);
  const pares = texto.slice(0, meio);
  const impares = texto.slice(meio);
  let original = "";

  for (let i = 0; i < pares.length; i++) {
    original += pares.charAt(i);
    if (i < impares.length) {
      original += impares.charAt(i);
    }
  }

  return original;
}

function atualizarContador() {
  contadorSpan.textContent = mensagemInput.value.length;
}

function atualizarStatus(texto) {
  statusSpan.textContent = texto;
}

function atualizarResultado(texto) {
  resultadoOutput.textContent = texto;
}

botaoCriptografar.addEventListener("click", () => {
  const texto = mensagemInput.value.trim();
  if (texto.length === 0) {
    atualizarStatus("Digite uma mensagem antes de criptografar");
    return;
  }

  atualizarResultado(criptografar(texto));
  atualizarStatus("Mensagem criptografada");
});

botaoDescriptografar.addEventListener("click", () => {
  const texto = resultadoOutput.textContent.trim();
  if (texto.length === 0 || texto === "Sem resultado ainda") {
    atualizarStatus("Nenhum texto para descriptografar");
    return;
  }

  atualizarResultado(descriptografar(texto));
  atualizarStatus("Mensagem descriptografada");
});

botaoCopiar.addEventListener("click", async () => {
  const texto = resultadoOutput.textContent.trim();
  if (texto.length === 0 || texto === "Sem resultado ainda") {
    atualizarStatus("Nada para copiar");
    return;
  }

  try {
    await navigator.clipboard.writeText(texto);
    atualizarStatus("Resultado copiado");
  } catch (error) {
    atualizarStatus("Erro ao copiar");
  }
});

botaoLimpar.addEventListener("click", () => {
  mensagemInput.value = "";
  atualizarContador();
  atualizarResultado("Sem resultado ainda");
  atualizarStatus("Aguardando");
});

mensagemInput.addEventListener("input", atualizarContador);

atualizarContador();
