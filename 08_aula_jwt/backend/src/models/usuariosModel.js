const conexao = require("../config/database/conexao");


async function buscarPorEmail(email) {
    const sql = `
        SELECT
            id,
            cpf,
            cpfIv,
            cpfTag,
            nomeCompleto,
            dataNascimento,
            email,
            telefone,
            senhaSalt,
            senhaHash,
            tipo
        FROM usuarios
        WHERE email = ?
    `;

    const [resultado] = await conexao.execute(sql, [email]);

    return resultado[0];
};

async function buscarPorId(id) {
    const sql = `
        SELECT
            id,
            nomeCompleto,
            dataNascimento,
            email,
            telefone,
            tipo
        FROM usuarios
        WHERE id = ?
    `;

    const [resultado] = await conexao.execute(sql, [id]);

    return resultado[0];
};

async function listarTodos() {
    const sql = `
        SELECT
            id,
            nomeCompleto,
            dataNascimento,
            email,
            telefone,
            tipo
        FROM usuarios
        ORDER BY nomeCompleto ASC
    `;

    const [resultado] = await conexao.execute(sql);

    return resultado;
};

async function criar(dadosUsuario) {
    const {
        cpf,
        cpfIv,
        cpfTag,
        nomeCompleto,
        dataNascimento,
        email,
        telefone,
        senhaSalt,
        senhaHash
    } = dadosUsuario;

    const sql = `
        INSERT INTO usuarios (
            cpf,
            cpfIv,
            cpfTag,
            nomeCompleto,
            dataNascimento,
            email,
            telefone,
            senhaSalt,
            senhaHash
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [resultado] = await conexao.execute(sql, [
        cpf,
        cpfIv,
        cpfTag,
        nomeCompleto,
        dataNascimento,
        email,
        telefone,
        senhaSalt,
        senhaHash
    ]);

    return resultado.insertId;
};

async function editar(id, dadosUsuario) {
    const {
        nomeCompleto,
        dataNascimento,
        email,
        telefone
    } = dadosUsuario;

    const sql = `
        UPDATE usuarios
        SET
            nomeCompleto = ?,
            dataNascimento = ?,
            email = ?,
            telefone = ?
        WHERE id = ?
    `;

    const [resultado] = await conexao.execute(sql, [
        nomeCompleto,
        dataNascimento,
        email,
        telefone,
        id
    ]);

    return resultado.affectedRows > 0;
};

async function atualizarSenha(id, senhaSalt, senhaHash) {
    const sql = `
        UPDATE usuarios
        SET
            senhaSalt = ?,
            senhaHash = ?
        WHERE id = ?
    `;

    const [resultado] = await conexao.execute(sql, [
        senhaSalt,
        senhaHash,
        id
    ]);

    return resultado.affectedRows > 0;
};

async function excluir(id) {
    const sql = `
        DELETE FROM usuarios
        WHERE id = ?
    `;

    const [resultado] = await conexao.execute(sql, [id]);

    return resultado.affectedRows > 0;
};

module.exports = {
    buscarPorEmail,
    buscarPorId,
    listarTodos,
    criar,
    editar,
    atualizarSenha,
    excluir
};