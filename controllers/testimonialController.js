import {Testimonial} from '../models/Testimoniales.js';

const guardarTestimonial = async (req, res) => {

    //Validamos los campos del formulario
    const {nombre, correo, mensaje} = req.body;

    const errores = [];

    if (nombre.trim() === '') {
        errores.push({mensaje: "El nombre esta vacio"});
    }

    if (correo.trim() === '') {
        errores.push({mensaje: "El correo esta vacio"});
    }

    if (mensaje.trim() === '') {
        errores.push({mensaje: "El mensaje esta vacio"});
    }

    if (errores.length > 0) {
        //Consultamos los testimoniales existentes
        const testimoniales = await Testimonial.findAll();
        //Mostramos la vista con errores
        res.render('testimoniales', {
            pagina: 'Testimoniales',
            errores,
            nombre,
            correo,
            mensaje,
            testimoniales
        })
    } else {
        //Lo almacenamos en la base de datos
        try {
            await Testimonial.create({ //Creamos un nuevo registro
                nombre,
                correo,
                mensaje
            });
            res.redirect('/testimoniales'); 
        } catch (error) {
            console.log(error);
        }
    }
    //console.log(req.body); //Muestra lo que el usuario escribio en el formulario
}

export {
    guardarTestimonial
}