require("dotenv").config();
const path = require("path");
const express = require("express");
const session = require("express-session");
const MemoryStore = require("memorystore")(session);
const bcrypt = require("bcryptjs");
const services = require("./services");

const {
  PORT = 3000,
  SESSION_SECRET,
  ADMIN_USER,
  ADMIN_PASSWORD_HASH,
  NODE_ENV = "development",
} = process.env;

if (!SESSION_SECRET || !ADMIN_USER || !ADMIN_PASSWORD_HASH) {
  console.error(
    "Faltam variáveis de ambiente obrigatórias: SESSION_SECRET, ADMIN_USER, ADMIN_PASSWORD_HASH.\n" +
      "Gere o hash com: node scripts/hash-password.js <senha>"
  );
  process.exit(1);
}

const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views"));
app.set("trust proxy", 1);

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "..", "public")));
app.use(
  session({
    store: new MemoryStore({ checkPeriod: 1000 * 60 * 60 }), // limpa sessões expiradas a cada 1h
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 12, // 12h
    },
  })
);

function requireAuth(req, res, next) {
  if (req.session.authenticated) return next();
  return res.redirect("/login");
}

app.get("/login", (req, res) => {
  if (req.session.authenticated) return res.redirect("/");
  res.render("login", { error: null });
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const validUser = username === ADMIN_USER;
  const validPass = validUser && (await bcrypt.compare(password || "", ADMIN_PASSWORD_HASH));

  if (!validUser || !validPass) {
    return res.status(401).render("login", { error: "Usuário ou senha inválidos." });
  }

  req.session.authenticated = true;
  req.session.username = username;
  res.redirect("/");
});

app.post("/logout", (req, res) => {
  req.session.destroy(() => res.redirect("/login"));
});

app.get("/", requireAuth, (req, res) => {
  res.render("portal", { services, username: req.session.username });
});

app.listen(PORT, () => {
  console.log(`portal-vm rodando em http://localhost:${PORT}`);
});
