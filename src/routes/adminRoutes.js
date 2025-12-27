const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.get('/users', adminController.getAllUsers);
router.get('/stats', adminController.getStats);
router.post('/calendar', adminController.addCalendarDay);
router.delete('/calendar/:id', adminController.deleteCalendarDay);
router.get('/festivals', adminController.getAllFestivals);
router.post('/festivals', adminController.addFestival);
router.delete('/festivals/:id', adminController.deleteFestival);

module.exports = router;
