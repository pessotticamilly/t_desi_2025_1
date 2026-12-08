const conexao = require("../config/database/conexao");

async function listarTodos() {
    const sql = `
        SELECT l.id, l.titulo, l.isbn, l.sinopse, l.anoPublicacao, l.editora,
            GROUP_CONCAT(
                DISTINCT a.nome
                ORDER BY a.nome
                SEPARATOR ', '
            ) AS autores,
            GROUP_CONCAT(
                DISTINCT g.nome
                ORDER BY g.nome
                SEPARATOR ', '
            ) AS generos
        FROM livros l
        LEFT JOIN autoresLivros al
            ON al.livroId = l.id
        LEFT JOIN autores a
            ON a.id = al.autorId
        LEFT JOIN generosLivros gl
            ON gl.livroId = l.id
        LEFT JOIN generos g
            ON g.id = gl.generoId
        GROUP BY l.id
        ORDER BY l.titulo ASC
    `;
    const [resultado] = await conexao.execute(sql);
    
    return resultado;
};

async function buscarPorId(id) {
    const sql = `
        SELECT l.id, l.titulo, l.isbn, l.sinopse, l.anoPublicacao, l.editora,
            GROUP_CONCAT(
                DISTINCT a.nome
                ORDER BY a.nome
                SEPARATOR ', '
            ) AS autores,
            GROUP_CONCAT(
                DISTINCT g.nome
                ORDER BY g.nome
                SEPARATOR ', '
            ) AS generos
        FROM livros l
        LEFT JOIN autoresLivros al
            ON al.livroId = l.id
        LEFT JOIN autores a
            ON a.id = al.autorId
        LEFT JOIN generosLivros gl
            ON gl.livroId = l.id
        LEFT JOIN generos g
            ON g.id = gl.generoId
        WHERE l.id = ?
        GROUP BY l.id
    `;
    const [resultado] = await conexao.execute(sql, [id]);
    
    return resultado[0];
};

async function criar(dadosLivro) {
    const { titulo, isbn, sinopse, anoPublicacao, editora, autoresIds, generosIds } = dadosLivro;
    const sqlLivro = `
        INSERT INTO livros
            (titulo, isbn, sinopse, anoPublicacao, editora)
        VALUES (?, ?, ?, ?, ?)
    `;
    const [resultadoLivro] = await conexao.execute(sqlLivro, [titulo, isbn, sinopse, anoPublicacao, editora]);
    const livroId = resultadoLivro.insertId;

    // Inserir relacionamentos com autores
    for (const autorId of autoresIds) {
        const sqlAutor = `
            INSERT INTO autoresLivros (autorId, livroId)
            VALUES (?, ?)
        `;

        await conexao.execute(sqlAutor, [autorId, livroId]);
    };

    // Inserir relacionamentos com gêneros
    for (const generoId of generosIds) {
        const sqlGenero = `
            INSERT INTO generosLivros (generoId, livroId)
            VALUES (?, ?)
        `;

        await conexao.execute(sqlGenero, [generoId, livroId]);
    };

    return livroId;
};

async function editar(id, dadosLivro) {
    const { titulo, isbn, sinopse, anoPublicacao, editora, autoresIds, generosIds } = dadosLivro;

    // Atualizar os dados do livro
    const sqlLivro = `
        UPDATE livros
        SET titulo = ?,
            isbn = ?,
            sinopse = ?,
            anoPublicacao = ?,
            editora = ?
        WHERE id = ?
    `;
    const [resultadoLivro] = await conexao.execute(sqlLivro, [titulo, isbn, sinopse, anoPublicacao, editora, id]);

    if (resultadoLivro.affectedRows === 0) {
        return false;
    };

    // Excluir relacionamentos antigos com autores
    const sqlExcluirAutores = `
        DELETE FROM autoresLivros
        WHERE livroId = ?
    `;

    await conexao.execute(sqlExcluirAutores, [id]);

    // Cadastrar novos relacionamentos com autores
    for (const autorId of autoresIds) {
        const sqlAutor = `
            INSERT INTO autoresLivros (autorId, livroId)
            VALUES (?, ?)
        `;

        await conexao.execute(sqlAutor, [autorId, id]);
    };

    // Excluir relacionamentos antigos com gêneros
    const sqlExcluirGeneros = `
        DELETE FROM generosLivros
        WHERE livroId = ?
    `;

    await conexao.execute(sqlExcluirGeneros, [id]);

    // Cadastrar novos relacionamentos com gêneros
    for (const generoId of generosIds) {
        const sqlGenero = `
            INSERT INTO generosLivros (generoId, livroId)
            VALUES (?, ?)
        `;

        await conexao.execute(sqlGenero, [generoId, id]);
    };

    return true;
};

async function excluir(id) {
    // Verificar se existem empréstimos relacionados
    const sqlEmprestimos = `
        SELECT id
        FROM emprestimos
        WHERE livroId = ?
        LIMIT 1
    `;
    const [emprestimos] = await conexao.execute(sqlEmprestimos, [id]);

    if (emprestimos.length > 0) {
        return "possui_emprestimos";
    };

    // Excluir relacionamentos com autores
    const sqlExcluirAutores = `
        DELETE FROM autoresLivros
        WHERE livroId = ?
    `;

    await conexao.execute(sqlExcluirAutores, [id]);

    // Excluir relacionamentos com gêneros
    const sqlExcluirGeneros = `
        DELETE FROM generosLivros
        WHERE livroId = ?
    `;

    await conexao.execute(sqlExcluirGeneros, [id]);

    const sqlLivro = `
        DELETE FROM livros
        WHERE id = ?
    `;
    const [resultado] = await conexao.execute(sqlLivro, [id]);

    return resultado.affectedRows > 0;
};

module.exports = {
    listarTodos,
    buscarPorId,
    criar,
    editar,
    excluir
};
