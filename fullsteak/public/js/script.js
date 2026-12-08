
// Define o endereco base da API criada no Back-end.
const API_URL = '/api/produtos';

// Guarda referencias dos elementos HTML que serao utilizados.
const formProduto = document.getElementById('formProduto');
const produtoId = document.getElementById('produtoId');
const nome = document.getElementById('nome');
const descricao = document.getElementById('descricao');
const preco = document.getElementById('preco');
const listaProdutos = document.getElementById('listaProdutos');
const mensagem = document.getElementById('mensagem');
const tituloFormulario = document.getElementById('tituloFormulario');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');
const btnAtualizar = document.getElementById('btnAtualizar');

// Controla se o formulario esta sendo editado.
let estaEditando = false;

// Exibe uma mensagem na pagina.
function mostrarMensagem(texto, tipo = 'sucesso') {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

// Limpa o formulario e volta ao modo de cadastro.
function limparFormulario() {
    formProduto.reset();
    produtoId.value = '';
    estaEditando = false;
    tituloFormulario.textContent = 'Novo produto';
    btnSalvar.textContent = 'Cadastrar produto';
    btnCancelar.hidden = true;
}

// GET: consulta todos os produtos na API.
async function listarProdutos() {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error('Nao foi possivel consultar os produtos.');
        }

        const produtos = await resposta.json();
        listaProdutos.innerHTML = '';

        if (produtos.length === 0) {
            const linha = document.createElement('tr');
            const coluna = document.createElement('td');

            coluna.colSpan = 5;
            coluna.textContent = 'Nenhum produto cadastrado.';

            linha.appendChild(coluna);
            listaProdutos.appendChild(linha);
            return;
        }

        produtos.forEach((produto) => {
            const linha = document.createElement('tr');

            [produto.id, produto.nome, produto.descricao || '-', formatarPreco(produto.preco)]
                .forEach((valor) => {
                    const coluna = document.createElement('td');
                    coluna.textContent = valor;
                    linha.appendChild(coluna);
                });

            const colunaAcoes = document.createElement('td');
            const grupoBotoes = document.createElement('div');

            grupoBotoes.className = 'acoes';

            const botaoEditar = document.createElement('button');
            botaoEditar.textContent = 'Editar';
            botaoEditar.type = 'button';
            botaoEditar.addEventListener('click', () => prepararEdicao(produto));

            const botaoExcluir = document.createElement('button');
            botaoExcluir.textContent = 'Excluir';
            botaoExcluir.type = 'button';
            botaoExcluir.className = 'excluir';
            botaoExcluir.addEventListener('click', () => excluirProduto(produto.id));

            grupoBotoes.append(botaoEditar, botaoExcluir);
            colunaAcoes.appendChild(grupoBotoes);
            linha.appendChild(colunaAcoes);

            listaProdutos.appendChild(linha);
        });

    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

// DELETE: solicita a exclusao de um produto.
async function excluirProduto(id) {
    const confirmou = window.confirm('Deseja realmente excluir este produto?');

    if (!confirmou) return;

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'Erro ao excluir produto.');
        }

        await listarProdutos();

    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

// Converte o preco para o formato monetario brasileiro.
function formatarPreco(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// POST ou PUT: envia os dados do formulario para API.
formProduto.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dadosProduto = {
        nome: nome.value.trim(),
        descricao: descricao.value.trim(),
        preco: Number(preco.value)
    };

    const url = estaEditando
        ? `${API_URL}/${produtoId.value}`
        : API_URL;

    const metodo = estaEditando ? 'PUT' : 'POST';

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosProduto)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.mensagem || resultado.erro || 'Erro ao salvar produto.');
        }

        mostrarMensagem(resultado.mensagem || 'Produto salvo com sucesso!');

        limparFormulario();
        await listarProdutos();

    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
});

// Prepara o formulario para editar um produto.
function prepararEdicao(produto) {
    estaEditando = true;
    produtoId.value = produto.id;
    nome.value = produto.nome;
    descricao.value = produto.descricao || '';
    preco.value = Number(produto.preco).toFixed(2);

    tituloFormulario.textContent = 'Editar produto';
    btnSalvar.textContent = 'Salvar alterações';
    btnCancelar.hidden = false;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Botao para cancelar a edicao.
btnCancelar.addEventListener('click', limparFormulario);

// Botao para atualizar a lista.
btnAtualizar.addEventListener('click', listarProdutos);

// Carrega os produtos quando a pagina inicia.
listarProdutos();
