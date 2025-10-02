import Sequelize from 'sequelize';
import dotenv from 'dotenv'; //Importamos dotenv para leer las variables de entorno
dotenv.config();

const db = new Sequelize(process.env.DATABASE_URL, {
    define: {
        timestamps: false //Para que no cree las columnas de createdAt y updatedAt
    },
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    operatorAliases: false
});

export default db; //Lo exportamos para usar la conexion en otros archivos