const express = require('express');
const passport = require('passport');
const app = express();

const autoresRoutes = require('./routes/autores');
const postsRoutes = require('./routes/posts');

// Middleware
app.use(express.json());
app.use(passport.initialize());
require('./config/passport')(passport);

// Rutas
app.use('/api', autoresRoutes);
app.use('/api', postsRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
