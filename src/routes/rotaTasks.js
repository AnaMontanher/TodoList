// routes/tasks.js
const express = require("express");
const router = express.Router();
const pool = require("../db");

// GET /api/tarefas/:id
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.query(
      `
        SELECT 
        id from tarefas
        WHERE id = ?
        `,
      [id],
    );

    if (rows.length === 0)
      return res.status(404).json({ erro: "tarefa não localizada" });

    const tarefa = {
      id: rows[0].id,
      titulo: rows[0].titulo,
      estado: rows[0].titulo,
      concluido: rows[0].titulo,
    };

    res.status(200).json(tarefa);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// GET /api/tarefas/
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `
      SELECT *
      from tarefas
        `,
    );

    if (rows.length === 0)
      return res.status(404).json({ erro: "Tarefas não encontradas" });

    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// POST /api/tarefas/
router.post("/", async (req, res) => {
  try {
    const { titulo } = req.body;

    if (!titulo)
      return res.status(400).json({ erro: "Campos obrigatórios ausentes" });

    const [result] = await pool.query(
      "INSERT INTO tarefas (titulo) VALUES (?)",
      [titulo],
    );

    res.status(201).json({
      mensagem: "Tarefa cadastrada com sucesso",
      id: result.insertId,
      titulo,
    });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

//PUT /api/tarefas
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const idNum = Number(id);

    const { titulo } = req.body;

    // Validação: campos obrigatórios
    if (!titulo)
      return res.status(400).json({ erro: "Campos obrigatórios ausentes" });

    //verifica se o departamento está cadastrado:

    const [task] = await pool.query("SELECT * FROM tarefas WHERE id = ?", [
      idNum,
    ]);

    if (task.length === 0)
      return res.status(404).json({ erro: "Tarefa não encontrada" });

    await pool.query("UPDATE tarefas SET titulo = ? WHERE id = ?", [
      titulo,
      idNum,
    ]);

    res
      .status(200)
      .json({ messagem: "Tarefa alterada com sucesso", id: idNum, titulo });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

//DELETE  /api/tarefas/:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      `
        SELECT *
        FROM tarefas 
        WHERE id = ?
        `,
      [id],
    );

    // Validação: campos obrigatórios
    if (rows.length === 0)
      return res.status(404).json({ erro: "Tarefa não encontrada" });

    // Insere o produto com parâmetros preparados (evita SQL Injection)
    await pool.query("DELETE FROM tarefas WHERE id = ?", [id]);

    res.status(200).json({ message: `Tarefa excluído com sucesso.` });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
