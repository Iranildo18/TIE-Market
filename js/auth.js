// Autenticação de demonstração: as contas ficam neste navegador, sem servidor.
(() => {
    const CHAVE_USUARIOS = "usuarios";
    const ITERACOES = 120000;

    function lerUsuarios() {
        try {
            const lista = JSON.parse(localStorage.getItem(CHAVE_USUARIOS) || "null");
            if (Array.isArray(lista) && lista.length > 0) return lista;
            const usuarioAntigo = JSON.parse(localStorage.getItem("usuario") || "null");
            if (usuarioAntigo && typeof usuarioAntigo === "object") return [usuarioAntigo];
            return Array.isArray(lista) ? lista : [];
        } catch {
            return [];
        }
    }

    function salvarUsuarios(usuarios) {
        localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(usuarios));
        localStorage.removeItem("usuario");
    }

    function paraBase64(bytes) {
        return btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(""));
    }

    function deBase64(texto) {
        return Uint8Array.from(atob(texto), caractere => caractere.charCodeAt(0));
    }

    async function criarCredencial(senha) {
        if (!window.crypto?.subtle) {
            throw new Error("Seu navegador não oferece suporte à proteção local da senha. Abra o site por localhost ou HTTPS.");
        }
        const salt = window.crypto.getRandomValues(new Uint8Array(16));
        const chave = await window.crypto.subtle.importKey(
            "raw", new TextEncoder().encode(senha), "PBKDF2", false, ["deriveBits"]
        );
        const resultado = await window.crypto.subtle.deriveBits(
            { name: "PBKDF2", salt, iterations: ITERACOES, hash: "SHA-256" }, chave, 256
        );
        return { senhaSalt: paraBase64(salt), senhaHash: paraBase64(new Uint8Array(resultado)) };
    }

    async function conferirSenha(senha, usuario) {
        if (!usuario?.senhaSalt || !usuario?.senhaHash || !window.crypto?.subtle) return false;
        const chave = await window.crypto.subtle.importKey(
            "raw", new TextEncoder().encode(senha), "PBKDF2", false, ["deriveBits"]
        );
        const resultado = await window.crypto.subtle.deriveBits(
            {
                name: "PBKDF2",
                salt: deBase64(usuario.senhaSalt),
                iterations: ITERACOES,
                hash: "SHA-256"
            }, chave, 256
        );
        return paraBase64(new Uint8Array(resultado)) === usuario.senhaHash;
    }

    window.TIEAuth = { lerUsuarios, salvarUsuarios, criarCredencial, conferirSenha };
})();
