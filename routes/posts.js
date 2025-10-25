const express = require('express');
const router = express.Router();
const passport = require('passport');
const Post = require('../models/Post');

// Crear post (protegido)
router.post(
  '/posts',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      const nuevoPost = new Post(req.body);
      await nuevoPost.save();
      res.status(201).json({ mensaje: 'Post creado', post: nuevoPost });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Editar post (protegido)
router.put(
  '/posts/:id',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json({ mensaje: 'Post actualizado', post });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Eliminar post (protegido)
router.delete(
  '/posts/:id',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      await Post.findByIdAndDelete(req.params.id);
      res.json({ mensaje: 'Post eliminado' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

module.exports = router;
