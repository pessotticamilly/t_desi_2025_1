const dotenv = require('dotenv');
dotenv.config();

const cors = require('cors');
const express = require('express');
const PORT = process.env.API_PORT;

const app = express();

const authRoutes = require('./routes/authRoutes');
// const autoresRoutes = require('./routes/autoresRoutes');
// const autoresLivrosRoutes = require('./routes/autoresLivrosRoutes');
// const emprestimosRoutes = require('./routes/emprestimosRoutes');
// const generosRoutes = require('./routes/generosRoutes');
// const generosLivrosRoutes = require('./routes/generosLivrosRoutes');
// const livrosRoutes = require('./routes/livrosRoutes');
// const usuariosRoutes = require('./routes/usuariosRoutes');

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
// app.use("/autores", autoresRoutes);
// app.use("/autoresLivros", autoresLivrosRoutes);
// app.use("/emprestimos", emprestimosRoutes);
// app.use("/generos", generosRoutes);
// app.use("/generosLivros", generosLivrosRoutes);
// app.use("/livros", livrosRoutes);
// app.use("/usuarios", usuariosRoutes);

app.listen(PORT, () => {
    console.log(`\nServidor Online\nRodando em \"http://localhost:${PORT}\"`);
});