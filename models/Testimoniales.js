import  Sequelize from "sequelize";
import db from "../config/db.js";

export const Testimonial = db.define('testimoniales', { //Definimos el modelo
    nombre: {
        type: Sequelize.STRING
    },
    correo: {
        type: Sequelize.STRING
    },
    mensaje: {
        type: Sequelize.STRING
    }
});