import express from "express";

const router = express.Router();

const alunos = [
    {
        id: 1,
        nome: "João",
        curso: "Informática"
    }
];

// GET /alunos
router.get("/", (req, res) => {
    res.json(alunos);
});

// GET /alunos/:id
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    const aluno = alunos.find(a => a.id === id);

    if (!aluno) {
        return res.status(404).json({
            erro: "Aluno não encontrado"
        });
    }

    res.json(aluno);
});

// POST /alunos
router.post("/", (req, res) => {
    const { nome, curso } = req.body;

    const novoAluno = {
        id: alunos.length + 1,
        nome,
        curso
    };

    alunos.push(novoAluno);

    res.status(201).json(novoAluno);
});

// PUT /alunos/:id
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);

    const aluno = alunos.find(a => a.id === id);

    if (!aluno) {
        return res.status(404).json({
            erro: "Aluno não encontrado"
        });
    }

    const { nome, curso } = req.body;

    aluno.nome = nome;
    aluno.curso = curso;

    res.json(aluno);
});

// DELETE /alunos/:id
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const indice = alunos.findIndex(a => a.id === id);

    if (indice === -1) {
        return res.status(404).json({
            erro: "Aluno não encontrado"
        });
    }

    alunos.splice(indice, 1);

    res.json({
        mensagem: "Aluno removido com sucesso"
    });
});

export default router;