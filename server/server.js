const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const { initDB } = require("./database");
const { register, login } = require("./auth");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

app.post("/register", async (req, res) => {
  const result = await register(req.body);
  res.json(result);
});

app.post("/login", async (req, res) => {
  const result = await login(req.body);
  res.json(result);
});

initDB().then(() => {
  app.listen(PORT, () => {      
    console.log(`AureX-Server running at http://localhost:${PORT}`);
  });
});
