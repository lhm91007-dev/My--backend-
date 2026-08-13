const express = require('express');
const cors = require('cors');

const app = express();

// Permite que cualquier aplicación (como tu sitio en GitHub Pages) haga peticiones
app.use(cors());
app.use(express.json());

// Ruta principal de prueba
app.get('/', (req, res) => {
  res.send('¡Backend funcionando correctamente!');
});

// Ruta donde enviamos datos en formato JSON
app.get('/api/datos', (req, res) => {
  res.json({
    mensaje: '¡Hola! Datos enviados con éxito desde el servidor.'
  });
});

// Render asigna el puerto automáticamente mediante la variable PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
