require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const dragonBallRoutes = require('./routes/dragonBallRoutes');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());

// Servir os arquivos da single page
app.use(express.static(path.join(__dirname, '..', 'public')));

// Rotas do backend
app.use('/api', dragonBallRoutes);

// Rota para retornar a página inicial
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});