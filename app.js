require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

app.use('/productos', require('./routes/productoRoutes'));
app.use('/auth', require('./routes/authRoutes'));

const puerto = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conexión exitosa a MongoDB');
        app.listen(puerto, () => {
            console.log(`Servidor corriendo en http://localhost:${puerto}`);
        });
    })
    .catch(error => {
        console.error('Error de conexión:', error.message);
        process.exit(1);
    });
