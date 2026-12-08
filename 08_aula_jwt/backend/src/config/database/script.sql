DROP DATABASE IF EXISTS biblioteca;

CREATE DATABASE biblioteca;
USE biblioteca;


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

CREATE TABLE autores (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(150) NOT NULL,
    biografia TEXT
);

CREATE TABLE generos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL UNIQUE,
    descricao TEXT
);

CREATE TABLE livros (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(200) NOT NULL,
    isbn VARCHAR(20) UNIQUE,
    sinopse TEXT,
    anoPublicacao SMALLINT,
    editora VARCHAR(150)
);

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

CREATE TABLE emprestimos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    usuarioId INT NOT NULL,
    livroId INT NOT NULL,
    dataEmprestimo DATE NOT NULL,
    dataPrevistaDevolucao DATE NOT NULL,
    dataDevolucao DATE DEFAULT NULL,
    status ENUM('ativo', 'devolvido') NOT NULL DEFAULT 'ativo',
    -- Permite somente um empréstimo ativo para cada livro.
    livroAtivoId INT GENERATED ALWAYS AS (
        CASE
            WHEN status = 'ativo' THEN livroId
            ELSE NULL
        END
    ) STORED,
    UNIQUE KEY uk_emprestimo_livro_ativo (livroAtivoId)
);

ALTER TABLE emprestimos
ADD CONSTRAINT fk_emprestimos_usuarios
FOREIGN KEY (usuarioId)
REFERENCES usuarios(id)
ON DELETE RESTRICT
ON UPDATE CASCADE;

ALTER TABLE biblioteca.emprestimos
ADD CONSTRAINT fk_emprestimos_livro_id
FOREIGN KEY (livroId)
REFERENCES biblioteca.livros(id)
ON DELETE RESTRICT
ON UPDATE RESTRICT;


INSERT INTO autores (nome, biografia) VALUES
('Machado de Assis', 'Escritor brasileiro, autor de grandes clássicos da literatura.'),
('Clarice Lispector', 'Escritora brasileira conhecida por sua escrita introspectiva.'),
('George Orwell', 'Escritor britânico conhecido por suas obras de crítica social.'),
('J. R. R. Tolkien', 'Escritor britânico, autor de obras de fantasia.'),
('Mary Shelley', 'Escritora britânica, autora de Frankenstein.'),
('Edgar Allan Poe', 'Escritor norte-americano conhecido por contos de mistério e terror.');

INSERT INTO generos (nome, descricao) VALUES
('Romance', 'Narrativas literárias com foco em personagens e acontecimentos.'),
('Ficção científica', 'Obras que exploram ciência, tecnologia e possibilidades futuras.'),
('Fantasia', 'Narrativas com elementos mágicos e mundos imaginários.'),
('Terror', 'Obras que provocam medo, suspense e tensão.'),
('Drama', 'Narrativas que exploram conflitos e emoções humanas.'),
('Distopia', 'Narrativas sobre sociedades imaginárias geralmente opressoras.');

INSERT INTO livros (titulo, isbn, sinopse, anoPublicacao, editora) VALUES
('Dom Casmurro', '9788535910663', 'Romance que narra a história de Bentinho e Capitu.', 1899, 'Companhia das Letras'),
('A Hora da Estrela', '9786555320351', 'A história de Macabéa, uma jovem nordestina que vive no Rio de Janeiro.', 1977, 'Rocco'),
('1984', '9788535914849', 'Uma sociedade totalitária marcada pela vigilância constante.', 1949, 'Companhia das Letras'),
('A Revolução dos Bichos', '9788535909555', 'Uma sátira política sobre animais que assumem o controle de uma fazenda.', 1945, 'Companhia das Letras'),
('O Senhor dos Anéis', '9788595084759', 'Uma jornada para destruir um poderoso anel e salvar a Terra-média.', 1954, 'HarperCollins'),
('Frankenstein', '9786555520158', 'Um cientista cria uma criatura que passa a enfrentar a rejeição da sociedade.', 1818, 'Principis'),
('O Corvo e Outros Contos', '9788535908657', 'Coletânea de histórias de mistério, suspense e terror.', 1845, 'Companhia das Letras');

INSERT INTO autoresLivros (autorId, livroId) VALUES
(1, 1),
(2, 2),
(3, 3),
(3, 4),
(4, 5),
(5, 6),
(6, 7);

INSERT INTO generosLivros (generoId, livroId) VALUES
(1, 1),
(5, 1),
(1, 2),
(5, 2),
(6, 3),
(2, 3),
(6, 4),
(5, 4),
(3, 5),
(1, 5),
(3, 6),
(4, 6),
(5, 6),
(4, 7);