const database = require("../data/connection"); 


const cadastrarEquipa = async (req, res) => {
    try {
        const { nome, categoria, quantidade } = req.body;

        if (!quantidade || quantidade <= 0) {
            return res.status(400).json({
                msg: "A quantidade deve ser maior que zero."
            }).end();
        }

        const resultado = await database.query(
            "INSERT INTO equipamentos VALUES (DEFAULT, ?, ?, ?)",
            [nome, categoria, quantidade]
        );

        const novoEquipamento = {
            id_equipamento: resultado[0].insertId,
            nome,
            categoria,
            quantidade
        };

        res.status(201).json(novoEquipamento).end();

    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};



const listarEquipa = async (req, res) => {
    try {
        const lista = await database.query(`
            SELECT *
            FROM equipamentos
            ORDER BY nome ASC
        `);
        res.json(lista[0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};


const buscarEquipa = async (req, res) => {
    try {
        const idEquipamento = req.params.id;

        const equipamento = await database.query(
            "SELECT * FROM equipamentos WHERE id_equipamento = ?",
            [idEquipamento]
        );

        if (equipamento[0].length === 0) {
            return res.status(404).json({ msg: "Equipamento não encontrado." }).end();
        }

        res.json(equipamento[0][0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};


const atualizarEquipa = async (req, res) => {
    const id = req.params.id;
    const { nome, categoria, quantidade } = req.body;

    try {
        if (quantidade <= 0) {
            return res.status(400).json({
                msg: "A quantidade não pode ser igual ou menor que zero."
            }).end();
        }

        const update = await database.query(
            `UPDATE equipamentos
             SET nome = ?, categoria = ?, quantidade = ?
             WHERE id_equipamento = ?`,
            [nome, categoria, quantidade, id]
        );

        const info = {
            msg: update[0].affectedRows === 1 
                ? "Equipamento atualizado com sucesso!" 
                : "Equipamento não encontrado!"
        };

        res.status(200).json(info).end();

    } catch (error) {
        console.log(error);
        res.status(500).end();
    }
};



const excluirEquipa = async (req, res) => {
    const id = req.params.id;

    try {
        const remove = await database.query(
            "DELETE FROM equipamentos WHERE id_equipamento = ?",
            [id]
        );

        if (remove[0].affectedRows === 0) {
            return res.status(404).json({ msg: "Equipamento não encontrado!" }).end();
        }

        res.status(200).json({ msg: "Equipamento excluído com sucesso!" }).end();
    } catch (error) {
        console.log(error);

        const err = { msg: "" };
        if (error.errno === 1451) {
            err.msg = "Não é possível excluir: equipamento está vinculado a locações.";
        }

        res.status(500).json(err).end();
    }
};

module.exports = {
    cadastrarEquipa,
    listarEquipa,
    buscarEquipa,
    atualizarEquipa,
    excluirEquipa
};
