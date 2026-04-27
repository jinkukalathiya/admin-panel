const express = require('express');

const route = express.Router();

const adminCtl = require('../controllers/adminController');

route.use(express.static('public'));

route.get('/',adminCtl.dashboardPage);

module.exports = route;