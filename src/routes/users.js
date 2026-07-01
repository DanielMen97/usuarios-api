const { Router } = require('express');
const { getDb, dbAll, dbGet, dbRun } = require('../database');

const router = Router();

router.get('/all', async (req, res) => {
  try {
    await getDb();
    const usuarios = dbAll('SELECT * FROM usuarios ORDER BY id ASC');
    res.json({ ok: true, data: usuarios });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

router.get('/get/:id', async (req, res) => {
  try {
    await getDb();
    const usuario = dbGet('SELECT * FROM usuarios WHERE id = ?', [req.params.id]);

    if (!usuario) {
      return res.status(404).json({ ok: false, error: 'Usuario no encontrado' });
    }

    res.json({ ok: true, data: usuario });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

router.post('/create', async (req, res) => {
  try {
    await getDb();
    const { nombre, email, edad, telefono, direccion, ciudad, pais, fecha_nacimiento, bio } = req.body;

    if (!nombre || !email) {
      return res.status(400).json({ ok: false, error: 'Los campos nombre y email son obligatorios' });
    }

    const existing = dbGet('SELECT id FROM usuarios WHERE email = ?', [email]);

    if (existing) {
      return res.status(409).json({ ok: false, error: 'El email ya está registrado' });
    }

    const result = dbRun(
      `INSERT INTO usuarios (nombre, email, edad, telefono, direccion, ciudad, pais, fecha_nacimiento, bio)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [nombre, email, edad || null, telefono || null, direccion || null, ciudad || null, pais || null, fecha_nacimiento || null, bio || null]
    );

    const usuario = dbGet('SELECT * FROM usuarios WHERE id = ?', [result.lastInsertRowid]);

    res.status(201).json({ ok: true, data: usuario });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

router.put('/update/:id', async (req, res) => {
  try {
    await getDb();
    const { nombre, email, edad, telefono, direccion, ciudad, pais, fecha_nacimiento, bio } = req.body;

    const usuario = dbGet('SELECT id FROM usuarios WHERE id = ?', [req.params.id]);

    if (!usuario) {
      return res.status(404).json({ ok: false, error: 'Usuario no encontrado' });
    }

    if (email) {
      const existing = dbGet('SELECT id FROM usuarios WHERE email = ? AND id != ?', [email, req.params.id]);
      if (existing) {
        return res.status(409).json({ ok: false, error: 'El email ya está registrado por otro usuario' });
      }
    }

    const fields = [];
    const values = [];

    if (nombre !== undefined) { fields.push('nombre = ?'); values.push(nombre); }
    if (email !== undefined) { fields.push('email = ?'); values.push(email); }
    if (edad !== undefined) { fields.push('edad = ?'); values.push(edad); }
    if (telefono !== undefined) { fields.push('telefono = ?'); values.push(telefono); }
    if (direccion !== undefined) { fields.push('direccion = ?'); values.push(direccion); }
    if (ciudad !== undefined) { fields.push('ciudad = ?'); values.push(ciudad); }
    if (pais !== undefined) { fields.push('pais = ?'); values.push(pais); }
    if (fecha_nacimiento !== undefined) { fields.push('fecha_nacimiento = ?'); values.push(fecha_nacimiento); }
    if (bio !== undefined) { fields.push('bio = ?'); values.push(bio); }

    if (fields.length === 0) {
      return res.status(400).json({ ok: false, error: 'No hay campos para actualizar' });
    }

    fields.push("actualizado_en = datetime('now')");
    values.push(req.params.id);

    dbRun(`UPDATE usuarios SET ${fields.join(', ')} WHERE id = ?`, values);

    const updated = dbGet('SELECT * FROM usuarios WHERE id = ?', [req.params.id]);

    res.json({ ok: true, data: updated });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

router.delete('/delete/:id', async (req, res) => {
  try {
    await getDb();
    const usuario = dbGet('SELECT id FROM usuarios WHERE id = ?', [req.params.id]);

    if (!usuario) {
      return res.status(404).json({ ok: false, error: 'Usuario no encontrado' });
    }

    dbRun('DELETE FROM usuarios WHERE id = ?', [req.params.id]);

    res.json({ ok: true, message: 'Usuario eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

module.exports = router;
