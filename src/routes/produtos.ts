import express from "express";

const router = express.Router();

const produtos = [
    { id: 1, nome: "Mouse", preco: 50 },
    { id: 2, nome: "Teclado", preco: 100 }
];

// GET /produtos
router.get("/", (req, res) => {
    res.json(produtos);
});

// GET /produtos/:id
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({
            erro: "Produto não encontrado"
        });
    }

    res.json(produto);
});

// POST /produtos
router.post("/", (req, res) => {
    const { nome, preco } = req.body;

    const novoProduto = {
        id: produtos.length + 1,
        nome,
        preco
    };

    produtos.push(novoProduto);

    res.status(201).json(novoProduto);
});

// PUT /produtos/:id
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);

    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({
            erro: "Produto não encontrado"
        });
    }

    const { nome, preco } = req.body;

    produto.nome = nome;
    produto.preco = preco;

    res.json(produto);
});

// DELETE /produtos/:id
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const indice = produtos.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            erro: "Produto não encontrado"
        });
    }

    produtos.splice(indice, 1);

    res.json({
        mensagem: "Produto removido com sucesso"
    });
});

export default router;