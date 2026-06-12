const express = require('express');
const route = express.Router();
const home = require('./controllers/homeController')

route.get('/', home.homePage)

module.exports = route