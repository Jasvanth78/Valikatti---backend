const express = require('express');
const { getDailyRasiPalan, chatWithAI, getGowriPanchangam, getTransitResults, getSpiritualInfo } = require('../controllers/aiController');
const router = express.Router();

router.post('/daily', getDailyRasiPalan);
router.post('/chat', chatWithAI);
router.get('/gowri-panchangam', getGowriPanchangam);
router.post('/transit', getTransitResults);
router.get('/spiritual/:type', getSpiritualInfo);

module.exports = router;
