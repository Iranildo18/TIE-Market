const formulario = document.getElementById("formCadastro");

const parametros = new URLSearchParams(window.location.search);
const errosCadastro = {
    campos: "Preencha todos os campos.",
    email: "Digite um e-mail válido.",
    cpf: "Informe um CPF com 11 números.",
    senha: "A senha deve ter pelo menos 6 caracteres.",
    confirmacao: "As senhas não são iguais.",
    nascimento: "Informe uma data de nascimento válida.",
    duplicado: "Este e-mail ou CPF já está cadastrado.",
    banco: "Não foi possível salvar o cadastro no banco de dados."
};
const erroCadastro = parametros.get("erro");
if (erroCadastro && errosCadastro[erroCadastro]) {
    alert(errosCadastro[erroCadastro]);
}
if (parametros.get("cadastro") === "sucesso") {
    alert("Cadastro realizado. Faça login para continuar.");
}

formulario.addEventListener("submit", function(event) {

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;
    const telefone = document.getElementById("telefone").value.trim();
    const cpf = document.getElementById("cpf").value.replace(/\D/g, "");
    const nascimento = document.getElementById("data_nascimento").value;
    const endereco = document.getElementById("endereco").value.trim();

    if (nome === "" || email === "" || telefone === "" || cpf === "" ||
        nascimento === "" || endereco === "" || senha === "" || confirmarSenha === "") {
        event.preventDefault();
        alert("Preencha todos os campos obrigatórios!");
        return;
    }

    if (cpf.length !== 11) {
        event.preventDefault();
        alert("Informe um CPF com 11 números.");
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
