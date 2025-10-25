const { Strategy, ExtractJwt } = require('passport-jwt');
const mongoose = require('mongoose');
const Autor = require('../models/Autor');
const opts = {};

opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = 'clave_secreta_super_segura'; // 🔒 cámbiala en producción

module.exports = (passport) => {
  passport.use(
    new Strategy(opts, async (jwt_payload, done) => {
      try {
        const autor = await Autor.findById(jwt_payload.id);
        if (autor) {
          return done(null, autor);
        }
        return done(null, false);
      } catch (error) {
        console.error(error);
        return done(error, false);
      }
    })
  );
};
