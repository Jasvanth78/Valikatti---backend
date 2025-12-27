const express = require('express');
const router = express.Router();
const contentController = require('../controllers/contentController');

router.get('/stories', contentController.getStories);
router.post('/stories', contentController.addStory);
router.delete('/stories/:id', contentController.deleteStory);
router.get('/tips', contentController.getTips);
router.post('/tips', contentController.addTip);
router.delete('/tips/:id', contentController.deleteTip);
router.get('/features', contentController.getFeatures);
router.put('/features/:id', contentController.updateFeature);

module.exports = router;
