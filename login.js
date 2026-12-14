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

        if (Array.isArray(usuarios)) {
            return usuarios;
        }
    } catch {
        // Se os dados estiverem inválidos, inicia uma lista vazia.
    }

    // Migra a conta salva pelo cadastro antigo como cliente.
    try {
        const usuarioAntigo = JSON.parse(localStorage.getItem("usuario"));

        if (usuarioAntigo) {
            const usuarios = [{ ...usuarioAntigo, tipo: "cliente" }];
            localStorage.setItem("usuarios", JSON.stringify(usuarios));
            localStorage.removeItem("usuario");
            return usuarios;
        }
    } catch {
        // Ignora dados antigos inválidos.
    }

    return [];
}

const formulario = document.getElementById("formLogin");

formulario.addEventListener("submit", event => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const senha = document.getElementById("senha").value;

    if (!email || !senha) {
        mostrarToast("Preencha todos os campos.");
        return;
    }

    if (senha.length < 6) {
        mostrarToast("A senha deve ter pelo menos 6 caracteres.");
        return;
    }

    const usuario = obterUsuarios().find(
        conta => conta.email === email && conta.senha === senha
    );

    if (!usuario) {
        mostrarToast("E-mail ou senha incorretos.");
        return;
    }

    // Guarda somente os dados necessários para identificar a sessão.
    sessionStorage.setItem("usuarioLogado", JSON.stringify({
        nome: usuario.nome,
        email: usuario.email,
        tipo: usuario.tipo || "cliente"
    }));

    mostrarToast("Login realizado com sucesso!");

    setTimeout(() => {
        if (usuario.tipo === "admin") {
            window.location.href = "pages/dashboard.html";
        } else {
            window.location.href = "produtos.html";
        }
    }, 1000);
});