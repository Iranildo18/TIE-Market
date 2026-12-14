const CAMPOS_EDITAVEIS = [
    "nome",
    "email",
    "contato",
    "nascimento",
    "endereco"
];

const CHAVE_PERFIL = "dadosPerfil";

function mostrarMensagem(texto, tipo) {
    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = texto;
    mensagem.className =
        `mensagem-perfil mensagem-perfil--${tipo} visivel`;
}

function editarPerfil() {
    CAMPOS_EDITAVEIS.forEach(id => {
        const campo = document.getElementById(id);

        if (campo) {
            campo.readOnly = false;
            campo.style.backgroundColor = "#ffffff";
        }
    });

    const cpf = document.getElementById("cpf");

    if (cpf) {
        cpf.readOnly = true;
    }

    mostrarMensagem("Edição liberada. Altere os dados desejados.", "info");
}

function salvarPerfil() {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const contato = document.getElementById("contato").value.trim();

    if (nome === "" || email === "" || contato === "") {
        alert("Preencha nome, e-mail e contato.");
        return;
    }

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {
        alert("Digite um e-mail válido.");
        return;
    }

    const dadosPerfil = {};

    CAMPOS_EDITAVEIS.forEach(id => {
        const campo = document.getElementById(id);

        if (campo) {
            dadosPerfil[id] = campo.value.trim();
            campo.readOnly = true;
            campo.style.backgroundColor = "";
        }
    });

    localStorage.setItem(CHAVE_PERFIL, JSON.stringify(dadosPerfil));

    const cpf = document.getElementById("cpf");

    if (cpf) {
        cpf.readOnly = true;
    }

    mostrarMensagem("Perfil atualizado com sucesso!", "sucesso");
}

function carregarPerfil() {
    const dadosSalvos = localStorage.getItem(CHAVE_PERFIL);

    if (dadosSalvos) {
        try {
            const dadosPerfil = JSON.parse(dadosSalvos);

            CAMPOS_EDITAVEIS.forEach(id => {
                const campo = document.getElementById(id);

                if (campo && dadosPerfil[id] !== undefined) {
                    campo.value = dadosPerfil[id];
                }
            });
        } catch {
            localStorage.removeItem(CHAVE_PERFIL);
        }
    }

    const cpf = document.getElementById("cpf");

    if (cpf) {
        cpf.readOnly = true;
    }
}

document.addEventListener("DOMContentLoaded", carregarPerfil);