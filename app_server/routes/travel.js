const express = require('express');
const router = express.Router();
const ctrlTravlr = require('../controllers/travel');
      
router.get('/', ctrlTravlr.travel);

module.exports = router;
 