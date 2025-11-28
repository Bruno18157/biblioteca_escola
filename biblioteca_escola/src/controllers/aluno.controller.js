const db = require("../data/connection");

const cadastrarAluno = async (req, res) => {
    const {nome, turma} = req.body;

    const novoAluno = await db.query("INSERT INTO aluno VALUES (DEFAULT, ?, ?)",[nome, turma]);

    console.log(novoAluno);

    const aluno = {
        id: novoAluno[0].insertId,
        nome: nome,
        turma: turma
    }

    res.json(aluno).status(201).end();
};

const listarAlunos = async (req, res) => {
    const lista = await db.query("SELECT * FROM aluno");
    res.json(lista[0]).end();
};

const atualizarAluno = async (req, res) => {
    const {id, nome, turma} = req.body;
    
    try{
        const atualiza = await db.query("UPDATE aluno SET nome = ?, turma = ? WHERE id = ?", [nome, turma, id]);

        const info = {msg:""};

        if(atualiza[0].affectedRows === 0){
            info.msg = "Nenhum aluno encontrado";
        }else if(atualiza[0].affectedRows === 1){
            info.msg = "Aluno atualizado com sucesso";
        }

        res.status(200).json(info).end();
    }catch(error){
        console.log(error);
        
        res.status(500).end();
    }
};

const excluirAluno = async (req, res) => {
    const idAluno = req.params.id;

    try{
        const delAluno = await db.query("DELETE FROM aluno WHERE id = ?", [idAluno]);

        const info = {msg:""};

        if(delAluno[0].affectedRows === 1){
            info.msg = "Excluido com Sucesso";
        } else if(delAluno[0].affectedRows === 0){
            info.msg = "Aluno não encontrado";
        }

        res.status(200).json(info).end();
    }catch(error){
        const info = {msg:""};

        if(error.errno === 1451){
            info.msg = "Aluno com reserva";
        }

        res.status(500).json(info).end();
    }
};

module.exports = {
    cadastrarAluno,
    listarAlunos,
    atualizarAluno,
    excluirAluno
};