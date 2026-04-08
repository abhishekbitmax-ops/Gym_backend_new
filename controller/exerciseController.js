const Exercise = require('../models/Exercise');

// Get exercises, optionally filtered by category, level, and search term
exports.getExercises = async (req, res) => {
  try {
    const { categoryId, level, search } = req.query;
    let query = {};
    
    // Filter by Category
    if (categoryId) {
      query.category = categoryId;
    }

    // Filter by Level (All, Beginner, Intermediate, Advanced)
    if (level && level !== 'All') {
      query.level = level;
    }

    // Filter by Search text against the exercise name
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    const exercises = await Exercise.find(query).populate('category', 'name');
    
    // Calculate approximate total time in minutes
    const approxTotalTime = exercises.reduce((acc, curr) => acc + curr.duration, 0);

    res.status(200).json({
      success: true,
      data: {
        totalExercises: exercises.length,
        approxTotalTime,
        exercises
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// Get a single exercise by ID
exports.getExerciseById = async (req, res) => {
  try {
    const exercise = await Exercise.findById(req.params.id).populate('category', 'name');
    
    if (!exercise) {
      return res.status(404).json({ success: false, message: 'Exercise not found' });
    }

    res.status(200).json({ success: true, data: exercise });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
