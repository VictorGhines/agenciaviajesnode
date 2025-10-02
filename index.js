import express from 'express'; //Importamos express a la variable
import router  from './routes/index.js';
import db from './config/db.js';



const app = express();

//Conectamos a la base de datos
db.authenticate()
    .then(() => {
        console.log('Base de datos conectada');
    })
    .catch(error => console.log(error))

//Definimos el puerto
const port = process.env.PORT || 4000;

//Habilitamos Pug
app.set('view engine', 'pug'); //Le decimos a express que use pug como template engine


//Obtener el año actual
app.use((req, res, next) => { //Request y Response
    res.locals.unaVariable = 'Una nueva variable'; //Para compartir variables globales
    const year = new Date();

    res.locals.actualYear = year.getFullYear(); //Nos da el año actual
    res.locals.nombreSitio = 'Agencia de Viajes'; //Declaramos otra variable global
    return next();
})

//Agregar body parser para leer los datos del formulario
app.use(express.urlencoded({extended: true})); //Nos permite leer los datos que el usuario envia en un formulario

//Definimos la carpeta publica
app.use(express.static('public')); //Le decimos a express que la carpeta public es estatica

app.use('/', router); 
/*- Le dices a Express que use el router importado para manejar 
todas las rutas que comiencen con /. Por ejemplo, si en tu router 
tienes una ruta /about, se podrá acceder desde http://localhost:4000/about.*/


app.listen(port, () => {
    console.log(`"El servidor esta corriendo en el puerto ${port}"`)
})