const express = require('express');
const router = express.Router();
const { matchHoroscopes } = require('../controllers/matchingController');

router.post('/match', matchHoroscopes);

module.exports = router;
