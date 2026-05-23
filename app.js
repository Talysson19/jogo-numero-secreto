let numeroSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


function exibirNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate: 1.2});

}
 mensagemInicial();

function verificarChute() {
    let chute = parseInt(document.querySelector('input').value);
    
    if (chute == numeroSecreto) {
        if (tentativas == 1) {
            mensagemDeVitoria = `Incrível! Você acertou o número secreto ${numeroSecreto} de primeira!`;
        }else {
             mensagemDeVitoria = `Parabéns! Você acertou o número secreto ${numeroSecreto} em ${tentativas} tentativas!`;
        }
        exibirNaTela('h1', 'Parabéns!');
        exibirNaTela('p', mensagemDeVitoria);

        document.getElementById('reiniciar').removeAttribute('disabled'); 

    }else if (chute < numeroSecreto) {
        exibirNaTela('h1', 'Tente novamente!');
        exibirNaTela('p', 'O número secreto é maior do que o seu chute. Tente novamente!');
        limparCampoDeChute();
        
    }else if (chute > numeroSecreto) {
        exibirNaTela('h1', 'Tente novamente!');
        exibirNaTela('p', 'O número secreto é menor do que o seu chute. Tente novamente!');
        limparCampoDeChute();
        
    }else {
        exibirNaTela('h1', 'Valor inválido!');
        exibirNaTela('p', 'Por favor, digite um número entre 1 e 100.');
        limparCampoDeChute();
    }
      tentativas++;
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementos = numeroSorteados.length;

    if (quantidadeDeElementos == numeroLimite) {
        numeroSorteados = [];
    }

    if(numeroSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    }else {
        numeroSorteados.push(numeroEscolhido);
        console.log(numeroSorteados);
        return numeroEscolhido;
    }
}

function limparCampoDeChute() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampoDeChute();
    tentativas = 1;
    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
}

function mensagemInicial(){
    exibirNaTela('h1', 'Jogo do Número Secreto');
    exibirNaTela('p', 'Tente adivinhar o número secreto entre 1 e 10!');
}




