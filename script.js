let pontos = 0;
let respostas = 0;
let totalPerguntas = 3;

function responder(botao, correta){

 let pergunta = botao.parentElement;

 if(pergunta.classList.contains("respondida")){
 return;
 }

 pergunta.classList.add("respondida");

 respostas++;

 if(correta){
 pontos++;
 botao.style.backgroundColor = "green";
 }else{
 botao.style.backgroundColor = "red";
 }

 atualizarBarra();
}

function atualizarBarra(){

 let porcentagem = (respostas / totalPerguntas) * 100;

 document.getElementById("progresso").style.width =
 porcentagem + "%";
}

function mostrarResultado(){

 let resultado = document.getElementById("resultado");

 if(respostas < totalPerguntas){
 resultado.innerHTML =
 " Responda todas as perguntas primeiro!";
 return;
 }

 resultado.innerHTML =
 ` Você acertou ${pontos} de ${totalPerguntas}perguntas!;
}