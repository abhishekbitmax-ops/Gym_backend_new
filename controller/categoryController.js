const Category = require('../models/Category');
const Exercise = require('../models/Exercise');

// Get all categories along with total count of exercises in each
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find();

    // Fetch exercise count for each category
    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => {
        const count = await Exercise.countDocuments({ category: cat._id });
        return {
          ...cat.toObject(),
          exerciseCount: count
        };
      })
    );

    res.status(200).json({
      success: true,
      data: categoriesWithCount
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
