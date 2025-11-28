const db = require("../data/connection");

const cadastrarReserva = async (req, res) => {
    const { data_reserva, horario, id_aluno, id_sala} = req.body;

    try{
        const novaLocacao = await db.query("INSERT INTO reservas VALUES (DEFAULT, ?, ?, ?, ?)", [ data_reserva, horario, id_aluno, id_sala ]);

        const reserva = {
            data_reserva: data_reserva,
            horario: horario,
            aluno: id_aluno,
            sala: id_sala,
        };

        res.json(reserva).status(201).end();
    }catch(error){
        const info = {msg:""};

        if(error.errno === 1452){
            info.msg = "Aluno ou sala não cadastrada";
        }
        res.status(500).json(info).end();
    }
};

const listarReservas = async (req, res) => {
    const lista = await db.query("SELECT * FROM reservas");
    res.json(lista[0]).end();
};

const atualizarReserva = async (req, res) => {
    const {id, data_reserva, horario, id_aluno, id_sala} = req.body;
    
    try{
        const atualiza = await db.query("UPDATE reservas SET data_reserva = ?, horario = ?, id_aluno = ?, id_sala = ? WHERE id = ?", [data_reserva, horario, id_aluno, id_sala, id]);

        const info = {msg:""};

        if(atualiza[0].affectedRows === 0){
            info.msg = "Nenhuma reserva encontrada";
        }else if(atualiza[0].affectedRows === 1){
            info.msg = "Reserva atualizada com sucesso";
        }

        res.status(200).json(info).end();
    }catch(error){
        res.status(500).end();
    }
};

const excluirReserva = async (req, res) => {
    const idReserva = req.params.id;

    try{
        const delReserva = await db.query("DELETE FROM reservas WHERE id = ?", [idReserva]);

        const info = {msg:""};

        if(delReserva[0].affectedRows === 1){
            info.msg = "Excluida com Sucesso";
        } else if(delReserva[0].affectedRows === 0){
            info.msg = "Reserva não encontrada";
        }

        res.status(200).json(info).end();
    }catch(error){
        console.log(error);
    }
};

module.exports = {
    cadastrarReserva,
    listarReservas,
    atualizarReserva,
    excluirReserva
}