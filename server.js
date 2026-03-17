import app from './src/app.js';
const PORT = 3001; // Porta do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
