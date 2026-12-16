function mostrarToast(mensagem) {
    const toast = document.getElementById("toast");

    toast.textContent = mensagem;
    toast.classList.add("mostrar");

    setTimeout(() => {
        toast.classList.remove("mostrar");
    }, 3000);
}

function obterUsuarios() {
    try {
        const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

        if (Array.isArray(usuarios) && usuarios.length > 0) {
            return usuarios;
        }
    } catch {
        // Continua para tentar recuperar uma conta antiga.
    }

    // Compatibilidade com contas salvas pelo cadastro antigo.
    try {
        const usuarioAntigo = JSON.parse(localStorage.getItem("usuario"));

        if (usuarioAntigo) {
            const usuarios = [{
                ...usuarioAntigo,
                tipo: usuarioAntigo.tipo || "cliente"
            }];

            localStorage.setItem("usuarios", JSON.stringify(usuarios));
            localStorage.removeItem("usuario");
            return usuarios;
        }
    } catch {
        // Dados antigos inválidos não impedem o login administrador.
    }

    return [];
}

const formulario = document.getElementById("formLogin");

formulario.addEventListener("submit", event => {
    event.preventDefault();

    const usuarioDigitado = document
        .getElementById("email")
        .value
        .trim()
        .toLowerCase();

    const senha = document.getElementById("senha").value;

    if (!usuarioDigitado || !senha) {
        mostrarToast("Preencha todos os campos.");
        return;
    }

    // Acesso de demonstração do administrador.
    if (usuarioDigitado === "admin" && senha === "admin") {
        sessionStorage.setItem(
            "usuarioLogado",
            JSON.stringify({
                nome: "Administrador",
                email: "admin",
                tipo: "admin"
            })
        );

        mostrarToast("Acesso administrativo autorizado.");

        setTimeout(() => {
            window.location.href = "pages/dashboard.html";
        }, 800);

        return;
    }

    if (senha.length < 6) {
        mostrarToast("A senha deve ter pelo menos 6 caracteres.");
        return;
    }

    const usuario = obterUsuarios().find(conta =>
        conta.email.toLowerCase() === usuarioDigitado &&
        conta.senha === senha
    );

    if (!usuario) {
        mostrarToast("E-mail ou senha incorretos.");
        return;
    }

    sessionStorage.setItem(
        "usuarioLogado",
        JSON.stringify({
            nome: usuario.nome,
            email: usuario.email,
            tipo: usuario.tipo || "cliente"
        })
    );

    mostrarToast("Login realizado com sucesso!");

    setTimeout(() => {
        if (usuario.tipo === "admin") {
            window.location.href = "pages/dashboard.html";
        } else {
            window.location.href = "produtos.html";
        }
    }, 800);
});
