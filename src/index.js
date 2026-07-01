const express = require('express');
const cors = require('cors');
const usersRouter = require('./routes/users');
const { seed } = require('./seed');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/users', usersRouter);

app.get('/', (req, res) => {
  res.json({
    ok: true,
    message: 'API de Usuarios',
    endpoints: {
      listar: 'GET /api/users/all',
      consultar: 'GET /api/users/get/:id',
      crear: 'POST /api/users/create',
      actualizar: 'PUT /api/users/update/:id',
      eliminar: 'DELETE /api/users/delete/:id'
    }
  });
});

seed().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error('Error al inicializar:', err);
  process.exit(1);
});
