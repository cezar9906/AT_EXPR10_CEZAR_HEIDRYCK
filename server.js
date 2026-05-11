const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();

const connection = new sqlite3.Database('./database.db', (error) => {

    if (error) {
        console.log(error.message);
    } else {
        console.log('Banco conectado!');
    }

});

connection.serialize(() => {

    connection.run(`
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tasks TEXT,
            status TEXT
        )
    `);

});

app.get('/', (req, res) => {

    connection.all('SELECT * FROM tasks', (err, rows) => {

        if (err) {
            res.send('Erro');
        } else {
            res.send(rows);
        }

    });

});

app.get('/insere-poucos', (req, res) => {

    const query = 'INSERT INTO tasks (tasks, status) VALUES (?, ?)';

    connection.run(query, ['Tarefa 1', 'pendente']);
    connection.run(query, ['Tarefa 2', 'concluído']);
    connection.run(query, ['Tarefa 3', 'em andamento']);
    connection.run(query, ['Tarefa 4', 'pendente']);

    connection.run(query, ['Tarefa 5', 'concluído'], (err) => {

        if (err) {
            res.send('Erro ao inserir');
        } else {
            res.send('5 tarefas inseridas!');
        }

    });

});

app.get('/popula-muitos', (req, res) => {

    const query = 'INSERT INTO tasks (tasks, status) VALUES (?, ?)';

    for (let i = 1; i <= 100; i++) {

        connection.run(query, [`Tarefa ${i}`, 'pendente']);

    }

    res.send('100 tarefas inseridas!');

});

app.listen(3000, () => {

    console.log('Servidor rodando na porta 3000');

});