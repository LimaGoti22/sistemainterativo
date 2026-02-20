// ============================
// SELEÇÃO DOS ELEMENTOS
// ============================

const dataAtual = document.querySelector("#dataAtual");
const clock = document.querySelector("#clock");
const btnClock = document.querySelector("#btnClock");

const nomeInput = document.querySelector("#nome");
const enviar = document.querySelector("#enviar");
const limpar = document.querySelector("#limpar");
const saida = document.querySelector("#saida");
const qtd = document.querySelector("#qtd");

// ============================
// DATA FIXA
// ============================

function carregarData() {
    const hoje = new Date();

    dataAtual.textContent = hoje.toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

carregarData();

// ============================
// RELÓGIO
// ============================

let timer = null;
let rodando = true;

function atualizarHora() {
    const agora = new Date();

    const hora = String(agora.getHours()).padStart(2, "0");
    const minuto = String(agora.getMinutes()).padStart(2, "0");
    const segundo = String(agora.getSeconds()).padStart(2, "0");

    clock.textContent = `${hora}:${minuto}:${segundo}`;
}

function iniciarRelogio() {
    timer = setInterval(atualizarHora, 1000);
}

function pararRelogio() {
    clearInterval(timer);
}

btnClock.addEventListener("click", () => {
    if (rodando) {
        pararRelogio();
        btnClock.textContent = "Continuar";
    } else {
        iniciarRelogio();
        btnClock.textContent = "Pausar";
    }

    rodando = !rodando;
});

iniciarRelogio();
atualizarHora();

// ============================
// CONTADOR + LIMITE
// ============================

nomeInput.maxLength = 15;

nomeInput.addEventListener("input", () => {
    const tamanho = nomeInput.value.length;
    qtd.textContent = tamanho;

    enviar.disabled = tamanho === 0;
});

// ============================
// ENVIAR NOME (VALIDAÇÃO)
// ============================

enviar.addEventListener("click", () => {

    const nomeTratado = nomeInput.value.trim();

    if (!nomeTratado) {
        saida.textContent = "Digite um nome válido.";
        saida.style.color = "red";
        return;
    }

    // Manipulação de string (primeira letra maiúscula)
    const nomeFormatado =
        nomeTratado.charAt(0).toUpperCase() +
        nome.slice(1).toLowerCase();

    saida.textContent = `Bem-vindo(a), ${nomeFormatado}!`;
    saida.style.color = "green";
});

// ============================
// LIMPAR
// ============================

limpar.addEventListener("click", () => {
    nomeInput.value = "";
    qtd.textContent = "0";
    saida.textContent = "";
    enviar.disabled = true;Tratado
});