
const anoNascimento = 2003;

const anoAtual = new Date().getFullYear();

const idade = anoAtual - anoNascimento;

const formulario = document.getElementById("formContato");

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

document.getElementById("idade").textContent = idade;

//Formulario
formulario.addEventListener("submit", function(event){

    //Impede o reload da pagina
    event.preventDefault();

    //Pegando os valores dos campos
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    //Verifica se existe campo vazio
    if(nome === "" || email === "" || mensagem === ""){
        alert("Todos os campos devem ser preenchidos!");
        return;
    }

    //Validacao de email

    if(!regexEmail.test(email)){
        alert("Digite um e-mail válido!");
        return;
    }

    alert("Mensagem enviada com sucesso!");

    //Limpa os campos
    formulario.reset();

});