DROP DATABASE IF EXISTS biblioteca;

CREATE DATABASE biblioteca;
USE biblioteca;

-- TABELA: USUARIOS
CREATE TABLE usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    cpf VARBINARY(32) NOT NULL,
    cpfIv BINARY(12) NOT NULL,
    cpfTag BINARY(16) NOT NULL,
    nomeCompleto VARCHAR(150) NOT NULL,
    dataNascimento DATE NOT NULL,
    email VARCHAR(200) NOT NULL UNIQUE,
    telefone VARCHAR(20) NOT NULL UNIQUE,
    senhaSalt BINARY(16) NOT NULL,
    senhaHash BINARY(64) NOT NULL,
    tipo ENUM('usuario', 'admin') NOT NULL DEFAULT 'usuario'
);

-- TABELA: AUTORES
CREATE TABLE autores (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(150) NOT NULL,
    biografia TEXT
);

-- TABELA: GENEROS
CREATE TABLE generos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL UNIQUE,
    descricao TEXT
);

-- TABELA: LIVROS
CREATE TABLE livros (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(200) NOT NULL,
    isbn VARCHAR(20) UNIQUE,
    sinopse TEXT,
    anoPublicacao YEAR,
    editora VARCHAR(150)
);

-- TABELA: AUTORESLIVROS
-- Relacionamento N:N entre autores e livros
CREATE TABLE autoresLivros (
    autorId INT NOT NULL,
    livroId INT NOT NULL,

    PRIMARY KEY (autorId, livroId),

    CONSTRAINT fk_autoresLivros_autores
        FOREIGN KEY (autorId)
        REFERENCES autores(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_autoresLivros_livros
        FOREIGN KEY (livroId)
        REFERENCES livros(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

-- TABELA: GENEROSLIVROS
-- Relacionamento N:N entre gêneros e livros
CREATE TABLE generosLivros (
    generoId INT NOT NULL,
    livroId INT NOT NULL,

    PRIMARY KEY (generoId, livroId),

    CONSTRAINT fk_generosLivros_generos
        FOREIGN KEY (generoId)
        REFERENCES generos(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_generosLivros_livros
        FOREIGN KEY (livroId)
        REFERENCES livros(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

-- TABELA: EMPRESTIMOS
CREATE TABLE emprestimos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    usuarioId INT NOT NULL,
    livroId INT NOT NULL,
    dataEmprestimo DATE NOT NULL,
    dataPrevistaDevolucao DATE NOT NULL,
    dataDevolucao DATE DEFAULT NULL,
    status ENUM('ativo', 'devolvido') NOT NULL DEFAULT 'ativo',

    -- Permite somente um empréstimo ativo
    -- para cada livro.
    livroAtivoId INT GENERATED ALWAYS AS (
        CASE
            WHEN status = 'ativo' THEN livroId
            ELSE NULL
        END
    ) STORED,

    UNIQUE KEY uk_emprestimo_livro_ativo (livroAtivoId),

    CONSTRAINT fk_emprestimos_usuarios
        FOREIGN KEY (usuarioId)
        REFERENCES usuarios(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_emprestimos_livros
        FOREIGN KEY (livroId)
        REFERENCES livros(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);