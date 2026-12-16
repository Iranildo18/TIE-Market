document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formLogin");
    const elementoMensagem = document.getElementById("mensagemLogin");
    const mensagem = new URLSearchParams(window.location.search);

    const mostrarMensagem = texto => {
        elementoMensagem.textContent = texto;
        elementoMensagem.hidden = false;
    };

    if (mensagem.get("cadastro") === "sucesso") {
        mostrarMensagem("Cadastro realizado. Faça login para continuar.");
        window.history.replaceState({}, document.title, window.location.pathname);
    }

    formulario?.addEventListener("input", () => {
        elementoMensagem.hidden = true;
        elementoMensagem.textContent = "";
    });

    formulario?.addEventListener("submit", async (evento) => {
        evento.preventDefault();
        const identificador = document.getElementById("email").value.trim().toLowerCase();
        const senha = document.getElementById("senha").value;

        if (!identificador || !senha) {
            mostrarMensagem("Preencha o usuário/e-mail e a senha.");
            return;
        }

        // Conta administrativa de demonstração. Não protege dados reais.
        if (identificador === "admin" && senha === "admin") {
            sessionStorage.setItem("usuarioLogado", JSON.stringify({
                nome: "Administrador",
                email: "admin",
                tipo: "admin"
            }));
            window.location.href = "pages/dashboard.html";
            return;
        }

        const usuarios = window.TIEAuth.lerUsuarios();
        const usuario = usuarios.find(conta => conta.email?.toLowerCase() === identificador);
        if (!usuario) {
            mostrarMensagem("E-mail ou senha incorretos. Se ainda não tem conta, faça seu cadastro.");
            return;
        }

        try {
            let senhaValida = await window.TIEAuth.conferirSenha(senha, usuario);

            // Migra a senha de um cadastro antigo salvo pelo protótipo anterior.
            if (!senhaValida && !usuario.senhaHash && usuario.senha === senha) {
                const credencial = await window.TIEAuth.criarCredencial(senha);
                delete usuario.senha;
                Object.assign(usuario, credencial);
                window.TIEAuth.salvarUsuarios(usuarios);
                senhaValida = true;
            }

            if (!senhaValida) {
                mostrarMensagem("E-mail ou senha incorretos.");
                return;
            }

            sessionStorage.setItem("usuarioLogado", JSON.stringify({
                nome: usuario.nome,
                email: usuario.email,
                tipo: "cliente"
            }));
            window.location.href = "produtos.html";
        } catch (erro) {
            mostrarMensagem(erro.message || "Não foi possível validar o login neste navegador.");
        }
    });
});
