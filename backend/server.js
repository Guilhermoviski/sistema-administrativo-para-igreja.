const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Backend funcionando!');
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

app.get('/membros', (req, res) => {
    const membros = [
        { id: 1, nome: 'João' },
        { id: 2, nome: 'Maria' }
    ];

    res.json(membros);
});