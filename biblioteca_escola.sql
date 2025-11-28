DROP DATABASE IF EXISTS biblioteca_escola;

CREATE DATABASE biblioteca_escola;

USE biblioteca_escola;

CREATE TABLE aluno(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome varchar(100) NOT NULL,
    turma varchar(30)
);

CREATE TABLE sala(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome varchar(100) NOT NULL,
    capacidade INT
);

CREATE TABLE reservas(
    id INT AUTO_INCREMENT PRIMARY KEY,
    data_reserva DATE NOT NULL,
    horario varchar(20),
    id_aluno INT NOT NULL,
    id_sala INT NOT NULL,
    FOREIGN KEY (id_aluno) REFERENCES aluno(id),
    FOREIGN KEY (id_sala) REFERENCES sala(id)
);


aluno:
INSERT INTO aluno (id, nome, turma)
VALUES (DEFAULT, 'Rafael Lima', '2ºEM / B');
INSERT INTO aluno (id, nome, turma)
VALUES (DEFAULT, 'Yasmin', '9º');
INSERT INTO aluno (id, nome, turma)
VALUES (DEFAULT, 'Mathias Domingos', '3ºEM / B');

sala:
INSERT INTO sala (id, nome, capacidade)
VALUES (DEFAULT, 'Sala 1', 10);
INSERT INTO sala (id, nome, capacidade)
VALUES (DEFAULT, 'Sala 2', 7);
INSERT INTO sala (id, nome, capacidade)
VALUES (DEFAULT, 'Sala 3', 9);

reservas:
INSERT INTO reservas (id, data_reserva, horario, id_aluno, id_sala)
VALUES (DEFAULT, '2025-11-28', '11:00', 1, 1);
INSERT INTO reservas (id, data_reserva, horario, id_aluno, id_sala)
VALUES (DEFAULT, '2025-11-26', '8:30', 2, 2);
INSERT INTO reservas (id, data_reserva, horario, id_aluno, id_sala)
VALUES (DEFAULT, '2025-11-24', '9:50', 3, 3);