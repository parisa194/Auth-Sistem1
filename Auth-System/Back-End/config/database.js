const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'mysql',
        logging: false,
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000,
        }
    }
);

// funcion para probar la base de datos
const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('Conexion Exitosa Con MySQL');
    } catch (error) {
        console.error('Error Al Conectar Con MySQL:', error);
    }
};

module.exports = {
    sequelize,
    testConnection,
};