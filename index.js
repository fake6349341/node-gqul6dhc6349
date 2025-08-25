const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public')); // Criar pasta 'public' com index.html e style.css

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
  });

  app.post("/login", (req, res) => {
    const username = req.body.username;
      const password = req.body.password;

        console.log("Dados recebidos:");
          console.log("Usuário:", username);
            console.log("Senha:", password);

              res.send("Dados recebidos com sucesso!");
              });

              app.listen(port, () => {
                console.log(`Servidor rodando na porta ${port}`);
                });