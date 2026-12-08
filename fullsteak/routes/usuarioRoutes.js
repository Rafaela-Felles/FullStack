const express = require("express");
const router = express.Router();

const usuarioControler = require("../controllers/usuarioControllers.js");

router.post("/cadastrar", usuarioControler.cadastrar);
router.post("/login", usuarioControler.login);

module.exports = router;