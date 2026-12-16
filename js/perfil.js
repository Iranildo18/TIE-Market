const CAMPOS_EDITAVEIS = [
    "nome",
    "email",
    "contato",
    "nascimento",
    "endereco"
];

const CHAVE_PERFIL = "dadosPerfil";

function obterUsuarioLogado() {
    try {
        return JSON.parse(sessionStorage.getItem("usuarioLogado") || "null");
    } catch {
        return null;
    }
}

function obterDataExibicao(data) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(data || "")) {
        const [ano, mes, dia] = data.split("-");
        return `${dia}/${mes}/${ano}`;
    }
    return data || "";
}

function obterDataSalva(data) {
    const brasileira = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(data || "");
    if (brasileira) {
        return `${brasileira[3]}-${brasileira[2]}-${brasileira[1]}`;
    }
    return data || "";
}

function lerPerfilAnterior() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_PERFIL) || "{}");
    } catch {
        return {};
    }
}

function primeiroValor(...valores) {
    return valores.find(valor => typeof valor === "string" && valor.trim() !== "")?.trim() || "";
}

function formatarCpf(valor) {
    const digitos = String(valor || "").replace(/\D/g, "");
    return digitos.length === 11
        ? digitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4")
        : String(valor || "");
}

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
    const cpfVazio = cpf && cpf.value.trim() === "";
    if (cpf) {
        cpf.readOnly = !cpfVazio;
        cpf.style.backgroundColor = cpfVazio ? "#ffffff" : "";
    }

    mostrarMensagem(
        cpfVazio
            ? "Edição liberada. Informe o CPF uma única vez; depois ele ficará bloqueado."
            : "Edição liberada. Altere os dados desejados.",
        "info"
    );
}

