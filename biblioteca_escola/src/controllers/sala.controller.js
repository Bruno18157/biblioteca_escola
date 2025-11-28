const db = require("../data/connection");

const cadastrarSala = async (req, res) => {
    const {id, nome, capacidade} = req.body;
    const novaSala = await db.query("INSERT INTO sala VALUES (DEFAULT, ?, ?)", [nome, capacidade]);
    
    const sala = {
        nome: nome,
        capacidade: capacidade,
    };
    res.json(sala).status(201).end();
};

const listarSalas = async (req, res) => {
    const lista = await db.query("SELECT * FROM sala");
    res.json(lista[0]).end();
};

const atualizarSala = async (req, res) => {
    const {id, nome, capacidade} = req.body;
    
    try{
        const atualiza = await db.query("UPDATE sala SET nome = ?, capacidade = ? WHERE id = ?", [nome, capacidade, id]);

        const info = {msg:""};

        if(atualiza[0].affectedRows === 0){
            info.msg = "Nenhuma sala encontrada";
        }else if(atualiza[0].affectedRows === 1){
            info.msg = "Sala atualizada com sucesso";
        }

        res.status(200).json(info).end();
    }catch(error){
        console.log(error);
        
        res.status(500).end();
    }
};

const deletarSala = async (req, res) => {
    const idSala = req.params.id;

    try{
        const delSala = await db.query("DELETE FROM sala WHERE id = ?", [idSala]);

        const info = {msg:""};

        if(delSala[0].affectedRows === 1){
            info.msg = "Excluida com Sucesso";
        } else if(delSala[0].affectedRows === 0){
            info.msg = "Sala não encontrada";
        }

        res.status(200).json(info).end();
    }catch(error){
        const info = {msg:""};

        if(error.errno === 1451){
            info.msg = "Sala está reservada";
        }

        res.status(500).json(info).end();
    }
};

module.exports = {
    cadastrarSala,
    listarSalas,
    atualizarSala,
    deletarSala
}