const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors()); 

app.get('/api/universidades', async (req, res) => {
  try {
    const respuesta = await fetch('http://universities.hipolabs.com/search?country=Peru');
    const datos = await respuesta.json();
    res.json(datos);
  } catch (error) {
    console.error('Error al consultar la API:', error);
    res.status(500).json({ error: 'Error al obtener las universidades' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});