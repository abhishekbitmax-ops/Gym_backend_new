const express = require('express');
const router = express.Router();
const { getCategories } = require('../controller/categoryController');

// Route to get all categories
router.get('/', getCategories);

module.exports = router;
