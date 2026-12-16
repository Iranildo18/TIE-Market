document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formLogin");
    const params = new URLSearchParams(window.location.search);
    const errors = {
        credenciais: "E-mail ou senha incorretos.",
        campos: "Preencha o e-mail e a senha.",
        banco: "Não foi possível acessar o banco de dados."
    };
    const error = params.get("erro");
    if (error && errors[error]) alert(errors[error]);

    form?.addEventListener("submit", event => {
        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;
        if (!email || !senha) {
            event.preventDefault();
            alert("Preencha o e-mail e a senha.");
            return;
        }
        if (senha.length < 6) {
            event.preventDefault();
            alert("A senha deve ter pelo menos 6 caracteres.");
        }
    });
});
