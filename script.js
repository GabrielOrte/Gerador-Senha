let slider = document.querySelector("#slider");
let button = document.querySelector("#button");

let tamanho = document.querySelector("#valor");
let password = document.querySelector("#password");

let containerSenha = document.querySelector("#container_senha");

let charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";
let novasenha = "";

tamanho.innerHTML = slider.value;

slider.oninput = function(){
    tamanho.innerHTML = this.value;
}

button.addEventListener("click", gerarSenha); 

function gerarSenha(){
    let pass = "";
    for(let i = 0, n = charset.length; i < slider.value; ++i){
        pass += charset.charAt(Math.floor(Math.random() * n))
    }
    containerSenha.classList.remove("hide");
    password.innerText = pass;
    novasenha = pass;
}

function copy(){
    alert("Senha copiada com sucesso")
    navigator.clipboard.writeText(novasenha);
}