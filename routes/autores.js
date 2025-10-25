const express = require('express');
const router = express.Router();
const passport = require('passport');
const Autor = require('../models/Autor');

// Crear autor (protegido)
router.post(
  '/autores',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      const nuevoAutor = new Autor(req.body);
      await nuevoAutor.save();
      res.status(201).json({ mensaje: 'Autor creado', autor: nuevoAutor });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Editar autor (protegido)
router.put(
  '/autores/:id',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      const autor = await Autor.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json({ mensaje: 'Autor actualizado', autor });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Eliminar autor (protegido)
router.delete(
  '/autores/:id',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      await Autor.findByIdAndDelete(req.params.id);
      res.json({ mensaje: 'Autor eliminado' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

module.exports = router;

