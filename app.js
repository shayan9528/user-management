require('dotenv').config();

const express = require('express');
const path = require('path');
const apiUserRoutes = require('./routes/apiUserRoutes');
const webUserRoutes = require('./routes/webUserRoutes');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get('/', (req, res) => res.redirect('/users'));
app.use('/api/users', apiUserRoutes);
app.use('/users', webUserRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
