# TIE Market

O **TIE Market** é um projeto acadêmico de mercado virtual. A proposta é demonstrar o fluxo básico de uma loja online: consultar produtos, montar um carrinho, finalizar uma compra e acompanhar o histórico.

## Apresentação

O site foi construído com **HTML, CSS e JavaScript**. Ele reúne páginas para clientes e um dashboard demonstrativo para administração.

### Funcionalidades

- Página inicial com ofertas e destaques.
- Catálogo de produtos, categorias e promoções.
- Cadastro e login de demonstração.
- Carrinho com controles de quantidade.
- Finalização de compra com resumo do pedido.
- Histórico de compras e edição do perfil.
- Dashboard com indicadores calculados a partir dos pedidos guardados no navegador.

## Como executar

1. Abra a pasta do projeto no Visual Studio Code.
2. Inicie um servidor local, por exemplo, usando a extensão **Live Server**.
3. Abra `index.html` pelo endereço local fornecido pelo servidor.
4. Cadastre uma conta para experimentar o fluxo de cliente.

Use `localhost` ou HTTPS. Abrir os arquivos diretamente pelo explorador pode impedir o funcionamento de alguns recursos de segurança do navegador usados pelo cadastro.

## Como usar

1. Se ainda não tiver uma conta, acesse **Cadastro** e preencha seus dados.
2. Acesse **Login** e entre com o e-mail e a senha cadastrados. Se já tiver conta, comece por aqui.
3. Em **Produtos**, **Categorias** ou **Promoções**, adicione itens ao carrinho.
4. No carrinho, ajuste as quantidades e escolha **Finalizar Compra**.
5. Preencha os dados da entrega e a forma de pagamento para confirmar o pedido.
6. Consulte a compra em **Histórico**. Em **Perfil**, é possível atualizar os dados permitidos.

Para visualizar o dashboard demonstrativo, use o usuário `admin` e a senha `admin` na tela de login.

## Observações sobre os dados

- Este protótipo não está conectado a um servidor ou banco de dados.
- Contas, carrinho, perfil e pedidos ficam no armazenamento local do navegador (`localStorage`); a sessão de login fica no `sessionStorage`.
- Os dados ficam limitados ao mesmo navegador, perfil e endereço do site. Eles não são compartilhados entre visitantes ou dispositivos e podem ser apagados pelo navegador.
- O dashboard mostra somente os dados disponíveis naquele navegador.
- O acesso `admin/admin` é apenas para demonstração e não protege dados reais. Não use o projeto para armazenar informações privadas.
- Os arquivos PHP e SQL existentes no repositório não fazem parte do fluxo atual do site.

## Organização dos arquivos

```text
.
├── index.html              # Página inicial
├── produtos.html           # Catálogo
├── categorias.html         # Categorias
├── promocoes.html          # Ofertas
├── carrinho.html           # Carrinho de compras
├── cadastro.html           # Cadastro demonstrativo
├── login.html              # Login demonstrativo
├── pages/                  # Perfil, histórico, checkout e dashboard
├── css/                    # Estilos gerais
├── js/                     # Lógica e dados locais da demonstração
└── img/                    # Imagens e logotipos
```
