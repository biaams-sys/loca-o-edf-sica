const database = require("../data/connection");


const cadastrarLocacao = async (req, res) => {
    try {
        const { data_locacao, data_devolucao, id_aluno, id_equipamento } = req.body;

        if (!data_locacao || !data_devolucao) {
            return res.status(400).json({
                msg: "As datas de locação e devolução são obrigatórias."
            }).end();
        }

        const aluno = await database.query(
            "SELECT * FROM alunos WHERE id_aluno = ?",
            [id_aluno]
        );
        if (aluno[0].length === 0) {
            return res.status(404).json({ msg: "Aluno não encontrado." }).end();
        }

        const equipamento = await database.query(
            "SELECT * FROM equipamentos WHERE id_equipamento = ?",
            [id_equipamento]
        );
        if (equipamento[0].length === 0) {
            return res.status(404).json({ msg: "Equipamento não encontrado." }).end();
        }

        const resultado = await database.query(
            "INSERT INTO locacao VALUES (DEFAULT, ?, ?, ?, ?)",
            [data_locacao, data_devolucao, id_aluno, id_equipamento]
        );

        const novaLocacao = {
            id_locacao: resultado[0].insertId,
            data_locacao,
            data_devolucao,
            id_aluno,
            id_equipamento
        };

        res.status(201).json(novaLocacao).end();

    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};



const listarLocacoes = async (req, res) => {
    try {
        const lista = await database.query(`
            SELECT l.id_locacao, l.data_locacao, l.data_devolucao,
                   a.nome AS aluno, e.nome AS equipamento, e.categoria
            FROM locacao l
            JOIN alunos a ON l.id_aluno = a.id_aluno
            JOIN equipamentos e ON l.id_equipamento = e.id_equipamento
            ORDER BY l.data_locacao DESC
        `);
        res.json(lista[0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};


const buscarLocacao = async (req, res) => {
    try {
        const idLocacao = req.params.id;

        const locacao = await database.query(`
            SELECT l.id_locacao, l.data_locacao, l.data_devolucao,
                   a.nome AS aluno, e.nome AS equipamento, e.categoria
            FROM locacao l
            JOIN alunos a ON l.id_aluno = a.id_aluno
            JOIN equipamentos e ON l.id_equipamento = e.id_equipamento
            WHERE l.id_locacao = ?
        `, [idLocacao]);

        if (locacao[0].length === 0) {
            return res.status(404).json({ msg: "Locação não encontrada." }).end();
        }

        res.json(locacao[0][0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};

const atualizarLocacao = async (req, res) => {
    const id = req.params.id;
    const { data_locacao, data_devolucao, id_aluno, id_equipamento } = req.body;

    try {

        if (!data_locacao || !data_devolucao || data_locacao.trim() === "" || data_devolucao.trim() === "") {
            return res.status(400).json({
                msg: "As datas de locação e devolução são obrigatórias."
            }).end();
        }

        const aluno = await database.query("SELECT * FROM alunos WHERE id_aluno = ?", [id_aluno]);
        if (aluno[0].length === 0) {
            return res.status(404).json({ msg: "Aluno não encontrado." }).end();
        }

        const equipamento = await database.query("SELECT * FROM equipamentos WHERE id_equipamento = ?", [id_equipamento]);
        if (equipamento[0].length === 0) {
            return res.status(404).json({ msg: "Equipamento não encontrado." }).end();
        }

        const update = await database.query(
            `UPDATE locacao
             SET data_locacao = ?, data_devolucao = ?, id_aluno = ?, id_equipamento = ?
             WHERE id_locacao = ?`,
            [data_locacao, data_devolucao, id_aluno, id_equipamento, id]
        );

        const info = {
            msg: update[0].affectedRows === 1
                ? "Locação atualizada com sucesso!"
                : "Locação não encontrada!"
        };

        res.status(200).json(info).end();

    } catch (error) {
        console.log(error);
        res.status(500).end();
    }
};



const excluirLocacao = async (req, res) => {
    const id = req.params.id;

    try {
        const remove = await database.query(
            "DELETE FROM locacao WHERE id_locacao = ?",
            [id]
        );

        if (remove[0].affectedRows === 0) {
            return res.status(404).json({ msg: "Locação não encontrada!" }).end();
        }

        res.status(200).json({ msg: "Locação excluída com sucesso!" }).end();
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Erro ao excluir locação" }).end();
    }
};


const totalPorCategoria = async (req, res) => {
    try {
        const categoria = req.params.categoria;

        const resultado = await database.query(
            `
            SELECT e.categoria, COUNT(l.id_locacao) AS total_locacoes
            FROM locacao l
            JOIN equipamentos e ON l.id_equipamento = e.id_equipamento
            WHERE e.categoria = ?
            GROUP BY e.categoria
            `,
            [categoria]
        );

        if (resultado[0].length === 0) {
            return res.status(404).json({ msg: "Nenhuma locação encontrada para essa categoria." });
        }

        res.json(resultado[0][0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};



const totalPorAluno = async (req, res) => {
    try {
        const nomeAluno = req.params.nome;

        const resultado = await database.query(
            `
            SELECT a.nome, COUNT(l.id_locacao) AS total_locacoes
            FROM locacao l
            JOIN alunos a ON l.id_aluno = a.id_aluno
            WHERE a.nome = ?
            GROUP BY a.nome
            `,
            [nomeAluno]
        );

        if (resultado[0].length === 0) {
            return res.status(404).json({ msg: "Nenhuma locação encontrada para esse aluno." });
        }

        res.json(resultado[0][0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};



const totalPorEquipamento = async (req, res) => {
    try {
        const nomeEquip = req.params.nome;

        const resultado = await database.query(
            `
            SELECT e.nome, COUNT(l.id_locacao) AS total_locacoes
            FROM locacao l
            JOIN equipamentos e ON l.id_equipamento = e.id_equipamento
            WHERE e.nome = ?
            GROUP BY e.nome
            `,
            [nomeEquip]
        );

        if (resultado[0].length === 0) {
            return res.status(404).json({ msg: "Nenhuma locação encontrada para esse equipamento." });
        }

        res.json(resultado[0][0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};

module.exports = {
    cadastrarLocacao,
    listarLocacoes,
    buscarLocacao,
    atualizarLocacao,
    excluirLocacao,
    totalPorCategoria,
    totalPorAluno,
    totalPorEquipamento
};
