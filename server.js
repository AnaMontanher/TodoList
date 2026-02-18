// server.js
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

const PORT = 3000;

// Middleware: parseia corpo da requisição como JSON
app.use(express.json({ type: "application/json" }));

// Importa e monta as rotas de cada entidade
const tarefasRoutes = require("./src/routes/rotaTasks");

app.use("/api/tarefas", tarefasRoutes);

// Rota raiz — teste rápido para confirmar que o servidor está rodando
app.get("/", (req, res) => {
  res.json({ status: "API rodando!" });
});

app.listen(PORT, () => {
  console.log(`Servidor em http://localhost:${PORT}`);
});
