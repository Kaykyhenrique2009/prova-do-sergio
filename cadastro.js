document.getElementById("btnVoltar").addEventListener("click", function() {
    window.location.href = "index.html";
});

document.getElementById("btnSalvar").addEventListener("click", function(e) {
    e.preventDefault();

    document.getElementById("erro-senha").textContent = "";
    document.getElementById("erro-confirmar").textContent = "";

    var nome = document.getElementById("nome").value.trim();
    var email = document.getElementById("email").value.trim();
    var telefone = document.getElementById("telefone").value.trim();
    var nomeMae = document.getElementById("nomeMae").value.trim();
    var nomePai = document.getElementById("nomePai").value.trim();
    var endereco = document.getElementById("endereco").value.trim();
    var numero = document.getElementById("numero").value.trim();
    var cidade = document.getElementById("cidade").value.trim();
    var estado = document.getElementById("estado").value.trim();
    var pais = document.getElementById("pais").value.trim();
    var situacao = document.getElementById("situacao").value;
    var escola = document.getElementById("escola").value;
    var senha = document.getElementById("senha").value;
    var confirmar = document.getElementById("confirmarSenha").value;

    var valido = true;

    if (!nome || !email || !telefone || !nomeMae || !nomePai || !endereco || !numero || !cidade || !estado || !pais || !situacao || !escola || !senha || !confirmar) {
        alert("Preencha todos os campos obrigatórios!");
        valido = false;
    }

    if (valido && !email.includes("@")) {
        document.getElementById("erro-email").textContent = "O e-mail deve conter @.";
        valido = false;
    }

    if (valido && (senha.length < 8 || !/[A-Z]/.test(senha))) {
        document.getElementById("erro-senha").textContent = "A senha deve ter no mínimo 8 caracteres e uma letra maiúscula.";
        valido = false;
    }

    if (valido && senha !== confirmar) {
        document.getElementById("erro-confirmar").textContent = "As senhas não coincidem.";
        valido = false;
    }

    if (valido) {
        alert("Inscrição salva com sucesso!");
        window.location.href = "index.html";
    }
});