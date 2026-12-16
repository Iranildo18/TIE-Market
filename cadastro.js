const formulario = document.getElementById("formCadastro");

formulario.addEventListener("submit", function(event) {

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    if (nome === "" || email === "" || senha === "" || confirmarSenha === "") {
        event.preventDefault();
        alert("Preencha todos os campos obrigatórios!");
        return;
    }

    if (senha.length < 6) {
        event.preventDefault();
        alert("A senha deve ter pelo menos 6 caracteres!");
        return;
    }

    if (senha !== confirmarSenha) {
        event.preventDefault();
        alert("As senhas não são iguais!");
        return;
    }

});
