
const { DatabaseSync } = require("node:sqlite");
const fs = require("node:fs");
const path = require("node:path");

const caminhoBanco = path.join(
  __dirname,
  "../database/vetcontrol.db"
);

const db = new DatabaseSync(caminhoBanco);

db.exec("PRAGMA foreign_keys = ON");

const caminhoSQL = path.join(
  __dirname,
  "../database/schema.sql"
);

const sql = fs.readFileSync(caminhoSQL, "utf8");

db.exec(sql);

module.exports = db;
