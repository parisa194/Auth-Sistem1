console.log('Mi Primera App En Express.js');
require('dotenv').config();
const express = require('express');
const { corsMiddleware } = require('./shared/middleware/cors');
const { time, timeStamp } = require('console');
const { stat } = require('fs');
const { testConnection } = require('./config/database');
const { syncModels } = require('./shared/models');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(corsMiddleware);

const initializeDatabase = async () => {
    await testConnection();
    await syncModels();
};

app.get('/', (req, res) => {
    console.log(`Sistemas De Login Funcionando Correctamente En El Puerto ${port}`);
    res.json({
        message: '¡Hola! Express Funcionando Con MySQL',
        timeStamp: new Date().toISOString(),
        status: 'success',
    });
});

//login
// http://localhost:3000
//ruta auth 
//root ==> http://localhost:3000/api/v1
//login ==> http://localhost:3000/api/v1/auth/login
app.use('/api/v1', require('./routes/auth'));

//Iniciualizador del servidor
const startServer = async () => {
    try {
        await initializeDatabase();
        app.listen(port, () => {
            console.log(`Servidor en http://localhost:${port}`);
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error);
    }
};

startServer();

