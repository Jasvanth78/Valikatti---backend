const express = require('express');
const { getTodaySpecialVal, getMonthCalendar } = require('../controllers/calendarController');
const router = express.Router();

router.get('/today', getTodaySpecialVal);
router.get('/:year/:month', getMonthCalendar);
router.get('/month/:year/:month', getMonthCalendar);

module.exports = router;
