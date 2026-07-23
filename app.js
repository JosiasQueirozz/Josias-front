const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const pages = {
  alerts: { view: "pages/alerts", title: "Alerts" },
  admin: { view: "pages/admin", title: "Admin" },
  botoes: { view: "pages/botoes", title: "Botoes" },
  canvas: { view: "pages/canvas", title: "Canvas" },
  cards: { view: "pages/cards", title: "Cards" },
  cores: { view: "pages/cores", title: "Cores" },
  gradientes: { view: "pages/gradientes", title: "Gradientes" },
  "ia-chat": { view: "pages/ia-chat", title: "IA & Chat" },
  "soft-panel-dashboard": { view: "pages/soft-panel-dashboard", title: "Soft Panel Dashboard" },
  tabelas: { view: "pages/tabelas", title: "Tabelas" },
  tipografia: { view: "pages/tipografia", title: "Tipografia" }
};

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index");
});

Object.entries(pages).forEach(([slug, page]) => {
  app.get(`/${slug}`, (req, res) => {
    res.render(page.view, { pageTitle: page.title });
  });
});

app.use((req, res) => {
  res.status(404).send("Pagina nao encontrada.");
});

app.listen(PORT, () => {
  console.log(`Servidor MAIX rodando em http://localhost:${PORT}`);
});
