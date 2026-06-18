<<<<<<< HEAD
document.getElementById("btnCadastro").addEventListener("click", function() {
    window.location.href = "cadastro.html";
});
=======
var form = document.getElementById("formEnem");

form.addEventListener("submit", function(evento) {
    evento.preventDefault();

    var email = document.getElementById("email").value;
    var senha = document.getElementById("senha").value;
    var confirmarSenha = document.getElementById("confirmarSenha").value;
    document.querySelectorAll(".erro").forEach(function(e) { e.remove(); });

    if (email.indexOf("@") === -1) {
        mostrarErro("email", "O e-mail deve conter @.");
    }

    else if (senha.length < 8 || senha === senha.toLowerCase()) {
        mostrarErro("senha", "A senha deve ter 8 caracteres e uma letra maiúscula.");
    }

    else if (confirmarSenha !== senha) {
        mostrarErro("confirmarSenha", "As senhas não coincidem.");
    }

    else {
        alert("Inscrição salva com sucesso!");
        window.location.href = "index.html";
    }
});
function mostrarErro(id, mensagem) {
    var campo = document.getElementById(id);
    var erro = document.createElement("span");
    erro.className = "erro";
    erro.style.color = "red";
    erro.innerText = mensagem;
    campo.after(erro);
}
>>>>>>> 9a97600e13200a3430931626fa0960ff654aee2e
