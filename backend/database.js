import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const caminho = process.env.ACADEMIA_DB_PATH || (process.env.VERCEL
  ? '/tmp/academia.db'
  : fileURLToPath(new URL('./academia.db', import.meta.url)));

export const db = new DatabaseSync(caminho);

db.exec(`
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS alunos (
    cpf TEXT PRIMARY KEY, nome TEXT NOT NULL,
    idade INTEGER NOT NULL CHECK (idade BETWEEN 1 AND 120),
    objetivo TEXT NOT NULL, plano TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS professores (
    cpf TEXT PRIMARY KEY, nome TEXT NOT NULL,
    idade INTEGER NOT NULL CHECK (idade BETWEEN 1 AND 120),
    especialidade TEXT NOT NULL, registro TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS treinos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cpfAluno TEXT NOT NULL REFERENCES alunos(cpf) ON DELETE CASCADE,
    cpfProfessor TEXT NOT NULL REFERENCES professores(cpf) ON DELETE RESTRICT,
    exercicios TEXT NOT NULL,
    frequencia INTEGER NOT NULL CHECK (frequencia BETWEEN 1 AND 7)
  );
`);
