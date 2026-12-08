DROP DATABASE IF EXISTS lojinha;

CREATE DATABASE lojinha;
USE lojinha;

CREATE TABLE produtos (
	id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT NOT NULL,
    preco DOUBLE NOT NULL
);

INSERT INTO produtos (nome, descricao, preco) VALUES
('Mouse Logitech', 'Mouse óptico com conexão USB e 3 botões.', 59.90),
('Teclado Mecânico', 'Teclado mecânico com iluminação RGB e conexão USB.', 189.90),
('Monitor Samsung', 'Monitor LED de 24 polegadas com resolução Full HD.', 899.90),
('Headset Gamer', 'Fone de ouvido com microfone integrado e som estéreo.', 149.90),
('Webcam HD', 'Webcam com resolução 1080p e microfone embutido.', 119.90),
('Mousepad Gamer', 'Mousepad grande com superfície antiderrapante.', 49.90),
('SSD Kingston', 'SSD de 480GB com conexão SATA III.', 249.90),
('Pen Drive SanDisk', 'Pen drive USB 3.0 com capacidade de 64GB.', 39.90),
('Caixa de Som JBL', 'Caixa de som portátil com conexão Bluetooth.', 199.90),
('Notebook Lenovo', 'Notebook com processador Intel Core i5, 8GB de RAM e SSD de 256GB.', 3299.90);
