function editarPerfil() {

    const campos = document.querySelectorAll(".info input");

    campos.forEach(campo => {

        if (campo.id !== "") {

            campo.readOnly = false;
           campo.style.backgroundColor = "#ffffff";

        }

    });

    document.getElementById("mensagem").innerHTML =
    " Perfil em modo de edição";

}

function salvarPerfil() {

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const contato = document.getElementById("contato").value.trim();

    if(nome === "" || email === "" || contato === "") {

        alert("Preencha os campos obrigatórios.");
        return;

    }

    if(!email.includes("@")) {

        alert("Digite um e-mail válido.");
        return;

    }

    const campos = document.querySelectorAll(".info input");

    campos.forEach(campo => {

        campo.readOnly = true;
       campo.style.backgroundColor = "#ffffff";
    });

    document.getElementById("mensagem").innerHTML =
    "Perfil atualizado com sucesso!";

}