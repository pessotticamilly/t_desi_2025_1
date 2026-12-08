const express = require("express");
const router = express.Router();

const livrosController = require("../controllers/livrosController");
const autenticacao = require("../middlewares/autenticacaoMiddleware");
const autorizacao = require("../middlewares/autorizacaoMiddleware");

// Consultar livros (qualquer usuário autenticado)
router.get("/", autenticacao, livrosController.listarTodos);
router.get("/:id", autenticacao, livrosController.buscarPorId);

// Gerenciar livros (somente administrador)
router.post("/", autenticacao, autorizacao("admin"), livrosController.criar);
router.put("/:id", autenticacao, autorizacao("admin"), livrosController.editar);
router.delete("/:id", autenticacao, autorizacao("admin"), livrosController.excluir);

module.exports = router;