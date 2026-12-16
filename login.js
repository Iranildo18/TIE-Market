const formulario = document.getElementById("formLogin");

formulario.addEventListener("submit", function(event) {

    // Verifica se os campos foram preenchidos
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (email === "" || senha === "") {
        event.preventDefault();
        alert("Preencha todos os campos!");
        return;
    }

    // Verifica o tamanho da senha
    if (senha.length < 6) {
        event.preventDefault();
        alert("A senha deve ter pelo menos 6 caracteres!");
        return;
    }

    // o formulário será enviado para o PHP.
});
