const database = require("../data/connection"); 


const cadastrarAluno = async (req, res) => {
    try {
        const { nome, turma } = req.body;
        if (!nome || !turma) {
            return res.status(400).json({ msg: "Nome e turma são obrigatórios." });
        }

        const resultado = await database.query(
            "INSERT INTO alunos VALUES (DEFAULT, ?, ?)",
            [nome, turma]
        );

        const novoAluno = {
            id_aluno: resultado[0].insertId,
            nome,
            turma
        };

        res.status(201).json(novoAluno).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};



const listarAlunos = async (req, res) => {
    try {
        const lista = await database.query(`
            SELECT *
            FROM alunos
            ORDER BY nome ASC
        `);
        res.json(lista[0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};


const buscarAluno = async (req, res) => {
    try {
        const idAluno = req.params.id;

        const aluno = await database.query(
            "SELECT * FROM alunos WHERE id_aluno = ?",
            [idAluno]
        );

        if (aluno[0].length === 0) {
            return res.status(404).json({ msg: "Aluno não encontrado." }).end();
        }

        res.json(aluno[0][0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};


const atualizarAluno = async (req, res) => {
    const id = req.params.id;
    const { nome, turma } = req.body;

    try {
        
        if (!nome || !turma) {
            return res.status(400).json({
                msg: "Todos os campos são obrigatórios: nome e turma."
            }).end();
        }

        const update = await database.query(
            `UPDATE alunos
             SET nome = ?, turma = ?
             WHERE id_aluno = ?`,
            [nome, turma, id]
        );

        const info = {
            msg: update[0].affectedRows === 1 
                ? "Aluno atualizado com sucesso!"
                : "Aluno não encontrado!"
        };

        res.status(200).json(info).end();

    } catch (error) {
        console.log(error);
        res.status(500).end();
    }
};

const excluirAluno = async (req, res) => {
    const id = req.params.id;

    try {
        const remove = await database.query(
            "DELETE FROM alunos WHERE id_aluno = ?",
            [id]
        );

        if (remove[0].affectedRows === 0) {
            return res.status(404).json({ msg: "Aluno não encontrado!" }).end();
        }

        res.status(200).json({ msg: "Aluno excluído com sucesso!" }).end();
    } catch (error) {
        console.log(error);

        const err = { msg: "" };
        if (error.errno === 1451) {
            err.msg = "Não é possível excluir: aluno possui locações cadastradas.";
        }

        res.status(500).json(err).end();
    }
};

module.exports = {
    cadastrarAluno,
    listarAlunos,
    buscarAluno,
    atualizarAluno,
    excluirAluno
};
