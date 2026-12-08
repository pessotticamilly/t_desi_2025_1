const API_URL = 'http://localhost:3033/produtos';
let produtoEditandoId = null;


// ==========================================
// GET - Buscar todos os produtos
// ==========================================
async function listarProdutos() {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error('Erro ao buscar produtos.');
        }

        const produtos = await resposta.json();
        const listaProdutos = document.getElementById('listaProdutos');

        listaProdutos.innerHTML = '';

        if (produtos.length === 0) {
            listaProdutos.innerHTML = `
                <tr>
                    <td colspan="5">Nenhum produto cadastrado.</td>
                </tr>
            `;
            return;
        }

        produtos.forEach(function(produto) {
            listaProdutos.innerHTML += `
                <tr>
                    <td>${produto.id}</td>
                    <td>${produto.nome}</td>
                    <td>${produto.descricao}</td>
                    <td>R$ ${Number(produto.preco).toFixed(2)}</td>
                    <td>
                        <button onclick="prepararEdicao(${produto.id})">
                            Editar
                        </button>

                        <button onclick="excluirProduto(${produto.id})">
                            Excluir
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (erro) {
        mostrarMensagem(erro.message, true);
    }
}

// ==========================================
// GET - Buscar produto por ID
// ==========================================
async function buscarProdutoPorId() {
    const id = document.getElementById('idBusca').value;
    const resultadoBusca = document.getElementById('resultadoBusca');

    if (!id) {
        resultadoBusca.textContent = 'Informe um ID.';
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/${id}`);
        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.mensagem || 'Erro ao buscar produto.');
        }

        // A API retorna um array na busca por ID.
        const produto = dados[0];

        if (!produto) {
            resultadoBusca.textContent = 'Produto não encontrado.';
            return;
        }

        resultadoBusca.innerHTML = `
            <p><strong>ID:</strong> ${produto.id}</p>
            <p><strong>Nome:</strong> ${produto.nome}</p>
            <p><strong>Descrição:</strong> ${produto.descricao}</p>
            <p><strong>Preço:</strong> R$ ${Number(produto.preco).toFixed(2)}</p>
        `;

    } catch (erro) {
        resultadoBusca.textContent = erro.message;
    }
}

// ==========================================
// POST - Cadastrar produto
// ==========================================
async function cadastrarProduto(dadosProduto) {
    const resposta = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dadosProduto)
    });
    
    if (!resposta.ok) {
        throw new Error(resultado.mensagem || 'Erro ao cadastrar produto.');
    }

    const resultado = await resposta.json();

    return resultado;
}

// ==========================================
// PUT - Atualizar produto
// ==========================================
async function atualizarProduto(id, dadosProduto) {
    const resposta = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dadosProduto)
    });
    
    if (!resposta.ok) {
        throw new Error(resultado.mensagem || 'Erro ao atualizar produto.');
    }
    
    const resultado = await resposta.json();
    
    return resultado;
}

// ==========================================
// DELETE - Excluir produto
// ==========================================
async function excluirProduto(id) {
    const confirmou = confirm('Deseja realmente excluir este produto?');

    if (!confirmou) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'Erro ao excluir produto.');
        }
        
        const resultado = await resposta.json();

        mostrarMensagem("Produto excluído com sucesso");
        listarProdutos();
    } catch (erro) {
        mostrarMensagem(erro.message, true);
    }
}

// ==========================================
// Preparar formulário para edição
// ==========================================
async function prepararEdicao(id) {
    try {
        const resposta = await fetch(`${API_URL}/${id}`);
        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.mensagem || 'Erro ao buscar produto.');
        }

        const produto = dados[0];

        if (!produto) {
            throw new Error('Produto não encontrado.');
        }

        produtoEditandoId = produto.id;

        document.getElementById('nome').value = produto.nome;
        document.getElementById('descricao').value = produto.descricao;
        document.getElementById('preco').value = produto.preco;

        document.getElementById('tituloFormulario').textContent = 'Editar produto';

        document.getElementById('botaoSalvar').textContent = 'Salvar alterações';

        document.getElementById('botaoCancelar').hidden = false;

        window.scrollTo(0, 0);

    } catch (erro) {
        mostrarMensagem(erro.message, true);
    }
}

// ==========================================
// Enviar formulário
// ==========================================
document.getElementById('formProduto').addEventListener('submit', async function(evento) {
    evento.preventDefault();

    const dadosProduto = {
        nome: document.getElementById('nome').value,
        descricao: document.getElementById('descricao').value,
        preco: Number(document.getElementById('preco').value)
    };

    try {
        // Se não existe ID, é um cadastro.
        if (produtoEditandoId === null) {
            await cadastrarProduto(dadosProduto);
            mostrarMensagem('Produto cadastrado com sucesso!');
        } else {
            // Se existe ID, é uma atualização.
            await atualizarProduto(produtoEditandoId, dadosProduto);
            mostrarMensagem('Produto atualizado com sucesso!');
        };

        limparFormulario();
        listarProdutos();
    } catch (erro) {
        mostrarMensagem(erro.message, true);
    };
});


// ==========================================
// Limpar formulário
// ==========================================
function limparFormulario() {
    document.getElementById('formProduto').reset();
    produtoEditandoId = null;
    document.getElementById('tituloFormulario').textContent = 'Cadastrar produto';
    document.getElementById('botaoSalvar').textContent = 'Cadastrar';
    document.getElementById('botaoCancelar').hidden = true;
};

// ==========================================
// Mostrar mensagens na tela
// ==========================================
function mostrarMensagem(texto, ehErro = false) {
    const mensagem = document.getElementById('mensagem');
    
    mensagem.textContent = texto;
    mensagem.className = ehErro ? 'erro' : 'sucesso';
};

// ==========================================
// Eventos dos botões
// ==========================================
document.getElementById('botaoBuscar').addEventListener('click', buscarProdutoPorId);
document.getElementById('botaoListar').addEventListener('click', function() {
    document.getElementById('resultadoBusca').textContent = '';
    listarProdutos();
});
document.getElementById('botaoAtualizarLista').addEventListener('click', listarProdutos);
document.getElementById('botaoCancelar').addEventListener('click', limparFormulario);

// ==========================================
// Carregar produtos ao abrir a página
// ==========================================
listarProdutos();
