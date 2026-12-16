document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formCadastro");
    if (!formulario) return;

    formulario.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const telefone = document.getElementById("telefone").value.trim();
        const cpf = document.getElementById("cpf").value.replace(/\D/g, "");
        const nascimento = document.getElementById("data_nascimento").value;
        const endereco = document.getElementById("endereco").value.trim();
        const senha = document.getElementById("senha").value;
        const confirmarSenha = document.getElementById("confirmarSenha").value;

        if (!nome || !email || !telefone || !cpf || !nascimento || !endereco || !senha || !confirmarSenha) {
            alert("Preencha todos os campos obrigatórios.");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Digite um e-mail válido.");
            return;
        }
        if (cpf.length !== 11) {
            alert("Informe um CPF com 11 números.");
            return;
        }
        if (senha.length < 6) {
            alert("A senha deve ter pelo menos 6 caracteres.");
            return;
        }
        if (senha !== confirmarSenha) {
            alert("As senhas não são iguais.");
            return;
        }

        const usuarios = window.TIEAuth.lerUsuarios();
        const cpfExistente = usuarios.some(usuario =>
            String(usuario.cpf || "").replace(/\D/g, "") === cpf
        );
        const emailExistente = usuarios.some(usuario => usuario.email?.toLowerCase() === email);
        if (cpfExistente || emailExistente) {
            alert("Este e-mail ou CPF já está cadastrado neste navegador.");
            return;
        }

        const botao = formulario.querySelector('button[type="submit"]');
        botao.disabled = true;
        try {
            const credencial = await window.TIEAuth.criarCredencial(senha);
            usuarios.push({
                nome,
                email,
                telefone,
                cpf,
                data_nascimento: nascimento,
                endereco,
                tipo: "cliente",
                ...credencial
            });
            window.TIEAuth.salvarUsuarios(usuarios);
            window.location.href = "login.html?cadastro=sucesso";
        } catch (erro) {
            alert(erro.message || "Não foi possível salvar o cadastro neste navegador.");
            botao.disabled = false;
        }
    });
});
