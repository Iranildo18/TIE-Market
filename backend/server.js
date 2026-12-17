require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// Configuração da ligação ao MySQL usando o .env
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  allowPublicKeyRetrieval: true
});

// Testar a ligação
db.connect((err) => {
  if (err) {
    console.error('Erro ao ligar ao MySQL:', err.message);
    return;
  }
  console.log('Ligado com sucesso ao banco de dados MySQL!');
});

// Rota de teste
app.get('/', (req, res) => {
  res.send('Servidor TIE-Market a funcionar!');
});

// Rota para listar categorias ordenadas por nome
app.get('/api/categorias', (req, res) => {
  const sql = `
    SELECT id_categoria, nome
    FROM categorias
    ORDER BY nome ASC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error('Erro ao buscar categorias:', err.message);
      return res.status(500).json({ erro: 'Erro ao buscar categorias no banco de dados' });
    }
    res.json(results);
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor a rodar em http://localhost:${PORT}`);
});