function salvarPerfil() {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const contato = document.getElementById("contato").value.trim();

    if (nome === "" || email === "" || contato === "") {
        mostrarMensagem("Preencha nome, e-mail e contato.", "erro");
        return;
    }

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {
        mostrarMensagem("Digite um e-mail válido.", "erro");
        return;
    }

    const nascimento = obterDataSalva(
        document.getElementById("nascimento").value.trim()
    );
    if (nascimento && !/^\d{4}-\d{2}-\d{2}$/.test(nascimento)) {
        mostrarMensagem("Informe a data de nascimento no formato DD/MM/AAAA.", "erro");
        return;
    }

    const cpfCampo = document.getElementById("cpf");
    const cpfInformado = cpfCampo.value.replace(/\D/g, "");
    if (cpfInformado && cpfInformado.length !== 11) {
        mostrarMensagem("Informe um CPF com 11 números.", "erro");
        return;
    }

    const usuarioLogado = obterUsuarioLogado();
    const usuarios = window.TIEAuth?.lerUsuarios() || [];
    const indiceUsuario = usuarios.findIndex(
        usuario => usuario.email?.toLowerCase() === usuarioLogado?.email?.toLowerCase()
    );
    const cpfAnterior = indiceUsuario >= 0
        ? String(usuarios[indiceUsuario].cpf || usuarios[indiceUsuario].CPF || "").replace(/\D/g, "")
        : "";
    if (cpfAnterior && cpfInformado && cpfAnterior !== cpfInformado) {
        mostrarMensagem("O CPF não pode ser alterado.", "erro");
        cpfCampo.value = formatarCpf(cpfAnterior);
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

    if (indiceUsuario >= 0) {
        const emailsEmUso = usuarios.some((usuario, indice) =>
            indice !== indiceUsuario && usuario.email?.toLowerCase() === email.toLowerCase()
        );
        if (emailsEmUso) {
            mostrarMensagem("Este e-mail já está sendo usado por outra conta.", "erro");
            return;
        }

        usuarios[indiceUsuario] = {
            ...usuarios[indiceUsuario],
            nome,
            email: email.toLowerCase(),
            cpf: cpfAnterior || cpfInformado || dadosPerfil.cpf?.replace(/\D/g, "") || "",
            telefone: contato,
            data_nascimento: nascimento,
            endereco: dadosPerfil.endereco
        };
        window.TIEAuth.salvarUsuarios(usuarios);
        sessionStorage.setItem("usuarioLogado", JSON.stringify({
            ...usuarioLogado,
            nome,
            email: email.toLowerCase()
        }));
    } else {
        // Mantém compatibilidade com o perfil de demonstração sem conta cadastrada.
        localStorage.setItem(CHAVE_PERFIL, JSON.stringify({
            ...dadosPerfil,
            cpf: cpfInformado,
            nascimento
        }));
    }

    cpfCampo.value = formatarCpf(cpfAnterior || cpfInformado);
    cpfCampo.readOnly = true;
    cpfCampo.style.backgroundColor = "";

    mostrarMensagem("Perfil atualizado com sucesso!", "sucesso");
}

function carregarPerfil() {
    const usuarioLogado = obterUsuarioLogado();
    const usuarios = window.TIEAuth?.lerUsuarios() || [];
    const usuario = usuarios.find(
        conta => conta.email?.toLowerCase() === usuarioLogado?.email?.toLowerCase()
    );

    const perfilAnterior = lerPerfilAnterior();
    if (usuario) {
        const email = primeiroValor(usuario.email);
        let contato = primeiroValor(
            usuario.telefone,
            usuario.contato,
            usuario.celular,
            usuario.phone,
            perfilAnterior.contato
        );
        if (contato.toLowerCase() === email.toLowerCase()) {
            contato = primeiroValor(perfilAnterior.contato);
            if (contato.toLowerCase() === email.toLowerCase()) contato = "";
        }

        document.getElementById("nome").value = usuario.nome || "";
        document.getElementById("cpf").value = formatarCpf(primeiroValor(usuario.cpf, usuario.CPF, perfilAnterior.cpf));
        document.getElementById("email").value = email;
        document.getElementById("contato").value = contato;
        document.getElementById("nascimento").value = obterDataExibicao(
            primeiroValor(
                usuario.data_nascimento,
                usuario.dataNascimento,
                usuario.data_nasc,
                usuario.nascimento,
                perfilAnterior.data_nascimento,
                perfilAnterior.dataNascimento,
                perfilAnterior.nascimento
            )
        );
        document.getElementById("endereco").value = primeiroValor(
            usuario.endereco,
            usuario.endereco_completo,
            usuario.address,
            perfilAnterior.endereco
        );

        const dadosFaltantes = [];
        if (!document.getElementById("cpf").value) dadosFaltantes.push("CPF");
        if (!document.getElementById("nascimento").value) dadosFaltantes.push("data de nascimento");
        if (!document.getElementById("endereco").value) dadosFaltantes.push("endereço");

        if (dadosFaltantes.length) {
            mostrarMensagem(
                `Não encontramos ${dadosFaltantes.join(", ")} salvos nesta conta. Clique em “Editar Perfil” para completar os dados.`,
                "info"
            );
        }
    } else {
        const dadosSalvos = localStorage.getItem(CHAVE_PERFIL);
        if (dadosSalvos) {
            try {
                const dadosPerfil = JSON.parse(dadosSalvos);
                CAMPOS_EDITAVEIS.forEach(id => {
                    const campo = document.getElementById(id);
                    if (campo && dadosPerfil[id] !== undefined) campo.value = dadosPerfil[id];
                });
            } catch {
                localStorage.removeItem(CHAVE_PERFIL);
            }
        }
    }

    const cpf = document.getElementById("cpf");

    if (cpf) {
        cpf.readOnly = cpf.value.trim() !== "";
        cpf.placeholder = cpf.readOnly ? "CPF cadastrado" : "Informe o CPF uma única vez";
    }
}

document.addEventListener("DOMContentLoaded", carregarPerfil);
