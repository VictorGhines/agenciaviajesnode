import {Viajes} from '../models/Viajes.js';
import { Testimonial } from '../models/Testimoniales.js';

const promiseDB = [];

promiseDB.push(Viajes.findAll({limit: 3}));
promiseDB.push(Testimonial.findAll({limit: 3})); 
/* Con esto se consultan ambos modelos al mismo tiempo en la
base de datos*/

const paginaInicio = async (req, res) => {

    //Consultar 3 viajes del modelo Viajes
    try {
        const resultado = await Promise.all(promiseDB);

        res.render('inicio', {
        pagina: 'Inicio',
        clase: 'home',
        viajes: resultado[0], //El primer elemento del arreglo promiseDB
        testimoniales: resultado[1] //El segundo elemento del arreglo promiseDB
    }); //.Send envia una respuesta al cliente
    //req - lo que enviamos : res - lo que express nos responde
    } catch (error) {
        console.log(error);
    }

};

const paginaNosotros = (req, res) => {
    res.render('nosotros', {
        pagina: 'Nosotros'
    });
};

const paginaViajes = async (req, res) => {
    //Consulta a la base de datos
    const viajes = await Viajes.findAll();
    console.log(viajes);

    res.render('viajes', {
        pagina: 'Próximos Viajes',
        viajes
    });
};

const paginaTestimoniales = async (req, res) => {

    try {
        const testimoniales = await Testimonial.findAll(); //Trae todos los testimoniales
        res.render('testimoniales', {
        pagina: 'testimoniales',
        testimoniales
    });
    } catch (error) {
        console.log(error);
    }
};

//Muestra un viaje por su slug
const paginaDetalleViaje = async (req, res) => {

    const {slug} = req.params;

    try {
        const viaje = await Viajes.findOne({where : {slug}});

        res.render('viaje', {
            pagina: 'Información Viaje',
            viaje
        })
    } catch (error) {
        console.log(error);
    }
}

export {
    paginaInicio,
    paginaNosotros,
    paginaViajes,
    paginaTestimoniales,
    paginaDetalleViaje
}