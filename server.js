const express = require("express");
const path = require("path");

const app = express();

// libera arquivos da pasta
app.use(express.static(__dirname));

// inicia servidor
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});