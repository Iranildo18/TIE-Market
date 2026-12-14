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

    // Migra a conta salva pelo cadastro antigo, atribuindo perfil de cliente.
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

const formulario = document.getElementById("formCadastro");

formulario.addEventListener("submit", event => {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const telefone = document.getElementById("telefone").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    if (!nome || !email || !telefone || !senha || !confirmarSenha) {
        mostrarToast("Preencha todos os campos.");
        return;
    }

    if (senha.length < 6) {
        mostrarToast("A senha deve ter pelo menos 6 caracteres.");
        return;
    }

    if (senha !== confirmarSenha) {
        mostrarToast("As senhas não são iguais.");
        return;
    }

    const usuarios = obterUsuarios();

    if (usuarios.some(usuario => usuario.email === email)) {
        mostrarToast("Já existe uma conta cadastrada com esse e-mail.");
        return;
    }

    usuarios.push({
        nome,
        email,
        telefone,
        senha,
        tipo: "cliente"
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mostrarToast("Cadastro realizado! Redirecionando para o login...");
    formulario.reset();

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1800);
});