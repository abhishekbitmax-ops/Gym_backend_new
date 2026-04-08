const express = require('express');
const router = express.Router();
const { getExercises, getExerciseById } = require('../controller/exerciseController');

// Route to get all exercises with optional filters
router.get('/', getExercises);

// Route to get a single exercise by ID
router.get('/:id', getExerciseById);

module.exports = router;
