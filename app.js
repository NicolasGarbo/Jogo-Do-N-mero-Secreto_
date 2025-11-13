let listaDeSorteados = [];
let numeroMaximo = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 3.0; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function mensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela("p",`Escolha um Número entre 1 e ${numeroMaximo}`);
}

mensagemInicial()

function verificarChute(){
    let chute = document.querySelector("input").value;
    
    if(chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Acertou!');
        let palavratentativa = tentativas > 1 ? "tentativas" : "tentativa";
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavratentativa}`;
        exibirTextoNaTela("p",mensagemTentativas);
        document.getElementById("reiniciar").removeAttribute('disabled');
    } else{
        if(chute > numeroSecreto){
            exibirTextoNaTela("p","O numero secreto é menor");
        }else{
            exibirTextoNaTela("p","O numero secreto é maior");
        }
        tentativas++
        limparcampo()
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() *numeroMaximo + 1);
    let quantidadeDeNumerosNaLista = listaDeSorteados.length;
    if (quantidadeDeNumerosNaLista == numeroMaximo){
        listaDeSorteados = [];
    }
    if(listaDeSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    } else{
        listaDeSorteados.push(numeroEscolhido);
        console.log (listaDeSorteados);
        return numeroEscolhido;
    }
}

function limparcampo(){
    chute = document.querySelector("input")
    chute.value = ""
}

function novojogo(){
    numeroSecreto = gerarNumeroAleatorio();
    mensagemInicial()
    tentativas = 1
    limparcampo()
    document.getElementById("reiniciar").setAttribute('disabled',true)
}

