const livrosModel = require("../models/livrosModel");

async function listarTodos(req, res) {
    try {
        const livros = await livrosModel.listarTodos();

        return res.status(200).json(livros);
    } catch (erro) {
        console.error("Erro ao listar livros:", erro);

        return res.status(500).json({
            erro: "Erro interno ao listar os livros."
        });
    };
};

async function buscarPorId(req, res) {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                erro: "ID inválido."
            });
        };

        const livro = await livrosModel.buscarPorId(id);

        if (!livro) {
            return res.status(404).json({
                erro: "Livro não encontrado."
            });
        };

        return res.status(200).json(livro);
    } catch (erro) {
        console.error("Erro ao buscar livro:", erro);

        return res.status(500).json({
            erro: "Erro interno ao buscar o livro."
        });
    };
};

async function criar(req, res) {
    try {
        const { titulo, isbn, sinopse, anoPublicacao, editora, autoresIds, generosIds } = req.body;

        if (
            !titulo ||
            !anoPublicacao ||
            !Array.isArray(autoresIds) ||
            autoresIds.length === 0 ||
            !Array.isArray(generosIds) ||
            generosIds.length === 0
        ) {
            return res.status(400).json({
                erro: "Preencha os campos obrigatórios e informe pelo menos um autor e um gênero."
            });
        };

        // Validar IDs dos autores e gêneros
        const idsValidos = (ids) => ids.every(id => Number.isInteger(id) && id > 0);

        if (!idsValidos(autoresIds) || !idsValidos(generosIds)) {
            return res.status(400).json({
                erro: "Os IDs dos autores e gêneros devem ser números inteiros positivos."
            });
        };

        const livroId = await livrosModel.criar({ titulo, isbn, sinopse, anoPublicacao, editora, autoresIds, generosIds });

        return res.status(201).json({
            mensagem: "Livro cadastrado com sucesso!",
            id: livroId
        });
    } catch (erro) {
        console.error("Erro ao cadastrar livro:", erro);

        if (erro.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                erro: "Já existe um livro cadastrado com esse ISBN."
            });
        };

        if (erro.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({
                erro: "Um ou mais autores ou gêneros informados não existem."
            });
        };

        return res.status(500).json({
            erro: "Erro interno ao cadastrar o livro."
        });
    };
};

async function editar(req, res) {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                erro: "ID inválido."
            });
        };

        const { titulo, isbn, sinopse, anoPublicacao, editora, autoresIds, generosIds } = req.body;

        if (
            !titulo ||
            !anoPublicacao ||
            !Array.isArray(autoresIds) ||
            autoresIds.length === 0 ||
            !Array.isArray(generosIds) ||
            generosIds.length === 0
        ) {
            return res.status(400).json({
                erro: "Preencha os campos obrigatórios e informe pelo menos um autor e um gênero."
            });
        };

        const idsValidos = (ids) => ids.every(id => Number.isInteger(id) && id > 0);

        if (!idsValidos(autoresIds) || !idsValidos(generosIds)) {
            return res.status(400).json({
                erro: "Os IDs dos autores e gêneros devem ser números inteiros positivos."
            });
        };

        const atualizado = await livrosModel.editar(id, { titulo, isbn, sinopse, anoPublicacao, editora, autoresIds, generosIds });

        if (!atualizado) {
            return res.status(404).json({
                erro: "Livro não encontrado."
            });
        };

        return res.status(200).json({
            mensagem: "Livro atualizado com sucesso!"
        });
    } catch (erro) {
        console.error("Erro ao editar livro:", erro);

        if (erro.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                erro: "Já existe outro livro cadastrado com esse ISBN."
            });
        };

        if (erro.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({
                erro: "Um ou mais autores ou gêneros informados não existem."
            });
        };

        return res.status(500).json({
            erro: "Erro interno ao editar o livro."
        });
    };
};

async function excluir(req, res) {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                erro: "ID inválido."
            });
        };

        const resultado = await livrosModel.excluir(id);

        if (resultado === "possui_emprestimos") {
            return res.status(409).json({
                erro: "Não é possível excluir um livro que possui histórico de empréstimos."
            });
        };

        if (!resultado) {
            return res.status(404).json({
                erro: "Livro não encontrado."
            });
        };

        return res.status(200).json({
            mensagem: "Livro excluído com sucesso!"
        });
    } catch (erro) {
        console.error("Erro ao excluir livro:", erro);

        return res.status(500).json({
            erro: "Erro interno ao excluir o livro."
        });
    };
};

module.exports = {
    listarTodos,
    buscarPorId,
    criar,
    editar,
    excluir
};